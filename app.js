/* Global Market — live listings on Supabase. */
(function () {
    'use strict';

    var SUPABASE_URL = 'https://lxbjwgwfywviffbhwvrj.supabase.co';
    var SUPABASE_KEY = 'sb_publishable_4xRKsiiZRhh99CaoyuJJBw_rGWOgi8T';
    var AUTH_KEY = 'global-market.session.v1';
    var PKCE_KEY = 'global-market.pkce.v1';

    var CATEGORIES = [
        { id: 'all', ar: 'كل الفئات', en: 'All categories' },
        { id: 'mobiles', ar: 'موبايلات وتابلت', en: 'Mobiles and Tablets' },
        { id: 'cars', ar: 'عربيات ومركبات', en: 'Cars and Vehicles' },
        { id: 'electronics', ar: 'إلكترونيات', en: 'Electronics' },
        { id: 'clothing', ar: 'ملابس وموضة', en: 'Clothing and Fashion' },
        { id: 'gifts', ar: 'هدايا', en: 'Gifts' },
        { id: 'furniture', ar: 'أثاث ومفروشات', en: 'Furniture and Home' },
        { id: 'appliances', ar: 'أجهزة منزلية', en: 'Home Appliances' },
        { id: 'property', ar: 'عقارات', en: 'Property' },
        { id: 'tools', ar: 'عدد ومعدات', en: 'Tools and Equipment' },
        { id: 'sports', ar: 'رياضة ولياقة', en: 'Sports and Fitness' },
        { id: 'kids', ar: 'أطفال ومستلزمات بيبي', en: 'Kids and Baby' },
        { id: 'books', ar: 'كتب', en: 'Books' },
        { id: 'animals', ar: 'حيوانات وطيور', en: 'Animals and Pets' },
        { id: 'services', ar: 'خدمات', en: 'Services' },
        { id: 'other', ar: 'أخرى', en: 'Other' }
    ];

    var COUNTRIES = ('Afghanistan,Albania,Algeria,Andorra,Angola,Antigua and Barbuda,Argentina,Armenia,Australia,Austria,' +
        'Azerbaijan,Bahamas,Bahrain,Bangladesh,Barbados,Belarus,Belgium,Belize,Benin,Bhutan,Bolivia,' +
        'Bosnia and Herzegovina,Botswana,Brazil,Brunei,Bulgaria,Burkina Faso,Burundi,Cabo Verde,Cambodia,Cameroon,' +
        'Canada,Central African Republic,Chad,Chile,China,Colombia,Comoros,Congo,Costa Rica,Croatia,Cuba,Cyprus,' +
        'Czechia,DR Congo,Denmark,Djibouti,Dominica,Dominican Republic,Ecuador,Egypt,El Salvador,Equatorial Guinea,' +
        'Eritrea,Estonia,Eswatini,Ethiopia,Fiji,Finland,France,Gabon,Gambia,Georgia,Germany,Ghana,Greece,Grenada,' +
        'Guatemala,Guinea,Guinea-Bissau,Guyana,Haiti,Honduras,Hungary,Iceland,India,Indonesia,Iran,Iraq,Ireland,' +
        'Israel,Italy,Jamaica,Japan,Jordan,Kazakhstan,Kenya,Kiribati,Kuwait,Kyrgyzstan,Laos,Latvia,Lebanon,Lesotho,' +
        'Liberia,Libya,Liechtenstein,Lithuania,Luxembourg,Madagascar,Malawi,Malaysia,Maldives,Mali,Malta,' +
        'Marshall Islands,Mauritania,Mauritius,Mexico,Micronesia,Moldova,Monaco,Mongolia,Montenegro,Morocco,' +
        'Mozambique,Myanmar,Namibia,Nauru,Nepal,Netherlands,New Zealand,Nicaragua,Niger,Nigeria,North Korea,' +
        'North Macedonia,Norway,Oman,Pakistan,Palau,Palestine,Panama,Papua New Guinea,Paraguay,Peru,Philippines,' +
        'Poland,Portugal,Qatar,Romania,Russia,Rwanda,Saint Kitts and Nevis,Saint Lucia,Saint Vincent and the Grenadines,' +
        'Samoa,San Marino,Sao Tome and Principe,Saudi Arabia,Senegal,Serbia,Seychelles,Sierra Leone,Singapore,Slovakia,' +
        'Slovenia,Solomon Islands,Somalia,South Africa,South Korea,South Sudan,Spain,Sri Lanka,Sudan,Suriname,Sweden,' +
        'Switzerland,Syria,Taiwan,Tajikistan,Tanzania,Thailand,Timor-Leste,Togo,Tonga,Trinidad and Tobago,Tunisia,' +
        'Turkey,Turkmenistan,Tuvalu,Uganda,Ukraine,United Arab Emirates,United Kingdom,United States,Uruguay,' +
        'Uzbekistan,Vanuatu,Vatican City,Venezuela,Vietnam,Yemen,Zambia,Zimbabwe').split(',');

    var state = {
        view: 'browse',
        query: '',
        cat: 'all',
        country: 'all',
        detailId: null,
        listings: [],
        session: null,
        accountMode: 'signin',
        pendingEmail: '',
        recovery: false,
        pkceCode: '',
        authError: '',
        loading: true,
        error: '',
        form: { category: '', country: '', photo: null }
    };

    var hashState = false;
    try { hashState = adoptHashSession(); } catch (e) {}
    state.session = loadSession();

    /* ---------- data ---------- */

    function headers(extra) {
        var token = state.session && state.session.access_token ? state.session.access_token : SUPABASE_KEY;
        var base = { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + token };
        if (extra) for (var key in extra) base[key] = extra[key];
        return base;
    }

    function saveSession(session) {
        state.session = session;
        try {
            if (session) window.localStorage.setItem(AUTH_KEY, JSON.stringify(session));
            else window.localStorage.removeItem(AUTH_KEY);
        } catch (error) { /* ignore */ }
    }

    function loadSession() {
        try {
            var raw = window.localStorage.getItem(AUTH_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (error) {
            return null;
        }
    }

    function sessionFrom(payload) {
        if (!payload || !payload.access_token) return null;
        return {
            access_token: payload.access_token,
            refresh_token: payload.refresh_token,
            expires_at: Math.floor(Date.now() / 1000) + (payload.expires_in || 3600),
            email: payload.user && payload.user.email ? payload.user.email : '',
            user_id: payload.user && payload.user.id ? payload.user.id : ''
        };
    }

    function authCall(path, body) {
        return fetch(SUPABASE_URL + path, {
            method: 'POST',
            headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(function (response) {
            return response.json().then(function (payload) {
                if (!response.ok) {
                    var message = payload.msg || payload.message || payload.error_description || 'Something went wrong.';
                    throw new Error(message);
                }
                return payload;
            });
        });
    }

    function emailFromToken(token) {
        try {
            var part = String(token || '').split('.')[1] || '';
            part = part.replace(/-/g, '+').replace(/_/g, '/');
            while (part.length % 4) part += '=';
            var payload = JSON.parse(atob(part));
            return payload && payload.email ? payload.email : '';
        } catch (e) { return ''; }
    }

    function parseParams(raw) {
        var out = {};
        String(raw || '').replace(/^[#?]/, '').split('&').forEach(function (pair) {
            var i = pair.indexOf('=');
            if (i === -1) return;
            try { out[decodeURIComponent(pair.slice(0, i))] = decodeURIComponent(pair.slice(i + 1)); } catch (e) {}
        });
        return out;
    }

    function clearAuthFragment() {
        try {
            var clean = location.pathname + location.search.replace(/([?&])(code|access_token|refresh_token|type|error|error_code|error_description|expires_at|expires_in|token_type|sb)=[^&]*/g, '$1').replace(/[?&]$/, '').replace(/[?&]&/g, '&');
            history.replaceState(null, '', clean || location.pathname);
        } catch (e) {}
    }

    function adoptHashSession() {
        var fromHash = parseParams(location.hash);
        var fromQuery = parseParams(location.search);
        var params = {};
        ['access_token', 'refresh_token', 'type', 'error', 'error_description', 'error_code', 'code'].forEach(function (key) {
            if (fromHash[key] != null && fromHash[key] !== '') params[key] = fromHash[key];
            else if (fromQuery[key] != null && fromQuery[key] !== '') params[key] = fromQuery[key];
        });
        if (!params.access_token && !params.error && !params.error_description && !params.code) return false;

        if (params.error || params.error_description) {
            var desc = String(params.error_description || params.error || '').toLowerCase();
            state.authError = (desc.indexOf('expired') !== -1 || desc.indexOf('invalid') !== -1 || desc.indexOf('used') !== -1)
                ? 'اللينك ده انتهت صلاحيته أو اتستخدم قبل كده. اطلب لينك جديد من تحت.'
                : 'اللينك مش شغال. جرّب تاني، أو اطلب لينك جديد من تحت.';
            clearAuthFragment();
            return 'error';
        }

        if (params.code) {
            state.pkceCode = params.code;
            return 'code';
        }

        saveSession({
            access_token: params.access_token,
            refresh_token: params.refresh_token || '',
            email: emailFromToken(params.access_token)
        });
        clearAuthFragment();
        if (params.type === 'recovery') { state.recovery = true; return 'recovery'; }
        return 'session';
    }

    function randomVerifier() {
        var bytes = new Uint8Array(32);
        window.crypto.getRandomValues(bytes);
        var str = '';
        for (var i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
        return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    function sha256b64url(text) {
        var data = new TextEncoder().encode(text);
        return window.crypto.subtle.digest('SHA-256', data).then(function (buf) {
            var bytes = new Uint8Array(buf);
            var str = '';
            for (var i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
            return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        });
    }

    function exchangePkceCode(code) {
        var verifier = '';
        try { verifier = window.localStorage.getItem(PKCE_KEY) || ''; } catch (e) {}
        return authCall('/auth/v1/token?grant_type=pkce', { auth_code: code, code_verifier: verifier });
    }

    function setUserPassword(newPassword) {
        return fetch(SUPABASE_URL + '/auth/v1/user', {
            method: 'PUT',
            headers: headers({ 'Content-Type': 'application/json' }),
            body: JSON.stringify({ password: newPassword })
        }).then(function (response) {
            return response.json().then(function (payload) {
                if (!response.ok) throw new Error(payload.msg || payload.message || 'تعذّر تغيير كلمة السر.');
                return payload;
            });
        });
    }

    function requestMagicLink(address) {
        return authCall('/auth/v1/otp?redirect_to=' + encodeURIComponent(siteRoot()), { email: address, create_user: false });
    }

    function goAdminIfOwner() {
        if (!state.session) return;
        fetch(SUPABASE_URL + '/rest/v1/rpc/is_admin', {
            method: 'POST',
            headers: headers({ 'Content-Type': 'application/json' }),
            body: '{}'
        }).then(function (r) { return r.json(); }).then(function (ok) {
            if (ok === true) window.location.href = '/admin';
        }).catch(function () {});
    }

    function siteRoot() {
        try { return location.origin + location.pathname.replace(/[^/]*$/, ''); } catch (e) { return 'https://globalmarketapp.github.io/global-market/'; }
    }

    function requestRecovery(address) {
        return authCall('/auth/v1/recover?redirect_to=' + encodeURIComponent(siteRoot()), { email: address });
    }

    function resendConfirmation(address) {
        return authCall('/auth/v1/resend', { type: 'signup', email: address });
    }

    function ensureSession() {
        if (!state.session) return Promise.resolve(null);
        var now = Math.floor(Date.now() / 1000);
        if (state.session.expires_at && state.session.expires_at - 60 > now) return Promise.resolve(state.session);
        if (!state.session.refresh_token) { saveSession(null); renderAuthBar(); renderAll(); if (state.view === 'account') renderAccount(); return Promise.resolve(null); }
        return authCall('/auth/v1/token?grant_type=refresh_token', { refresh_token: state.session.refresh_token })
            .then(function (payload) {
                var next = sessionFrom(payload);
                if (next) { if (!next.email && state.session) next.email = state.session.email; if (!next.user_id && state.session) next.user_id = state.session.user_id; }
                saveSession(next);
                renderAuthBar();
                return next;
            })
            .catch(function () { saveSession(null); renderAuthBar(); return null; });
    }

    function loadListings() {
        return fetch(SUPABASE_URL + '/rest/v1/listings?select=*&order=created_at.desc&limit=200', { headers: headers() })
            .then(function (response) {
                if (!response.ok) throw new Error('read failed: ' + response.status);
                return response.json();
            })
            .then(function (rows) {
                state.listings = rows.map(function (row) {
                    return {
                        id: row.id,
                        title: row.title,
                        price: row.price || '',
                        category: row.category,
                        country: row.country,
                        city: row.city,
                        phone: row.phone,
                        desc: row.description || '',
                        photo: row.photo_url || null,
                        userId: row.user_id || '',
                        showPhone: !!row.show_phone,
                        reports: row.report_count || 0,
                        createdAt: new Date(row.created_at).getTime()
                    };
                });
                state.loading = false;
                state.error = '';
            })
            .catch(function (error) {
                state.loading = false;
                state.error = 'معرفناش نحمّل الإعلانات. اتأكد من الاتصال وجرّب تاني.';
                throw error;
            });
    }

    function refresh() {
        return loadListings().then(function () { renderAll(); }, function () { renderAll(); });
    }

    function isMine(listing) {
        return !!(state.session && listing.userId && listing.userId === state.session.user_id);
    }

    /* ---------- helpers ---------- */

    function el(id) { return document.getElementById(id); }

    function categoryLabel(id) {
        for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i].en;
        return 'أخرى';
    }

    function fillChip(chip, item) {
        var ar = document.createElement('span');
        ar.className = 'chip-ar';
        ar.setAttribute('dir', 'rtl');
        ar.textContent = item.ar;
        chip.appendChild(ar);
        if (item.en) {
            var en = document.createElement('span');
            en.className = 'chip-en';
            en.textContent = item.en;
            chip.appendChild(en);
        }
    }

    function countText(n) {
        if (n === 0) return 'مفيش إعلانات';
        if (n === 1) return 'إعلان واحد';
        if (n === 2) return 'إعلانين';
        if (n <= 10) return n + ' إعلانات';
        return n + ' إعلان';
    }

    function priceText(listing) {
        return listing.price ? listing.price : 'السعر على السؤال';
    }

    function timeAgo(ts) {
        var diff = Math.max(0, Date.now() - ts);
        var hours = Math.floor(diff / 3600000);
        if (hours < 1) return 'دلوقتي';
        if (hours < 24) return 'قبل ' + hours + ' ساعة';
        var days = Math.floor(hours / 24);
        if (days === 1) return 'امبارح';
        if (days < 14) return 'قبل ' + days + ' يوم';
        var d = new Date(ts);
        return d.getDate() + '/' + (d.getMonth() + 1);
    }

    function normalizePhone(raw) {
        var digits = String(raw || '').replace(/[^\d]/g, '');
        if (!digits) return '';
        return digits.indexOf('00') === 0 ? digits.slice(2) : digits;
    }

    /* ---------- rendering ---------- */

    function cardNode(listing) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'card';
        card.addEventListener('click', function () { openDetail(listing.id); });

        var photo = document.createElement('span');
        photo.className = 'card-photo';
        if (listing.photo) {
            var img = document.createElement('img');
            img.src = listing.photo;
            img.alt = listing.title;
            img.loading = 'lazy';
            photo.appendChild(img);
        } else {
            var empty = document.createElement('span');
            empty.className = 'card-empty';
            empty.textContent = categoryLabel(listing.category);
            photo.appendChild(empty);
        }

        var body = document.createElement('span');
        body.className = 'card-body';
        var title = document.createElement('span');
        title.className = 'card-title';
        title.textContent = listing.title;
        var price = document.createElement('span');
        price.className = 'card-price';
        price.textContent = priceText(listing);
        var meta = document.createElement('span');
        meta.className = 'card-meta';
        meta.textContent = listing.city + ', ' + listing.country + ' · ' + timeAgo(listing.createdAt);
        body.appendChild(title);
        body.appendChild(price);
        body.appendChild(meta);

        card.appendChild(photo);
        card.appendChild(body);
        return card;
    }

    function fillCountrySelect(select, withAll, value) {
        select.textContent = '';
        if (withAll) {
            var all = document.createElement('option');
            all.value = 'all';
            all.textContent = 'كل الدول';
            select.appendChild(all);
        } else {
            var choose = document.createElement('option');
            choose.value = '';
            choose.textContent = 'اختار الدولة';
            select.appendChild(choose);
        }
        COUNTRIES.forEach(function (name) {
            var option = document.createElement('option');
            option.value = name;
            option.textContent = name;
            select.appendChild(option);
        });
        select.value = value;
    }

    function renderCats() {
        var host = el('cat-filter');
        host.textContent = '';
        CATEGORIES.forEach(function (item) {
            var chip = document.createElement('button');
            chip.type = 'button';
            chip.className = item.id === state.cat ? 'chip is-active' : 'chip';
            fillChip(chip, item);
            chip.addEventListener('click', function () {
                state.cat = item.id;
                renderCats();
                renderBrowse();
            });
            host.appendChild(chip);
        });
    }

    function filtered() {
        var q = state.query.trim().toLowerCase();
        return state.listings.filter(function (listing) {
            if (state.cat !== 'all' && listing.category !== state.cat) return false;
            if (state.country !== 'all' && listing.country !== state.country) return false;
            if (q) {
                var hay = (listing.title + ' ' + listing.desc + ' ' + listing.city + ' ' + listing.country + ' ' + categoryLabel(listing.category)).toLowerCase();
                if (hay.indexOf(q) === -1) return false;
            }
            return true;
        });
    }

    function renderBrowse() {
        var rows = filtered();
        el('result-count').textContent = state.loading ? 'بنحمّل…' : countText(rows.length);
        el('clear-filters').hidden = !(state.cat !== 'all' || state.country !== 'all' || state.query);
        el('head-fact').textContent = state.loading ? 'بنحمّل الإعلانات…' : countText(state.listings.length) + ' على Global Market';

        var results = el('results');
        results.textContent = '';

        if (state.error) {
            var err = document.createElement('div');
            err.className = 'empty';
            var errTitle = document.createElement('p');
            errTitle.className = 'empty-title';
            errTitle.textContent = 'حصلت مشكلة';
            var errNote = document.createElement('p');
            errNote.className = 'note';
            errNote.textContent = state.error;
            var retry = document.createElement('button');
            retry.type = 'button';
            retry.className = 'btn btn-primary';
            retry.textContent = 'جرّب تاني';
            retry.addEventListener('click', function () { state.loading = true; state.error = ''; renderBrowse(); refresh(); });
            err.appendChild(errTitle);
            err.appendChild(errNote);
            err.appendChild(retry);
            results.appendChild(err);
            return;
        }

        if (state.loading) {
            var loading = document.createElement('p');
            loading.className = 'note';
            loading.textContent = 'بنحمّل الإعلانات…';
            results.appendChild(loading);
            return;
        }

        if (rows.length === 0) {
            var box = document.createElement('div');
            box.className = 'empty';
            var heading = document.createElement('p');
            heading.className = 'empty-title';
            heading.textContent = state.listings.length === 0 ? 'مفيش إعلانات لسه' : 'مفيش نتايج للفلتر ده';
            var note = document.createElement('p');
            note.className = 'note';
            note.textContent = state.listings.length === 0
                ? 'كن أول واحد ينشر. إعلانك بيظهر لكل اللي يفتح اللينك.'
                : 'جرّب فئة تانية، أو امسح الفلاتر.';
            var actions = document.createElement('div');
            actions.className = 'actions';
            var add = document.createElement('button');
            add.type = 'button';
            add.className = 'btn btn-primary';
            add.textContent = 'انشر إعلان';
            add.addEventListener('click', function () { setView('post'); });
            actions.appendChild(add);
            box.appendChild(heading);
            box.appendChild(note);
            box.appendChild(actions);
            results.appendChild(box);
            return;
        }

        rows.forEach(function (listing) { results.appendChild(cardNode(listing)); });
    }

    function openDetail(id) {
        state.detailId = id;
        setView('detail');
    }

    function renderDetail() {
        var host = el('view-detail');
        host.textContent = '';
        var listing = null;
        for (var i = 0; i < state.listings.length; i++) if (state.listings[i].id === state.detailId) listing = state.listings[i];
        if (!listing) { setView('browse'); return; }

        var wrap = document.createElement('div');
        wrap.className = 'detail';

        var back = document.createElement('button');
        back.type = 'button';
        back.className = 'back';
        back.textContent = 'رجوع للتصفح';
        back.addEventListener('click', function () { setView('browse'); });
        wrap.appendChild(back);

        if (listing.photo) {
            var img = document.createElement('img');
            img.className = 'detail-photo';
            img.src = listing.photo;
            img.alt = listing.title;
            wrap.appendChild(img);
        }

        var title = document.createElement('h2');
        title.className = 'detail-title';
        title.textContent = listing.title;
        wrap.appendChild(title);

        var price = document.createElement('p');
        price.className = 'detail-price';
        price.textContent = priceText(listing);
        wrap.appendChild(price);

        var meta = document.createElement('p');
        meta.className = 'detail-meta';
        meta.textContent = categoryLabel(listing.category) + ' · ' + listing.city + ', ' + listing.country + ' · ' + timeAgo(listing.createdAt);
        wrap.appendChild(meta);

        if (listing.desc) {
            var desc = document.createElement('p');
            desc.className = 'detail-desc';
            desc.textContent = listing.desc;
            wrap.appendChild(desc);
        }

        var contact = document.createElement('div');
        contact.className = 'contact';
        var dial = normalizePhone(listing.phone);

        if (!dial) {
            var note = document.createElement('p');
            note.className = 'note';
            note.textContent = 'البايع مسابش رقم صالح.';
            contact.appendChild(note);
        } else if (!listing.showPhone) {
            var hiddenNote = document.createElement('p');
            hiddenNote.className = 'note';
            hiddenNote.textContent = 'البايع مبيّنش رقمه هنا. راسله على واتساب.';
            contact.appendChild(hiddenNote);
            var waOnly = document.createElement('div');
            waOnly.className = 'actions';
            var wa = document.createElement('a');
            wa.className = 'btn btn-primary';
            wa.href = 'https://wa.me/' + dial + '?text=' + encodeURIComponent('Hello, I saw your listing on Global Market: ' + listing.title);
            wa.target = '_blank';
            wa.rel = 'noreferrer';
            wa.textContent = 'راسل على واتساب';
            waOnly.appendChild(wa);
            contact.appendChild(waOnly);
        } else {
            var number = document.createElement('p');
            number.className = 'contact-number';
            number.setAttribute('dir', 'ltr');
            number.textContent = listing.phone;
            contact.appendChild(number);

            var actions = document.createElement('div');
            actions.className = 'actions';

            var call = document.createElement('a');
            call.className = 'btn btn-primary';
            call.href = 'tel:' + dial;
            call.textContent = 'اتصل';
            actions.appendChild(call);

            var whatsapp = document.createElement('a');
            whatsapp.className = 'btn btn-ghost';
            whatsapp.href = 'https://wa.me/' + dial + '?text=' + encodeURIComponent('Hello, I saw your listing on Global Market: ' + listing.title);
            whatsapp.target = '_blank';
            whatsapp.rel = 'noreferrer';
            whatsapp.textContent = 'واتساب';
            actions.appendChild(whatsapp);

            contact.appendChild(actions);
        }

        if (isMine(listing)) {
            var removeBox = document.createElement('div');
            removeBox.className = 'delete-box';
            var removeLabel = document.createElement('span');
            removeLabel.className = 'label';
            removeLabel.textContent = 'ده إعلانك.';
            var removeRow = document.createElement('div');
            removeRow.className = 'actions';
            var remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'btn btn-ghost';
            remove.textContent = 'احذف الإعلان';
            var removeMsg = document.createElement('p');
            removeMsg.className = 'note';
            remove.addEventListener('click', function () {
                remove.disabled = true;
                removeMsg.textContent = 'بنحذف…';
                ensureSession().then(function () {
                    return fetch(SUPABASE_URL + '/rest/v1/listings?id=eq.' + listing.id, {
                        method: 'DELETE',
                        headers: headers({ Prefer: 'return=minimal' })
                    });
                }).then(function (response) {
                    if (!response.ok) throw new Error('delete failed');
                    setView('browse');
                    refresh();
                }).catch(function () {
                    remove.disabled = false;
                    removeMsg.textContent = 'معرفناش نحذف دلوقتي. جرّب تاني.';
                });
            });
            removeRow.appendChild(remove);
            removeBox.appendChild(removeLabel);
            removeBox.appendChild(removeRow);
            removeBox.appendChild(removeMsg);
            contact.appendChild(removeBox);
        } else {
            var reportBox = document.createElement('div');
            reportBox.className = 'delete-box';
            var reportBtn = document.createElement('button');
            reportBtn.type = 'button';
            reportBtn.className = 'btn btn-ghost';
            reportBtn.textContent = 'بلّغ عن الإعلان';
            var reportMsg = document.createElement('p');
            reportMsg.className = 'note';
            reportBtn.addEventListener('click', function () {
                reportBtn.disabled = true;
                reportMsg.textContent = 'بنبعت…';
                fetch(SUPABASE_URL + '/rest/v1/reports', {
                    method: 'POST',
                    headers: headers({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }),
                    body: JSON.stringify({
                        listing_id: listing.id,
                        reason: 'reported from the listing page',
                        reporter_id: state.session ? state.session.user_id : null
                    })
                }).then(function (response) {
                    if (!response.ok) throw new Error('report failed');
                    reportMsg.textContent = 'شكرًا، الإعلان اتبلّغ عنه للمراجعة.';
                }).catch(function () {
                    reportBtn.disabled = false;
                    reportMsg.textContent = 'معرفناش نبعت البلاغ. جرّب تاني.';
                });
            });
            reportBox.appendChild(reportBtn);
            reportBox.appendChild(reportMsg);
            contact.appendChild(reportBox);
        }

        wrap.appendChild(contact);

        var line = document.createElement('p');
        line.className = 'note';
        line.textContent = 'الاتفاق والدفع بين البايع والمشتري على طول. المنصة بتاخد عمولتها بعد ما الصفقة تتم.';
        wrap.appendChild(line);

        host.appendChild(wrap);
    }

    function renderMine() {
        var mine = state.listings.filter(isMine);
        el('mine-count').textContent = String(mine.length);
        var host = el('mine-list');
        host.textContent = '';
        if (mine.length === 0) {
            var note = document.createElement('p');
            note.className = 'note';
            note.textContent = state.session ? 'لسه منشرتش حاجة.' : 'سجّل دخول عشان تشوف إعلاناتك وتديرها.';
            host.appendChild(note);
            return;
        }
        mine.forEach(function (listing) { host.appendChild(cardNode(listing)); });
    }

    function renderPostCats() {
        var host = el('post-cats');
        host.textContent = '';
        CATEGORIES.filter(function (item) { return item.id !== 'all'; }).forEach(function (item) {
            var chip = document.createElement('button');
            chip.type = 'button';
            chip.className = item.id === state.form.category ? 'chip is-active' : 'chip';
            fillChip(chip, item);
            chip.addEventListener('click', function () {
                state.form.category = item.id;
                renderPostCats();
            });
            host.appendChild(chip);
        });
    }

    function renderPhotoSlot() {
        var slot = el('photo-slot');
        slot.textContent = '';
        if (!state.form.photo) {
            var pick = document.createElement('button');
            pick.type = 'button';
            pick.className = 'btn btn-ghost';
            pick.textContent = 'اختار صورة';
            pick.addEventListener('click', function () { el('photo-input').click(); });
            slot.appendChild(pick);
            return;
        }
        var wrap = document.createElement('div');
        wrap.className = 'photo-preview';
        var img = document.createElement('img');
        img.src = state.form.photo;
        img.alt = 'الصورة اللي اخترتها';
        wrap.appendChild(img);
        var remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'delete';
        remove.textContent = 'شيل الصورة';
        remove.addEventListener('click', function () {
            state.form.photo = null;
            el('photo-input').value = '';
            renderPhotoSlot();
        });
        wrap.appendChild(remove);
        slot.appendChild(wrap);
    }

    function shrink(file, done) {
        var reader = new FileReader();
        reader.onload = function () {
            var image = new Image();
            image.onload = function () {
                var max = 1400;
                var scale = Math.min(1, max / Math.max(image.width, image.height));
                var canvas = document.createElement('canvas');
                canvas.width = Math.round(image.width * scale);
                canvas.height = Math.round(image.height * scale);
                var context = canvas.getContext('2d');
                if (!context) { done(String(reader.result)); return; }
                context.drawImage(image, 0, 0, canvas.width, canvas.height);
                done(canvas.toDataURL('image/jpeg', 0.8));
            };
            image.onerror = function () { done(null); };
            image.src = String(reader.result);
        };
        reader.onerror = function () { done(null); };
        reader.readAsDataURL(file);
    }

    function setError(field, message) {
        var node = document.querySelector('[data-error="' + field + '"]');
        if (node) node.textContent = message || '';
    }

    function setStatus(message) {
        el('post-status').textContent = message || '';
    }

    function uploadPhoto(dataUrl) {
        return fetch(dataUrl).then(function (response) { return response.blob(); }).then(function (blob) {
            var name = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
            return fetch(SUPABASE_URL + '/storage/v1/object/photos/' + name, {
                method: 'POST',
                headers: headers({ 'Content-Type': 'image/jpeg', 'x-upsert': 'false' }),
                body: blob
            }).then(function (response) {
                if (!response.ok) throw new Error('photo upload failed: ' + response.status);
                return SUPABASE_URL + '/storage/v1/object/public/photos/' + name;
            });
        });
    }

    function submitPost(event) {
        event.preventDefault();
        var form = el('post-form');
        var title = form.title.value.trim();
        var city = form.city.value.trim();
        var phone = form.phone.value.trim();
        var digits = normalizePhone(phone);
        setError('title', '');
        setError('city', '');
        setError('phone', '');
        var bad = false;
        if (title.length < 3) { setError('title', 'اكتب اللي بتبيعه.'); bad = true; }
        if (city.length < 2) { setError('city', 'اكتب المدينة.'); bad = true; }
        if (digits.length < 8) { setError('phone', 'اكتب رقم موبايل مع كود الدولة.'); bad = true; }
        if (!state.form.category) { setStatus('اختار الفئة.'); bad = true; }
        if (!state.form.country) { setStatus('اختار الدولة.'); bad = true; }
        if (bad) { if (digits.length >= 8) setStatus(state.form.category ? 'اختار الدولة.' : 'اختار الفئة.'); return; }

        if (!state.session) {
            setStatus('سجّل دخول عشان تنشر إعلان.');
            setView('account');
            return;
        }

        var publish = el('publish');
        publish.disabled = true;
        setStatus('بننشر…');

        var photoStep = state.form.photo ? uploadPhoto(state.form.photo) : Promise.resolve(null);

        photoStep.then(function (photoUrl) {
            return fetch(SUPABASE_URL + '/rest/v1/listings', {
                method: 'POST',
                headers: headers({ 'Content-Type': 'application/json', Prefer: 'return=representation' }),
                body: JSON.stringify({
                    title: title,
                    price: form.price.value.trim(),
                    category: state.form.category,
                    country: state.form.country,
                    city: city,
                    phone: phone,
                    phone_digits: digits,
                    description: form.desc.value.trim(),
                    show_phone: el('show-phone').checked,
                    photo_url: photoUrl
                })
            });
        }).then(function (response) {
            if (!response.ok) {
                return response.json().catch(function () { return {}; }).then(function (body) {
                    var message = body.message || body.hint || 'publish failed';
                    if (message.indexOf('daily limit') !== -1) throw new Error('وصلت لحد ١٠ إعلانات في اليوم. جرّب بكرة.');
                    throw new Error(message);
                });
            }
            return response.json();
        }).then(function (rows) {
            var row = rows[0];
            form.reset();
            state.form.photo = null;
            state.form.category = '';
            state.form.country = '';
            el('post-country').value = '';
            renderPostCats();
            renderPhotoSlot();
            setStatus('');
            publish.disabled = false;
            state.detailId = row.id;
            return refresh().then(function () { setView('detail'); });
        }).catch(function (error) {
            publish.disabled = false;
            setStatus(error && error.message && error.message.indexOf('limit') !== -1
                ? error.message
                : 'معرفناش ننشر. اتأكد من الاتصال وجرّب تاني.');
        });
    }

    function friendlyAuthError(error, mode) {
        var raw = (error && error.message) || '';
        var low = raw.toLowerCase();
        if (low.indexOf('invalid login credentials') !== -1) {
            return 'الإيميل أو كلمة السر غير صحيحة، أو الحساب لسه مش موجود. لو معندكش حساب اضغط «اعمل حساب جديد».';
        }
        if (low.indexOf('email not confirmed') !== -1) {
            return 'لازم تأكد بريدك الأول من الرسالة اللي وصلك، وبعدين سجّل دخول.';
        }
        if (low.indexOf('already registered') !== -1 || low.indexOf('already exists') !== -1) {
            return 'البريد ده معمول بيه حساب بالفعل. سجّل دخول بدل ما تعمل حساب جديد.';
        }
        if (low.indexOf('failed to fetch') !== -1 || low.indexOf('network') !== -1) {
            return 'في مشكلة في الاتصال. جرّب تاني.';
        }
        if (low.indexOf('for security purposes') !== -1 || low.indexOf('only request this after') !== -1) {
            return 'استنى دقيقة كده وبعدين اضغط تاني.';
        }
        if (low.indexOf('rate limit') !== -1 || low.indexOf('too many') !== -1) {
            return 'بعتنالك رسايل كتير في وقت قصير. استنى شوية (ساعة تقريبًا) وجرّب تاني.';
        }
        if (low.indexOf('password') !== -1 && (low.indexOf('weak') !== -1 || low.indexOf('short') !== -1 || low.indexOf('least') !== -1)) {
            return 'كلمة السر ضعيفة. اكتب ٦ حروف على الأقل، ويستحسن حروف وأرقام.';
        }
        if (low.indexOf('token has expired') !== -1 || low.indexOf('invalid') !== -1 && low.indexOf('token') !== -1) {
            return 'الكود مش صح أو انتهت صلاحيته. اضغط «ادخل بلينك على الإيميل» تاني وخد الكود الجديد.';
        }
        if (low.indexOf('user not found') !== -1) {
            return 'مفيش حساب بالبريد ده. اضغط «اعمل حساب جديد» الأول.';
        }
        return raw || 'معرفناش نسجّل دخولك.';
    }

    /* ---------- navigation ---------- */

    function setView(view) {
        state.view = view;
        ['browse', 'post', 'mine', 'detail', 'account'].forEach(function (name) {
            el('view-' + name).hidden = name !== view;
        });
        Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (tab) {
            var target = tab.getAttribute('data-view');
            tab.classList.toggle('is-active', target === view || (view === 'detail' && target === 'browse'));
        });
        if (view === 'browse') renderBrowse();
        if (view === 'mine') renderMine();
        if (view === 'detail') renderDetail();
        if (view === 'account') renderAccount();
        window.scrollTo(0, 0);
    }

    function applyHash() {
        var hash = (location.hash || '').replace('#', '').toLowerCase();
        if (hash === 'signup' || hash === 'join') {
            state.accountMode = 'signup';
            setView('account');
        } else if (hash === 'signin') {
            state.accountMode = 'signin';
            setView('account');
        }
    }

    function renderAll() {
        renderBrowse();
        renderMine();
        if (state.view === 'detail') renderDetail();
    }

    function renderAuthBar() {
        var who = el('who');
        var button = el('account-btn');
        var signupButton = el('signup-btn');
        if (signupButton) signupButton.hidden = !!state.session;
        if (state.session) {
            who.textContent = state.session.email || 'مسجّل دخول';
            button.textContent = 'تسجيل خروج';
            button.setAttribute('data-action', 'signout');
        } else {
            who.textContent = 'التصفح مفتوح للكل. سجّل دخول عشان تنشر.';
            button.textContent = 'تسجيل الدخول';
            button.setAttribute('data-action', 'account');
        }
    }

    function renderAccount() {
        var host = el('view-account');
        host.textContent = '';
        var wrap = document.createElement('div');
        wrap.className = 'form';

        if (state.recovery) { renderNewPassword(); return; }
        if (state.pendingEmail) { renderCheckEmail(); return; }

        if (state.session) {
            var title = document.createElement('h2');
            title.className = 'group-title';
            title.textContent = 'انت مسجّل دخول';
            var line = document.createElement('p');
            line.className = 'note';
            line.textContent = 'مسجّل دخول بـ ' + (state.session.email || 'حسابك') + '. إعلاناتك في تاب إعلاناتي، وانت الوحيد اللي تقدر تحذفها.';
            var actions = document.createElement('div');
            actions.className = 'actions';
            var out = document.createElement('button');
            out.type = 'button';
            out.className = 'btn btn-ghost';
            out.textContent = 'تسجيل خروج';
            out.addEventListener('click', function () { saveSession(null); renderAuthBar(); renderMine(); renderAccount(); setView('browse'); });
            var mine = document.createElement('button');
            mine.type = 'button';
            mine.className = 'btn btn-primary';
            mine.textContent = 'إعلاناتي';
            mine.addEventListener('click', function () { setView('mine'); });
            actions.appendChild(mine);
            actions.appendChild(out);
            wrap.appendChild(title);
            wrap.appendChild(line);
            wrap.appendChild(actions);
            host.appendChild(wrap);
            return;
        }

        if (state.authError) {
            var errBox = document.createElement('p');
            errBox.className = 'note warn-note';
            errBox.textContent = state.authError;
            wrap.appendChild(errBox);
        }

        var heading = document.createElement('h2');
        heading.className = 'group-title';
        heading.textContent = state.accountMode === 'signup' ? 'إنشاء حساب' : 'تسجيل الدخول';
        var intro = document.createElement('p');
        intro.className = 'note';
        intro.textContent = 'الحساب محتاجينه بس عشان تنشر إعلان أو تحذفه. التصفح والتواصل مع البايع شغالين من غير حساب.';

        var email = document.createElement('input');
        email.className = 'input';
        email.type = 'email';
        email.placeholder = 'بريدك الإلكتروني';
        email.autocomplete = 'email';

        var password = document.createElement('input');
        password.className = 'input';
        password.type = 'password';
        password.placeholder = 'كلمة السر، ٦ حروف على الأقل';
        password.autocomplete = state.accountMode === 'signup' ? 'new-password' : 'current-password';

        var submit = document.createElement('button');
        submit.type = 'button';
        submit.className = 'btn btn-primary';
        submit.textContent = state.accountMode === 'signup' ? 'إنشاء حساب' : 'تسجيل الدخول';

        var switchLink = document.createElement('button');
        switchLink.type = 'button';
        switchLink.className = 'link-btn';
        switchLink.textContent = state.accountMode === 'signup' ? 'عندي حساب بالفعل' : 'اعمل حساب جديد';

        var msg = document.createElement('p');
        msg.className = 'note';

        var show = function (text, bad) {
            msg.textContent = text;
            msg.className = bad ? 'note warn-note' : 'note';
            try { msg.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
        };

        var run = function () {
            var address = email.value.trim();
            var secret = password.value;
            if (address.indexOf('@') === -1) { show('اكتب بريدك الإلكتروني الأول.', true); return; }
            if (secret.length < 6) { show('كلمة السر لازم ٦ حروف على الأقل.', true); return; }
            submit.disabled = true;
            show(state.accountMode === 'signup' ? 'بنعمل الحساب…' : 'بنسجّل الدخول…', false);
            var path = state.accountMode === 'signup' ? '/auth/v1/signup' : '/auth/v1/token?grant_type=password';
            authCall(path, { email: address, password: secret }).then(function (payload) {
                var session = sessionFrom(payload);
                if (!session) {
                    state.pendingEmail = address;
                    state.authError = '';
                    renderAccount();
                    return;
                }
                saveSession(session);
                renderAuthBar();
                renderMine();
                setView('post');
            }).catch(function (error) {
                submit.disabled = false;
                var text = friendlyAuthError(error, state.accountMode);
                if (String((error && error.message) || '').toLowerCase().indexOf('not confirmed') !== -1) {
                    state.pendingEmail = address;
                    state.authError = '';
                    renderAccount();
                    return;
                }
                show(text, true);
            });
        };

        var codeEmail = '';
        var codeWrap = document.createElement('div');
        codeWrap.className = 'code-box';
        codeWrap.hidden = true;
        var codeLabel = document.createElement('p');
        codeLabel.className = 'note';
        codeLabel.textContent = 'لو الرسالة فيها كود ٦ أرقام، اكتبه هنا وهتدخل على طول من غير ما تسيب الصفحة:';
        var codeInput = document.createElement('input');
        codeInput.className = 'input';
        codeInput.type = 'text';
        codeInput.setAttribute('inputmode', 'numeric');
        codeInput.setAttribute('autocomplete', 'one-time-code');
        codeInput.setAttribute('maxlength', '6');
        codeInput.placeholder = 'الكود: ٦ أرقام';
        var codeBtn = document.createElement('button');
        codeBtn.type = 'button';
        codeBtn.className = 'btn btn-primary';
        codeBtn.textContent = 'ادخل بالكود';
        codeWrap.appendChild(codeLabel);
        codeWrap.appendChild(codeInput);
        codeWrap.appendChild(codeBtn);

        var magic = document.createElement('button');
        magic.type = 'button';
        magic.className = 'btn btn-ghost';
        magic.textContent = 'ادخل بلينك على الإيميل';
        magic.addEventListener('click', function () {
            var address = email.value.trim();
            if (address.indexOf('@') === -1) { show('اكتب بريدك الإلكتروني فوق الأول، وبعدين اضغط «ادخل بلينك على الإيميل».', true); return; }
            magic.disabled = true;
            show('بنبعت اللينك…', false);
            requestMagicLink(address).then(function () {
                codeEmail = address;
                codeWrap.hidden = false;
                show('بعتنالك لينك دخول على ' + address + '. افتح البريد (وكمان مجلد السبام): اضغط اللينك، أو اكتب الكود اللي في الرسالة تحت.', false);
            }).catch(function (error) {
                magic.disabled = false;
                show(friendlyAuthError(error, 'magic'), true);
            });
        });

        codeBtn.addEventListener('click', function () {
            var token = codeInput.value.replace(/[^0-9]/g, '');
            if (!codeEmail) { show('اضغط «ادخل بلينك على الإيميل» الأول عشان نبعتلك الكود.', true); return; }
            if (token.length < 6) { show('اكتب الكود اللي في الرسالة (٦ أرقام).', true); return; }
            codeBtn.disabled = true;
            show('بنتحقق من الكود…', false);
            authCall('/auth/v1/verify', { type: 'email', email: codeEmail, token: token })
                .then(function (payload) {
                    var session = sessionFrom(payload);
                    if (!session) throw new Error('الكود مش صح أو انتهت صلاحيته.');
                    saveSession(session);
                    renderAuthBar();
                    renderMine();
                    setView('post');
                    goAdminIfOwner();
                })
                .catch(function (error) {
                    codeBtn.disabled = false;
                    show(friendlyAuthError(error, 'code'), true);
                });
        });

        var forgot = document.createElement('button');
        forgot.type = 'button';
        forgot.className = 'link-btn';
        forgot.textContent = 'نسيت كلمة السر؟';
        forgot.addEventListener('click', function () {
            var address = email.value.trim();
            if (address.indexOf('@') === -1) { show('اكتب بريدك الإلكتروني فوق الأول، وبعدين اضغط «نسيت كلمة السر؟».', true); return; }
            forgot.disabled = true;
            show('بنبعت لينك تغيير كلمة السر…', false);
            requestRecovery(address).then(function () {
                show('بعتنالك لينك على ' + address + ' تغيّر منه كلمة السر. بص في البريد (وكمان مجلد السبام) واضغط اللينك.', false);
            }).catch(function (error) {
                forgot.disabled = false;
                show(friendlyAuthError(error, 'recover'), true);
            });
        });

        submit.addEventListener('click', run);
        password.addEventListener('keydown', function (event) { if (event.key === 'Enter') run(); });
        switchLink.addEventListener('click', function () {
            state.accountMode = state.accountMode === 'signup' ? 'signin' : 'signup';
            renderAccount();
        });

        wrap.appendChild(heading);
        wrap.appendChild(intro);
        wrap.appendChild(email);
        wrap.appendChild(password);
        wrap.appendChild(submit);
        if (state.accountMode !== 'signup') { wrap.appendChild(magic); wrap.appendChild(codeWrap); wrap.appendChild(forgot); }
        wrap.appendChild(switchLink);
        wrap.appendChild(msg);
        host.appendChild(wrap);
    }

    function renderCheckEmail() {
        var host = el('view-account');
        host.textContent = '';
        var wrap = document.createElement('div');
        wrap.className = 'form';
        var title = document.createElement('h2');
        title.className = 'group-title';
        title.textContent = 'افتح بريدك واكّد الحساب';
        var line = document.createElement('p');
        line.className = 'note';
        line.textContent = 'حسابك اتعمل. بعتنالك رسالة تأكيد على ' + state.pendingEmail + ' — اضغط اللينك اللي جواها وانت هتلاقي نفسك مسجّل دخول على طول. لو مش لاقيها، بص في مجلد السبام.';
        var msg = document.createElement('p');
        msg.className = 'note';
        var resend = document.createElement('button');
        resend.type = 'button';
        resend.className = 'btn btn-primary';
        resend.textContent = 'ابعت الرسالة تاني';
        resend.addEventListener('click', function () {
            resend.disabled = true;
            msg.textContent = 'بنبعت…';
            resendConfirmation(state.pendingEmail).then(function () {
                msg.textContent = 'بعتناها تاني على ' + state.pendingEmail + '.';
            }).catch(function (error) {
                resend.disabled = false;
                msg.textContent = friendlyAuthError(error, 'resend');
            });
        });
        var back = document.createElement('button');
        back.type = 'button';
        back.className = 'btn btn-ghost';
        back.textContent = 'أنا أكّدت، سجّل دخول';
        back.addEventListener('click', function () {
            state.pendingEmail = '';
            state.accountMode = 'signin';
            renderAccount();
        });
        wrap.appendChild(title);
        wrap.appendChild(line);
        wrap.appendChild(resend);
        wrap.appendChild(back);
        wrap.appendChild(msg);
        host.appendChild(wrap);
    }

    function renderNewPassword() {
        var host = el('view-account');
        host.textContent = '';
        var wrap = document.createElement('div');
        wrap.className = 'form';
        var title = document.createElement('h2');
        title.className = 'group-title';
        title.textContent = 'كلمة سر جديدة';
        var line = document.createElement('p');
        line.className = 'note';
        line.textContent = 'اكتب كلمة السر الجديدة مرتين، وبعد كده تقدر تسجّل دخول بيها على طول.';
        var first = document.createElement('input');
        first.className = 'input';
        first.type = 'password';
        first.placeholder = 'كلمة السر الجديدة، ٦ حروف على الأقل';
        first.autocomplete = 'new-password';
        var second = document.createElement('input');
        second.className = 'input';
        second.type = 'password';
        second.placeholder = 'اكتبها تاني';
        second.autocomplete = 'new-password';
        var submit = document.createElement('button');
        submit.type = 'button';
        submit.className = 'btn btn-primary';
        submit.textContent = 'احفظ كلمة السر';
        var msg = document.createElement('p');
        msg.className = 'note';
        var show = function (text, bad) {
            msg.textContent = text;
            msg.className = bad ? 'note warn-note' : 'note';
            try { msg.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
        };
        submit.addEventListener('click', function () {
            if (first.value.length < 6) { show('كلمة السر لازم ٦ حروف على الأقل.', true); return; }
            if (first.value !== second.value) { show('الكلمتين مش زي بعض. اكتبهم تاني.', true); return; }
            submit.disabled = true;
            show('بنحفظ…', false);
            setUserPassword(first.value).then(function () {
                state.recovery = false;
                renderAuthBar();
                renderMine();
                setView('post');
            }).catch(function (error) {
                submit.disabled = false;
                show(friendlyAuthError(error, 'reset'), true);
            });
        });
        wrap.appendChild(title);
        wrap.appendChild(line);
        wrap.appendChild(first);
        wrap.appendChild(second);
        wrap.appendChild(submit);
        wrap.appendChild(msg);
        host.appendChild(wrap);
    }

    function wire() {
        Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (tab) {
            tab.addEventListener('click', function () { setView(tab.getAttribute('data-view')); });
        });

        el('search').addEventListener('input', function (event) {
            state.query = event.target.value;
            renderBrowse();
        });

        el('country-filter').addEventListener('change', function (event) {
            state.country = event.target.value;
            renderBrowse();
        });

        el('clear-filters').addEventListener('click', function () {
            state.cat = 'all';
            state.country = 'all';
            state.query = '';
            el('search').value = '';
            el('country-filter').value = 'all';
            renderCats();
            renderBrowse();
        });

        el('post-country').addEventListener('change', function (event) {
            state.form.country = event.target.value;
        });

        el('photo-input').addEventListener('change', function (event) {
            var file = event.target.files && event.target.files[0];
            if (!file) return;
            shrink(file, function (dataUrl) {
                if (!dataUrl) return;
                state.form.photo = dataUrl;
                renderPhotoSlot();
            });
        });

        el('account-btn').addEventListener('click', function () {
            if (state.session) {
                saveSession(null);
                renderAuthBar();
                renderMine();
                setView('browse');
                return;
            }
            state.accountMode = 'signin';
            setView('account');
        });

        if (el('signup-btn')) {
            el('signup-btn').addEventListener('click', function () {
                state.accountMode = 'signup';
                setView('account');
            });
        }

        el('post-form').addEventListener('submit', submitPost);
        el('cancel-post').addEventListener('click', function () { setView('browse'); });
    }

    fillCountrySelect(el('country-filter'), true, 'all');
    fillCountrySelect(el('post-country'), false, '');
    wire();
    renderCats();
    renderPostCats();
    renderPhotoSlot();
    renderAuthBar();
    renderAll();
    if (hashState === 'session' && state.session) goAdminIfOwner();
    if (hashState === 'code') {
        exchangePkceCode(state.pkceCode).then(function (payload) {
            var session = sessionFrom(payload);
            if (!session) throw new Error('bad code');
            saveSession(session);
            clearAuthFragment();
            renderAuthBar();
            renderMine();
            setView('post');
            goAdminIfOwner();
        }).catch(function () {
            state.authError = 'اللينك مش شغال. جرّب تاني، أو اطلب لينك جديد من تحت.';
            state.accountMode = 'signin';
            setView('account');
        });
    }
    if (hashState === 'recovery' || hashState === 'error') {
        state.accountMode = 'signin';
        setView('account');
    } else {
        setView(hashState === 'session' && state.session ? 'post' : 'browse');
    }
    applyHash();
    window.addEventListener('hashchange', applyHash);
    ensureSession().then(function () { renderAuthBar(); refresh(); }, function () { refresh(); });
})();
