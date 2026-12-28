/* Global Market — live listings on Supabase. */
(function () {
    'use strict';

    var SUPABASE_URL = 'https://lxbjwgwfywviffbhwvrj.supabase.co';
    var SUPABASE_KEY = 'sb_publishable_4xRKsiiZRhh99CaoyuJJBw_rGWOgi8T';
    var AUTH_KEY = 'global-market.session.v1';
    var PKCE_KEY = 'global-market.pkce.v1';


    /* ---------- languages ---------- */
    var LANG_KEY = 'global-market.lang';
    var LANGS = ['ar', 'en', 'fr', 'es', 'de', 'it', 'pt', 'ru', 'tr', 'hi', 'ur', 'bn', 'tl', 'id', 'zh', 'ja', 'ko'];
    var RTL_LANGS = ['ar', 'ur'];
    var HTML_LANG = { ar: 'ar', en: 'en', fr: 'fr', es: 'es', de: 'de', it: 'it', pt: 'pt', ru: 'ru', tr: 'tr', hi: 'hi', ur: 'ur', bn: 'bn', tl: 'tl', id: 'id', zh: 'zh-Hans', ja: 'ja', ko: 'ko'};
    var LANG = 'ar';
    var I18N = {
"إعلان تجريبي": {
"en": "Sample listing",
"zh": "示例商品",
"fr": "Annonce d'exemple",
"es": "Anuncio de ejemplo",
"de": "Beispielinserat",
"it": "Annuncio di esempio",
"pt": "Anúncio de exemplo",
"ru": "Пример объявления",
"tr": "Örnek ilan",
"hi": "नमूना लिस्टिंग",
"ur": "نمونہ اشتہار",
"bn": "নমুনা বিজ্ঞাপন",
"tl": "Halimbawang listing",
"id": "Iklan contoh",
"ja": "サンプル広告",
"ko": "샘플 광고",
},
"من أعمال المنصة": {
"en": "Owner's own work",
"zh": "平台所有者的作品",
"ja": "運営者自身の制作",
"ko": "운영자 본인 작업",
"fr": "Travail du propriétaire",
"es": "Trabajo del propietario",
"de": "Eigene Arbeit des Betreibers",
"it": "Lavoro del proprietario",
"pt": "Trabalho do proprietário",
"ru": "Работа владельца",
"tr": "Sitenin sahibinin işi",
"hi": "प्लेटफ़ॉर्म मालिक का काम",
"ur": "پلیٹ فارم کے مالک کا کام",
"bn": "প্ল্যাটফর্ম মালিকের কাজ",
"tl": "Gawa ng may-ari",
"id": "Karya pemilik platform"
},
"دي إعلانات تجريبية عشان تشوف شكل الموقع، مش عروض حقيقية ومفيش بايع وراها.": {
"en": "These are sample listings that show how the site looks. They are not real offers and there is no seller behind them.",
"zh": "这些是示例商品，用于展示网站效果，并非真实出售，也没有卖家。",
"fr": "Ce sont des annonces d'exemple pour montrer à quoi ressemble le site. Ce ne sont pas de vraies offres et il n'y a aucun vendeur derrière.",
"es": "Estos son anuncios de ejemplo para que veas cómo se ve el sitio. No son ofertas reales y no hay ningún vendedor detrás.",
"de": "Das sind Beispielinserate, damit du siehst, wie die Seite aussieht. Es sind keine echten Angebote und es steht kein Verkäufer dahinter.",
"it": "Questi sono annunci di esempio per farti vedere come appare il sito. Non sono offerte reali e non c'è nessun venditore dietro.",
"pt": "Estes são anúncios de exemplo para você ver como o site fica. Não são ofertas reais e não há nenhum vendedor por trás.",
"ru": "Это примеры объявлений, чтобы вы увидели, как выглядит сайт. Это не настоящие предложения, и за ними нет продавца.",
"tr": "Bunlar sitenin nasıl göründüğünü göstermek için örnek ilanlar. Gerçek satışlar değil ve arkalarında satıcı yok.",
"hi": "ये नमूना लिस्टिंग हैं ताकि आप देख सकें साइट कैसी दिखती है। ये असली ऑफ़र नहीं हैं और इनके पीछे कोई विक्रेता नहीं है।",
"ur": "یہ نمونہ اشتہارات ہیں تاکہ آپ دیکھ سکیں سائٹ کیسی لگتی ہے۔ یہ اصلی پیشکشیں نہیں اور ان کے پیچھے کوئی بیچنے والا نہیں۔",
"bn": "এগুলো নমুনা বিজ্ঞাপন, যাতে আপনি দেখতে পারেন সাইটটি কেমন দেখায়। এগুলো আসল অফার নয় এবং এর পেছনে কোনো বিক্রেতা নেই।",
"tl": "Ito ay mga halimbawang listing para makita mo kung ano ang hitsura ng site. Hindi ito tunay na alok at walang nagbebenta sa likod nito.",
"id": "Ini iklan contoh supaya Anda melihat bagaimana tampilan situs. Ini bukan penawaran nyata dan tidak ada penjual di baliknya.",
"ja": "これはサイトの見た目を紹介するためのサンプル広告です。実際の出品ではなく、売り手もいません。",
"ko": "사이트 모습을 보여주기 위한 샘플 광고입니다. 실제 판매글이 아니며 판매자도 없습니다.",
},
"الإعلان ده تجريبي للعرض بس. مفيش بايع حقيقي ومفيش رقم للتواصل.": {
"en": "This is a sample listing for display only. There is no real seller and no contact number.",
"zh": "这是仅供展示的示例商品，没有真实卖家，也没有联系电话。",
"fr": "Cette annonce est un exemple pour l'affichage seulement. Il n'y a pas de vrai vendeur et aucun numéro de contact.",
"es": "Este anuncio es solo un ejemplo para mostrar el sitio. No hay vendedor real ni número de contacto.",
"de": "Dieses Inserat ist nur ein Beispiel zur Ansicht. Es gibt keinen echten Verkäufer und keine Kontaktnummer.",
"it": "Questo annuncio è solo un esempio per mostrare il sito. Non c'è un venditore reale e non c'è un numero di contatto.",
"pt": "Este anúncio é só um exemplo para mostrar o site. Não há vendedor real e não há número de contato.",
"ru": "Это объявление только для примера. Настоящего продавца нет, и номера для связи тоже нет.",
"tr": "Bu ilan sadece göstermek için bir örnektir. Gerçek satıcı ve iletişim numarası yok.",
"hi": "यह लिस्टिंग सिर्फ़ दिखाने के लिए एक नमूना है। कोई असली विक्रेता नहीं है और कोई संपर्क नंबर नहीं है।",
"ur": "یہ اشتہار صرف دکھانے کے لیے نمونہ ہے۔ کوئی اصلی بیچنے والا نہیں اور کوئی رابطہ نمبر نہیں۔",
"bn": "এই বিজ্ঞাপনটি শুধু দেখানোর জন্য একটি নমুনা। কোনো আসল বিক্রেতা নেই এবং কোনো যোগাযোগ নম্বর নেই।",
"tl": "Halimbawa lang ang listing na ito para makita ang site. Walang tunay na nagbebenta at walang numero ng kontak.",
"id": "Iklan ini hanya contoh untuk tampilan. Tidak ada penjual nyata dan tidak ada nomor kontak.",
"ja": "これは表示用のサンプル広告です。実際の売り手も連絡先もありません。",
"ko": "화면 표시용 샘플 광고입니다. 실제 판매자도 연락처도 없습니다.",
},
"أمثلة": {
"en": "Examples",
"zh": "示例",
"fr": "Exemples",
"es": "Ejemplos",
"de": "Beispiele",
"it": "Esempi",
"pt": "Exemplos",
"ru": "Примеры",
"tr": "Örnekler",
"hi": "उदाहरण",
"ur": "مثالیں",
"bn": "উদাহরণ",
"tl": "Mga halimbawa",
"id": "Contoh",
"ja": "例",
"ko": "예시",
},
"كل الفئات": {
"en": "All categories",
"zh": "所有分类",
"fr": "Toutes les catégories",
"es": "Todas las categorías",
"de": "Alle Kategorien",
"it": "Tutte le categorie",
"pt": "Todas as categorias",
"ru": "Все категории",
"tr": "Tüm kategoriler",
"hi": "सभी श्रेणियाँ",
"ur": "سب زمرے",
"bn": "সব বিভাগ",
"tl": "Lahat ng kategorya",
"id": "Semua kategori",
"ja": "すべてのカテゴリー",
"ko": "모든 카테고리",
},
"موبايلات وتابلت": {
"en": "Mobiles and tablets",
"zh": "手机和平板",
"fr": "Téléphones et tablettes",
"es": "Móviles y tabletas",
"de": "Handys und Tablets",
"it": "Cellulari e tablet",
"pt": "Celulares e tablets",
"ru": "Телефоны и планшеты",
"tr": "Telefonlar ve tabletler",
"hi": "मोबाइल और टैबलेट",
"ur": "موبائل اور ٹیبلٹ",
"bn": "মোবাইল ও ট্যাবলেট",
"tl": "Cellphone at tablet",
"id": "Ponsel dan tablet",
"ja": "携帯電話・タブレット",
"ko": "휴대폰·태블릿",
},
"عربيات ومركبات": {
"en": "Cars and vehicles",
"zh": "汽车和车辆",
"fr": "Voitures et véhicules",
"es": "Coches y vehículos",
"de": "Autos und Fahrzeuge",
"it": "Auto e veicoli",
"pt": "Carros e veículos",
"ru": "Авто и транспорт",
"tr": "Arabalar ve araçlar",
"hi": "कार और वाहन",
"ur": "گاڑیاں اور سواریاں",
"bn": "গাড়ি ও যানবাহন",
"tl": "Kotse at sasakyan",
"id": "Mobil dan kendaraan",
"ja": "車・車両",
"ko": "자동차·차량",
},
"إلكترونيات": {
"en": "Electronics",
"zh": "电子产品",
"fr": "Électronique",
"es": "Electrónica",
"de": "Elektronik",
"it": "Elettronica",
"pt": "Eletrônicos",
"ru": "Электроника",
"tr": "Elektronik",
"hi": "इलेक्ट्रॉनिक्स",
"ur": "الیکٹرانکس",
"bn": "ইলেকট্রনিক্স",
"tl": "Electronics",
"id": "Elektronik",
"ja": "電子機器",
"ko": "전자제품",
},
"ملابس وموضة": {
"en": "Clothing and fashion",
"zh": "服装时尚",
"fr": "Vêtements et mode",
"es": "Ropa y moda",
"de": "Kleidung und Mode",
"it": "Abbigliamento e moda",
"pt": "Roupas e moda",
"ru": "Одежда и мода",
"tr": "Giyim ve moda",
"hi": "कपड़े और फ़ैशन",
"ur": "کپڑے اور فیشن",
"bn": "পোশাক ও ফ্যাশন",
"tl": "Damit at fashion",
"id": "Pakaian dan mode",
"ja": "衣類・ファッション",
"ko": "의류·패션",
},
"هدايا": {
"en": "Gifts",
"zh": "礼品",
"fr": "Cadeaux",
"es": "Regalos",
"de": "Geschenke",
"it": "Regali",
"pt": "Presentes",
"ru": "Подарки",
"tr": "Hediyeler",
"hi": "तोहफ़े",
"ur": "تحائف",
"bn": "উপহার",
"tl": "Mga regalo",
"id": "Hadiah",
"ja": "ギフト",
"ko": "선물",
},
"أثاث ومفروشات": {
"en": "Furniture and home",
"zh": "家具家居",
"fr": "Meubles et maison",
"es": "Muebles y hogar",
"de": "Möbel und Wohnen",
"it": "Mobili e casa",
"pt": "Móveis e casa",
"ru": "Мебель и дом",
"tr": "Mobilya ve ev",
"hi": "फ़र्नीचर और घर",
"ur": "فرنیچر اور گھر",
"bn": "আসবাব ও ঘর",
"tl": "Muwebles at bahay",
"id": "Mebel dan rumah",
"ja": "家具・インテリア",
"ko": "가구·인테리어",
},
"أجهزة منزلية": {
"en": "Home appliances",
"zh": "家用电器",
"fr": "Électroménager",
"es": "Electrodomésticos",
"de": "Haushaltsgeräte",
"it": "Elettrodomestici",
"pt": "Eletrodomésticos",
"ru": "Бытовая техника",
"tr": "Ev aletleri",
"hi": "घरेलू उपकरण",
"ur": "گھریلو آلات",
"bn": "ঘরের যন্ত্রপাতি",
"tl": "Gamit sa bahay",
"id": "Peralatan rumah",
"ja": "家電製品",
"ko": "가전제품",
},
"عقارات": {
"en": "Property",
"zh": "房产",
"fr": "Immobilier",
"es": "Inmuebles",
"de": "Immobilien",
"it": "Immobili",
"pt": "Imóveis",
"ru": "Недвижимость",
"tr": "Emlak",
"hi": "संपत्ति",
"ur": "جائیداد",
"bn": "সম্পত্তি",
"tl": "Real estate",
"id": "Properti",
"ja": "不動産",
"ko": "부동산",
},
"عدد ومعدات": {
"en": "Tools and equipment",
"zh": "工具设备",
"fr": "Outils et matériel",
"es": "Herramientas y equipo",
"de": "Werkzeug und Ausrüstung",
"it": "Attrezzi e attrezzature",
"pt": "Ferramentas e equipamentos",
"ru": "Инструменты и оборудование",
"tr": "Aletler ve ekipman",
"hi": "औज़ार और उपकरण",
"ur": "اوزار اور سامان",
"bn": "যন্ত্রপাতি ও সরঞ্জাম",
"tl": "Mga kagamitan at kasangkapan",
"id": "Alat dan perlengkapan",
"ja": "工具・機材",
"ko": "공구·장비",
},
"رياضة ولياقة": {
"en": "Sports and fitness",
"zh": "运动健身",
"fr": "Sport et forme",
"es": "Deporte y fitness",
"de": "Sport und Fitness",
"it": "Sport e fitness",
"pt": "Esporte e fitness",
"ru": "Спорт и фитнес",
"tr": "Spor ve fitness",
"hi": "खेल और फ़िटनेस",
"ur": "کھیل اور فٹنس",
"bn": "খেলাধুলা ও ফিটনেস",
"tl": "Sports at fitness",
"id": "Olahraga dan kebugaran",
"ja": "スポーツ・フィットネス",
"ko": "스포츠·피트니스",
},
"أطفال ومستلزمات بيبي": {
"en": "Kids and baby",
"zh": "儿童母婴",
"fr": "Enfants et bébé",
"es": "Niños y bebés",
"de": "Kinder und Baby",
"it": "Bambini e neonati",
"pt": "Crianças e bebês",
"ru": "Дети и малыши",
"tr": "Çocuk ve bebek",
"hi": "बच्चे और शिशु",
"ur": "بچے اور شیر خوار",
"bn": "শিশু ও বাচ্চা",
"tl": "Mga bata at sanggol",
"id": "Anak dan bayi",
"ja": "キッズ・ベビー",
"ko": "유아·아동",
},
"كتب": {
"en": "Books",
"zh": "图书",
"fr": "Livres",
"es": "Libros",
"de": "Bücher",
"it": "Libri",
"pt": "Livros",
"ru": "Книги",
"tr": "Kitaplar",
"hi": "किताबें",
"ur": "کتابیں",
"bn": "বই",
"tl": "Mga libro",
"id": "Buku",
"ja": "本",
"ko": "도서",
},
"حيوانات وطيور": {
"en": "Animals and pets",
"zh": "宠物",
"fr": "Animaux",
"es": "Animales y mascotas",
"de": "Tiere",
"it": "Animali",
"pt": "Animais de estimação",
"ru": "Животные",
"tr": "Hayvanlar",
"hi": "जानवर और पालतू",
"ur": "جانور اور پالتو",
"bn": "প্রাণী ও পোষা প্রাণী",
"tl": "Mga alagang hayop",
"id": "Hewan dan peliharaan",
"ja": "動物・ペット",
"ko": "동물·반려동물",
},
"خدمات": {
"en": "Services",
"zh": "服务",
"fr": "Services",
"es": "Servicios",
"de": "Dienstleistungen",
"it": "Servizi",
"pt": "Serviços",
"ru": "Услуги",
"tr": "Hizmetler",
"hi": "सेवाएँ",
"ur": "خدمات",
"bn": "সেবা",
"tl": "Mga serbisyo",
"id": "Jasa",
"ja": "サービス",
"ko": "서비스",
},
"أخرى": {
"en": "Other",
"zh": "其他",
"fr": "Autre",
"es": "Otros",
"de": "Sonstiges",
"it": "Altro",
"pt": "Outros",
"ru": "Другое",
"tr": "Diğer",
"hi": "अन्य",
"ur": "دیگر",
"bn": "অন্যান্য",
"tl": "Iba pa",
"id": "Lainnya",
"ja": "その他",
"ko": "기타",
},
"اللينك ده انتهت صلاحيته أو اتستخدم قبل كده. اطلب لينك جديد من تحت.": {
"en": "This link has expired or was already used. Request a new one below.",
"zh": "此链接已过期或已被使用。请在下方获取新链接。",
"fr": "Ce lien a expiré ou a déjà été utilisé. Demandez-en un nouveau ci-dessous.",
"es": "Este enlace caducó o ya se usó. Pide uno nuevo abajo.",
"de": "Dieser Link ist abgelaufen oder wurde schon benutzt. Fordere unten einen neuen an.",
"it": "Questo link è scaduto o è già stato usato. Chiedine uno nuovo qui sotto.",
"pt": "Este link expirou ou já foi usado. Peça um novo abaixo.",
"ru": "Эта ссылка устарела или уже использовалась. Запросите новую ниже.",
"tr": "Bu bağlantının süresi doldu ya da daha önce kullanıldı. Aşağıdan yeni bir tane iste.",
"hi": "यह लिंक समाप्त हो गया है या पहले इस्तेमाल हो चुका है। नीचे से नया लिंक माँगें।",
"ur": "یہ لنک ختم ہو گیا ہے یا پہلے استعمال ہو چکا ہے۔ نیچے سے نیا لنک منگوائیں۔",
"bn": "এই লিংকের সময় শেষ বা আগেই ব্যবহার হয়েছে। নিচে নতুন লিংক চান।",
"tl": "Nag-expire na ang link na ito o nagamit na. Humingi ng bago sa ibaba.",
"id": "Tautan ini sudah kedaluwarsa atau sudah dipakai. Minta yang baru di bawah.",
"ja": "このリンクは期限切れか、すでに使用されています。下から新しいリンクをリクエストしてください。",
"ko": "이 링크는 만료되었거나 이미 사용되었습니다. 아래에서 새 링크를 요청하세요.",
},
"اللينك مش شغال. جرّب تاني، أو اطلب لينك جديد من تحت.": {
"en": "This link is not working. Try again, or request a new one below.",
"zh": "链接无效。请重试，或在下方获取新链接。",
"fr": "Ce lien ne fonctionne pas. Réessayez, ou demandez-en un nouveau ci-dessous.",
"es": "Este enlace no funciona. Inténtalo otra vez o pide uno nuevo abajo.",
"de": "Dieser Link funktioniert nicht. Versuch es noch einmal oder fordere unten einen neuen an.",
"it": "Questo link non funziona. Riprova, o chiedine uno nuovo qui sotto.",
"pt": "Este link não funciona. Tente de novo, ou peça um novo abaixo.",
"ru": "Ссылка не работает. Попробуйте ещё раз или запросите новую ниже.",
"tr": "Bağlantı çalışmıyor. Tekrar dene ya da aşağıdan yeni bir tane iste.",
"hi": "यह लिंक काम नहीं कर रहा। फिर कोशिश करें, या नीचे से नया लिंक माँगें।",
"ur": "یہ لنک کام نہیں کر رہا۔ دوبارہ کوشش کریں، یا نیچے سے نیا لنک منگوائیں۔",
"bn": "লিংকটি কাজ করছে না। আবার চেষ্টা করুন, বা নিচে নতুন লিংক চান।",
"tl": "Hindi gumagana ang link na ito. Subukan ulit, o humingi ng bago sa ibaba.",
"id": "Tautan ini tidak berfungsi. Coba lagi, atau minta yang baru di bawah.",
"ja": "このリンクは機能していません。もう一度お試しいただくか、下から新しいリンクをリクエストしてください。",
"ko": "이 링크가 작동하지 않습니다. 다시 시도하거나 아래에서 새 링크를 요청하세요.",
},
"تعذّر تغيير كلمة السر.": {
"en": "Could not change the password.",
"zh": "无法修改密码。",
"fr": "Impossible de changer le mot de passe.",
"es": "No se pudo cambiar la contraseña.",
"de": "Das Passwort konnte nicht geändert werden.",
"it": "Non è stato possibile cambiare la password.",
"pt": "Não foi possível mudar a senha.",
"ru": "Не удалось изменить пароль.",
"tr": "Şifre değiştirilemedi.",
"hi": "पासवर्ड बदला नहीं जा सका।",
"ur": "پاس ورڈ تبدیل نہیں ہو سکا۔",
"bn": "পাসওয়ার্ড বদলানো যায়নি।",
"tl": "Hindi nabago ang password.",
"id": "Kata sandi tidak bisa diubah.",
"ja": "パスワードを変更できませんでした。",
"ko": "비밀번호를 변경하지 못했습니다.",
},
"معرفناش نحمّل الإعلانات. اتأكد من الاتصال وجرّب تاني.": {
"en": "Could not load the listings. Check your connection and try again.",
"zh": "无法加载商品。请检查网络后重试。",
"fr": "Impossible de charger les annonces. Vérifiez votre connexion et réessayez.",
"es": "No se pudieron cargar los anuncios. Revisa tu conexión e inténtalo otra vez.",
"de": "Die Inserate konnten nicht geladen werden. Prüfe deine Verbindung und versuch es noch einmal.",
"it": "Non è stato possibile caricare gli annunci. Controlla la connessione e riprova.",
"pt": "Não foi possível carregar os anúncios. Verifique a conexão e tente de novo.",
"ru": "Не удалось загрузить объявления. Проверьте соединение и попробуйте ещё раз.",
"tr": "İlanlar yüklenemedi. Bağlantını kontrol edip tekrar dene.",
"hi": "लिस्टिंग लोड नहीं हो सकीं। अपना कनेक्शन जाँचें और फिर कोशिश करें।",
"ur": "اشتہارات لوڈ نہیں ہو سکے۔ اپنا کنکشن دیکھیں اور دوبارہ کوشش کریں۔",
"bn": "বিজ্ঞাপন লোড হয়নি। আপনার সংযোগ দেখে আবার চেষ্টা করুন।",
"tl": "Hindi na-load ang mga listing. Tingnan ang koneksyon at subukan ulit.",
"id": "Iklan tidak bisa dimuat. Periksa koneksi dan coba lagi.",
"ja": "広告を読み込めませんでした。接続を確認してもう一度お試しください。",
"ko": "광고를 불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.",
},
"مفيش إعلانات": {
"en": "No listings",
"zh": "暂无商品",
"fr": "Aucune annonce",
"es": "Sin anuncios",
"de": "Keine Inserate",
"it": "Nessun annuncio",
"pt": "Sem anúncios",
"ru": "Объявлений нет",
"tr": "İlan yok",
"hi": "कोई लिस्टिंग नहीं",
"ur": "کوئی اشتہار نہیں",
"bn": "কোনো বিজ্ঞাপন নেই",
"tl": "Walang listing",
"id": "Belum ada iklan",
"ja": "広告はありません",
"ko": "광고가 없습니다",
},
"إعلان واحد": {
"en": "1 listing",
"zh": "1 个商品",
"fr": "1 annonce",
"es": "1 anuncio",
"de": "1 Inserat",
"it": "1 annuncio",
"pt": "1 anúncio",
"ru": "1 объявление",
"tr": "1 ilan",
"hi": "1 लिस्टिंग",
"ur": "1 اشتہار",
"bn": "১টি বিজ্ঞাপন",
"tl": "1 listing",
"id": "1 iklan",
"ja": "広告1件",
"ko": "광고 1개",
},
"إعلانين": {
"en": "2 listings",
"zh": "2 个商品",
"fr": "2 annonces",
"es": "2 anuncios",
"de": "2 Inserate",
"it": "2 annunci",
"pt": "2 anúncios",
"ru": "2 объявления",
"tr": "2 ilan",
"hi": "2 लिस्टिंग",
"ur": "2 اشتہار",
"bn": "২টি বিজ্ঞাপন",
"tl": "2 listing",
"id": "2 iklan",
"ja": "広告2件",
"ko": "광고 2개",
},
" إعلانات": {
"en": " listings",
"zh": " 个商品",
"fr": " annonces",
"es": " anuncios",
"de": " Inserate",
"it": " annunci",
"pt": " anúncios",
"ru": " объявления",
"tr": " ilan",
"hi": " लिस्टिंग",
"ur": " اشتہار",
"bn": "টি বিজ্ঞাপন",
"tl": " listing",
"id": " iklan",
"ja": "件",
"ko": "개",
},
" إعلان": {
"en": " listing",
"zh": " 个商品",
"fr": " annonces",
"es": " anuncios",
"de": " Inserate",
"it": " annunci",
"pt": " anúncios",
"ru": " объявлений",
"tr": " ilan",
"hi": " लिस्टिंग",
"ur": " اشتہار",
"bn": "টি বিজ্ঞাপন",
"tl": " listing",
"id": " iklan",
"ja": "件",
"ko": "개",
},
"السعر على السؤال": {
"en": "Price on request",
"zh": "价格面议",
"fr": "Prix sur demande",
"es": "Precio a consultar",
"de": "Preis auf Anfrage",
"it": "Prezzo su richiesta",
"pt": "Preço a combinar",
"ru": "Цена по запросу",
"tr": "Fiyat sorulur",
"hi": "कीमत पूछें",
"ur": "قیمت پوچھیں",
"bn": "দাম জিজ্ঞেস করুন",
"tl": "Presyo kung tatanungin",
"id": "Harga nego",
"ja": "価格は応相談",
"ko": "가격 문의",
},
"دلوقتي": {
"en": "just now",
"zh": "刚刚",
"fr": "à l'instant",
"es": "ahora mismo",
"de": "gerade eben",
"it": "adesso",
"pt": "agora mesmo",
"ru": "только что",
"tr": "az önce",
"hi": "अभी",
"ur": "ابھی",
"bn": "এখনই",
"tl": "ngayon lang",
"id": "baru saja",
"ja": "たった今",
"ko": "방금",
},
"قبل ": {
"en": "",
"zh": "",
"fr": "",
"es": "hace ",
"de": "vor ",
"it": "",
"pt": "há ",
"ru": "",
"tr": "",
"hi": "",
"ur": "",
"bn": "",
"tl": "",
"id": ""
},
" ساعة": {
"en": "h ago",
"zh": "小时前",
"fr": " h",
"es": " h",
"de": " Std.",
"it": " h fa",
"pt": " h",
"ru": " ч назад",
"tr": " saat önce",
"hi": " घंटे पहले",
"ur": " گھنٹے پہلے",
"bn": " ঘণ্টা আগে",
"tl": " oras ang nakalipas",
"id": " jam lalu",
"ja": "時間前",
"ko": "시간 전",
},
"امبارح": {
"en": "yesterday",
"zh": "昨天",
"fr": "hier",
"es": "ayer",
"de": "gestern",
"it": "ieri",
"pt": "ontem",
"ru": "вчера",
"tr": "dün",
"hi": "कल",
"ur": "کل",
"bn": "গতকাল",
"tl": "kahapon",
"id": "kemarin",
"ja": "昨日",
"ko": "어제",
},
" يوم": {
"en": "d ago",
"zh": "天前",
"fr": " j",
"es": " d",
"de": " Tagen",
"it": " g fa",
"pt": " d",
"ru": " дн назад",
"tr": " gün önce",
"hi": " दिन पहले",
"ur": " دن پہلے",
"bn": " দিন আগে",
"tl": " araw ang nakalipas",
"id": " hari lalu",
"ja": "日前",
"ko": "일 전",
},
"كل الدول": {
"en": "All countries",
"zh": "所有国家",
"fr": "Tous les pays",
"es": "Todos los países",
"de": "Alle Länder",
"it": "Tutti i paesi",
"pt": "Todos os países",
"ru": "Все страны",
"tr": "Tüm ülkeler",
"hi": "सभी देश",
"ur": "تمام ممالک",
"bn": "সব দেশ",
"tl": "Lahat ng bansa",
"id": "Semua negara",
"ja": "すべての国",
"ko": "모든 국가",
},
"اختار الدولة": {
"en": "Choose a country",
"zh": "选择国家",
"fr": "Choisir un pays",
"es": "Elige un país",
"de": "Land wählen",
"it": "Scegli un paese",
"pt": "Escolha um país",
"ru": "Выберите страну",
"tr": "Ülke seç",
"hi": "देश चुनें",
"ur": "ملک منتخب کریں",
"bn": "দেশ বেছে নিন",
"tl": "Pumili ng bansa",
"id": "Pilih negara",
"ja": "国を選択",
"ko": "국가 선택",
},
"بنحمّل…": {
"en": "Loading…",
"zh": "加载中…",
"fr": "Chargement…",
"es": "Cargando…",
"de": "Wird geladen…",
"it": "Caricamento…",
"pt": "Carregando…",
"ru": "Загрузка…",
"tr": "Yükleniyor…",
"hi": "लोड हो रहा है…",
"ur": "لوڈ ہو رہا ہے…",
"bn": "লোড হচ্ছে…",
"tl": "Naglo-load…",
"id": "Memuat…",
"ja": "読み込み中…",
"ko": "불러오는 중…",
},
"بنحمّل الإعلانات…": {
"en": "Loading listings…",
"zh": "正在加载商品…",
"fr": "Chargement des annonces…",
"es": "Cargando anuncios…",
"de": "Inserate werden geladen…",
"it": "Caricamento degli annunci…",
"pt": "Carregando anúncios…",
"ru": "Загружаем объявления…",
"tr": "İlanlar yükleniyor…",
"hi": "लिस्टिंग लोड हो रही हैं…",
"ur": "اشتہارات لوڈ ہو رہے ہیں…",
"bn": "বিজ্ঞাপন লোড হচ্ছে…",
"tl": "Naglo-load ng mga listing…",
"id": "Memuat iklan…",
"ja": "広告を読み込み中…",
"ko": "광고를 불러오는 중…",
},
" على Global Market": {
"en": " on Global Market",
"zh": "（Global Market）",
"fr": " sur Global Market",
"es": " en Global Market",
"de": " auf Global Market",
"it": " su Global Market",
"pt": " no Global Market",
"ru": " на Global Market",
"tr": " Global Market'te",
"hi": " Global Market पर",
"ur": " Global Market پر",
"bn": " Global Market-এ",
"tl": " sa Global Market",
"id": " di Global Market",
"ja": "（Global Market）",
"ko": "(Global Market)",
},
"حصلت مشكلة": {
"en": "Something went wrong",
"zh": "出错了",
"fr": "Un problème est survenu",
"es": "Algo salió mal",
"de": "Etwas ist schiefgelaufen",
"it": "Qualcosa è andato storto",
"pt": "Algo deu errado",
"ru": "Что-то пошло не так",
"tr": "Bir şeyler ters gitti",
"hi": "कुछ गड़बड़ हो गई",
"ur": "کچھ غلط ہو گیا",
"bn": "কিছু একটা ভুল হয়েছে",
"tl": "May nangyaring mali",
"id": "Ada yang salah",
"ja": "問題が発生しました",
"ko": "문제가 발생했습니다",
},
"جرّب تاني": {
"en": "Try again",
"zh": "重试",
"fr": "Réessayer",
"es": "Inténtalo otra vez",
"de": "Noch einmal versuchen",
"it": "Riprova",
"pt": "Tentar de novo",
"ru": "Попробовать ещё раз",
"tr": "Tekrar dene",
"hi": "फिर कोशिश करें",
"ur": "دوبارہ کوشش کریں",
"bn": "আবার চেষ্টা করুন",
"tl": "Subukan ulit",
"id": "Coba lagi",
"ja": "もう一度試す",
"ko": "다시 시도",
},
"مفيش إعلانات لسه": {
"en": "No listings yet",
"zh": "还没有商品",
"fr": "Pas encore d'annonce",
"es": "Todavía no hay anuncios",
"de": "Noch keine Inserate",
"it": "Ancora nessun annuncio",
"pt": "Ainda não há anúncios",
"ru": "Объявлений пока нет",
"tr": "Henüz ilan yok",
"hi": "अभी कोई लिस्टिंग नहीं",
"ur": "ابھی کوئی اشتہار نہیں",
"bn": "এখনো কোনো বিজ্ঞাপন নেই",
"tl": "Wala pang listing",
"id": "Belum ada iklan",
"ja": "まだ広告がありません",
"ko": "아직 광고가 없습니다",
},
"مفيش نتايج للفلتر ده": {
"en": "No results for this filter",
"zh": "没有符合条件的结果",
"fr": "Aucun résultat pour ce filtre",
"es": "Sin resultados para este filtro",
"de": "Keine Treffer für diesen Filter",
"it": "Nessun risultato per questo filtro",
"pt": "Sem resultados para este filtro",
"ru": "По этому фильтру ничего нет",
"tr": "Bu filtre için sonuç yok",
"hi": "इस फ़िल्टर के लिए कोई नतीजा नहीं",
"ur": "اس فلٹر کے لیے کوئی نتیجہ نہیں",
"bn": "এই ফিল্টারে কোনো ফল নেই",
"tl": "Walang resulta sa filter na ito",
"id": "Tidak ada hasil untuk filter ini",
"ja": "この条件に一致する広告はありません",
"ko": "이 조건에 맞는 광고가 없습니다",
},
"كن أول واحد ينشر. إعلانك بيظهر لكل اللي يفتح اللينك.": {
"en": "Be the first to post. Your listing is visible to everyone who opens the link.",
"zh": "成为第一个发布的人。打开链接的人都能看到你的商品。",
"fr": "Soyez le premier à publier. Votre annonce est visible par tous ceux qui ouvrent le lien.",
"es": "Sé el primero en publicar. Tu anuncio lo ve cualquiera que abra el enlace.",
"de": "Sei der Erste, der etwas einstellt. Dein Inserat sehen alle, die den Link öffnen.",
"it": "Pubblica per primo. Il tuo annuncio lo vede chiunque apra il link.",
"pt": "Seja o primeiro a publicar. Seu anúncio aparece para todos que abrirem o link.",
"ru": "Станьте первым. Ваше объявление увидят все, кто откроет ссылку.",
"tr": "İlk ilanı sen ver. İlanını bağlantıyı açan herkes görür.",
"hi": "सबसे पहले आप पोस्ट करें। आपकी लिस्टिंग हर उस व्यक्ति को दिखती है जो लिंक खोलता है।",
"ur": "سب سے پہلے آپ شائع کریں۔ آپ کا اشتہار ہر اس شخص کو دکھائی دیتا ہے جو لنک کھولتا ہے۔",
"bn": "আপনি প্রথম পোস্ট করুন। আপনার বিজ্ঞাপন যে কেউ লিংক খুললে দেখতে পাবে।",
"tl": "Ikaw ang maunang mag-post. Makikita ng lahat ng nagbukas ng link ang listing mo.",
"id": "Jadilah yang pertama memasang. Iklan Anda terlihat oleh siapa pun yang membuka tautan.",
"ja": "最初の出品者になりましょう。あなたの広告はリンクを開いた全員に表示されます。",
"ko": "첫 번째 판매자가 되어 보세요. 링크를 연 모든 사람에게 광고가 표시됩니다.",
},
"جرّب فئة تانية، أو امسح الفلاتر.": {
"en": "Try another category, or clear the filters.",
"zh": "试试其他分类，或清除筛选。",
"fr": "Essayez une autre catégorie, ou effacez les filtres.",
"es": "Prueba otra categoría o borra los filtros.",
"de": "Versuch eine andere Kategorie oder lösche die Filter.",
"it": "Prova un'altra categoria, o cancella i filtri.",
"pt": "Tente outra categoria, ou limpe os filtros.",
"ru": "Попробуйте другую категорию или сбросьте фильтры.",
"tr": "Başka bir kategori dene ya da filtreleri temizle.",
"hi": "कोई दूसरी श्रेणी आज़माएँ, या फ़िल्टर हटा दें।",
"ur": "کوئی دوسرا زمرہ آزمائیں، یا فلٹر ہٹا دیں۔",
"bn": "অন্য বিভাগ দেখুন, বা ফিল্টার মুছে দিন।",
"tl": "Subukan ang ibang kategorya, o i-clear ang mga filter.",
"id": "Coba kategori lain, atau hapus filter.",
"ja": "別のカテゴリーを試すか、フィルターを解除してください。",
"ko": "다른 카테고리를 선택하거나 필터를 해제하세요.",
},
"مفيش طلبات في القسم ده لسه": {
"en": "No wanted posts here yet",
"zh": "这里还没有求购信息",
"ja": "このカテゴリーにはまだ募集がありません",
"ko": "이 카테고리에는 아직 구합니다 글이 없습니다",
},
"انشر إعلان مطلوب وخلّي اللي عنده الحاجة يوصلك على واتساب.": {
"en": "Post a wanted ad and whoever has the item reaches you on WhatsApp.",
"zh": "发布求购信息，有货的人会通过 WhatsApp 联系你。",
"ja": "募集広告を出せば、持っている人が WhatsApp で連絡してきます。",
"ko": "구합니다 글을 올리면 물건을 가진 사람이 WhatsApp으로 연락합니다.",
},
"انشر إعلان": {
"en": "Post a listing",
"zh": "发布商品",
"fr": "Publier une annonce",
"es": "Publicar un anuncio",
"de": "Inserat aufgeben",
"it": "Pubblica un annuncio",
"pt": "Publicar um anúncio",
"ru": "Подать объявление",
"tr": "İlan ver",
"hi": "लिस्टिंग पोस्ट करें",
"ur": "اشتہار شائع کریں",
"bn": "বিজ্ঞাপন দিন",
"tl": "Mag-post ng listing",
"id": "Pasang iklan",
"ja": "広告を出す",
"ko": "광고 올리기",
},
"رجوع للتصفح": {
"en": "Back to browsing",
"zh": "返回浏览",
"fr": "Retour aux annonces",
"es": "Volver a explorar",
"de": "Zurück zum Stöbern",
"it": "Torna a sfogliare",
"pt": "Voltar a navegar",
"ru": "Вернуться к просмотру",
"tr": "Gözatmaya dön",
"hi": "देखने पर वापस जाएँ",
"ur": "دیکھنے پر واپس جائیں",
"bn": "দেখায় ফিরে যান",
"tl": "Bumalik sa pag-browse",
"id": "Kembali menjelajah",
"ja": "閲覧に戻る",
"ko": "둘러보기로 돌아가기",
},
"البايع مسابش رقم صالح.": {
"en": "The seller did not leave a valid number.",
"zh": "卖家没有留下有效号码。",
"fr": "Le vendeur n'a pas laissé de numéro valide.",
"es": "El vendedor no dejó un número válido.",
"de": "Der Verkäufer hat keine gültige Nummer hinterlassen.",
"it": "Il venditore non ha lasciato un numero valido.",
"pt": "O vendedor não deixou um número válido.",
"ru": "Продавец не оставил действующий номер.",
"tr": "Satıcı geçerli bir numara bırakmadı.",
"hi": "विक्रेता ने कोई मान्य नंबर नहीं छोड़ा।",
"ur": "بیچنے والے نے کوئی درست نمبر نہیں چھوڑا۔",
"bn": "বিক্রেতা কোনো বৈধ নম্বর দেননি।",
"tl": "Walang valid na numero ang iniwan ng nagbebenta.",
"id": "Penjual tidak meninggalkan nomor yang valid.",
"ja": "売り手は有効な番号を登録していません。",
"ko": "판매자가 유효한 번호를 등록하지 않았습니다.",
},
"البايع مبيّنش رقمه هنا. راسله على واتساب.": {
"en": "The seller did not show their number here. Message them on WhatsApp.",
"zh": "卖家未在此显示号码。请用 WhatsApp 联系。",
"fr": "Le vendeur n'a pas affiché son numéro ici. Écrivez-lui sur WhatsApp.",
"es": "El vendedor no mostró su número aquí. Escríbele por WhatsApp.",
"de": "Der Verkäufer hat seine Nummer hier nicht angezeigt. Schreib ihm auf WhatsApp.",
"it": "Il venditore non ha mostrato il numero qui. Scrivigli su WhatsApp.",
"pt": "O vendedor não mostrou o número aqui. Fale com ele no WhatsApp.",
"ru": "Продавец не показал номер здесь. Напишите ему в WhatsApp.",
"tr": "Satıcı numarasını burada göstermedi. WhatsApp'tan yaz.",
"hi": "विक्रेता ने यहाँ अपना नंबर नहीं दिखाया। WhatsApp पर संदेश भेजें।",
"ur": "بیچنے والے نے یہاں اپنا نمبر نہیں دکھایا۔ WhatsApp پر پیغام بھیجیں۔",
"bn": "বিক্রেতা এখানে নম্বর দেখাননি। WhatsApp-এ বার্তা পাঠান।",
"tl": "Hindi ipinakita ng nagbebenta ang numero niya dito. I-message siya sa WhatsApp.",
"id": "Penjual tidak menampilkan nomornya di sini. Kirimi dia pesan di WhatsApp.",
"ja": "売り手はここに番号を表示していません。WhatsAppで連絡してください。",
"ko": "판매자가 번호를 표시하지 않았습니다. WhatsApp으로 연락하세요.",
},
"راسل على واتساب": {
"en": "Message on WhatsApp",
"zh": "用 WhatsApp 联系",
"fr": "Écrire sur WhatsApp",
"es": "Escribir por WhatsApp",
"de": "Auf WhatsApp schreiben",
"it": "Scrivi su WhatsApp",
"pt": "Falar no WhatsApp",
"ru": "Написать в WhatsApp",
"tr": "WhatsApp'tan yaz",
"hi": "WhatsApp पर संदेश भेजें",
"ur": "WhatsApp پر پیغام بھیجیں",
"bn": "WhatsApp-এ বার্তা পাঠান",
"tl": "I-message sa WhatsApp",
"id": "Kirim pesan di WhatsApp",
"ja": "WhatsAppでメッセージ",
"ko": "WhatsApp으로 메시지",
},
"اتصل": {
"en": "Call",
"zh": "拨打",
"fr": "Appeler",
"es": "Llamar",
"de": "Anrufen",
"it": "Chiama",
"pt": "Ligar",
"ru": "Позвонить",
"tr": "Ara",
"hi": "कॉल करें",
"ur": "کال کریں",
"bn": "কল করুন",
"tl": "Tumawag",
"id": "Telepon",
"ja": "電話",
"ko": "전화",
},
"واتساب": {
"en": "WhatsApp",
"zh": "WhatsApp",
"fr": "WhatsApp",
"es": "WhatsApp",
"de": "WhatsApp",
"it": "WhatsApp",
"pt": "WhatsApp",
"ru": "WhatsApp",
"tr": "WhatsApp",
"hi": "WhatsApp",
"ur": "WhatsApp",
"bn": "WhatsApp",
"tl": "WhatsApp",
"id": "WhatsApp",
"ja": "WhatsApp",
"ko": "WhatsApp",
},
"ده إعلانك.": {
"en": "This is your listing.",
"zh": "这是你的商品。",
"fr": "Ceci est votre annonce.",
"es": "Este anuncio es tuyo.",
"de": "Das ist dein Inserat.",
"it": "Questo è il tuo annuncio.",
"pt": "Este anúncio é seu.",
"ru": "Это ваше объявление.",
"tr": "Bu ilan senin.",
"hi": "यह आपकी लिस्टिंग है।",
"ur": "یہ آپ کا اشتہار ہے۔",
"bn": "এটি আপনার বিজ্ঞাপন।",
"tl": "Listing mo ito.",
"id": "Ini iklan Anda.",
"ja": "これはあなたの広告です。",
"ko": "내 광고입니다.",
},
"احذف الإعلان": {
"en": "Delete listing",
"zh": "删除商品",
"fr": "Supprimer l'annonce",
"es": "Borrar anuncio",
"de": "Inserat löschen",
"it": "Elimina annuncio",
"pt": "Apagar anúncio",
"ru": "Удалить объявление",
"tr": "İlanı sil",
"hi": "लिस्टिंग हटाएँ",
"ur": "اشتہار حذف کریں",
"bn": "বিজ্ঞাপন মুছুন",
"tl": "Burahin ang listing",
"id": "Hapus iklan",
"ja": "広告を削除",
"ko": "광고 삭제",
},
"بنحذف…": {
"en": "Deleting…",
"zh": "删除中…",
"fr": "Suppression…",
"es": "Borrando…",
"de": "Wird gelöscht…",
"it": "Eliminazione…",
"pt": "Apagando…",
"ru": "Удаляем…",
"tr": "Siliniyor…",
"hi": "हटा रहे हैं…",
"ur": "حذف ہو رہا ہے…",
"bn": "মুছে ফেলা হচ্ছে…",
"tl": "Binubura…",
"id": "Menghapus…",
"ja": "削除中…",
"ko": "삭제 중…",
},
"معرفناش نحذف دلوقتي. جرّب تاني.": {
"en": "Could not delete right now. Try again.",
"zh": "现在无法删除。请重试。",
"fr": "Impossible de supprimer maintenant. Réessayez.",
"es": "No se pudo borrar ahora. Inténtalo otra vez.",
"de": "Löschen ging gerade nicht. Versuch es noch einmal.",
"it": "Non è stato possibile eliminare ora. Riprova.",
"pt": "Não foi possível apagar agora. Tente de novo.",
"ru": "Сейчас удалить не удалось. Попробуйте ещё раз.",
"tr": "Şu anda silinemedi. Tekrar dene.",
"hi": "अभी हटाई नहीं जा सकी। फिर कोशिश करें।",
"ur": "ابھی حذف نہیں ہو سکا۔ دوبارہ کوشش کریں۔",
"bn": "এখন মুছতে পারা যায়নি। আবার চেষ্টা করুন।",
"tl": "Hindi nabura ngayon. Subukan ulit.",
"id": "Tidak bisa menghapus sekarang. Coba lagi.",
"ja": "今は削除できません。もう一度お試しください。",
"ko": "지금은 삭제할 수 없습니다. 다시 시도하세요.",
},
"بلّغ عن الإعلان": {
"en": "Report listing",
"zh": "举报商品",
"fr": "Signaler l'annonce",
"es": "Denunciar anuncio",
"de": "Inserat melden",
"it": "Segnala annuncio",
"pt": "Denunciar anúncio",
"ru": "Пожаловаться на объявление",
"tr": "İlanı bildir",
"hi": "लिस्टिंग की रिपोर्ट करें",
"ur": "اشتہار کی اطلاع دیں",
"bn": "বিজ্ঞাপনের রিপোর্ট করুন",
"tl": "I-report ang listing",
"id": "Laporkan iklan",
"ja": "広告を報告",
"ko": "광고 신고",
},
"بنبعت…": {
"en": "Sending…",
"zh": "发送中…",
"fr": "Envoi…",
"es": "Enviando…",
"de": "Wird gesendet…",
"it": "Invio…",
"pt": "Enviando…",
"ru": "Отправляем…",
"tr": "Gönderiliyor…",
"hi": "भेज रहे हैं…",
"ur": "بھیجا جا رہا ہے…",
"bn": "পাঠানো হচ্ছে…",
"tl": "Ipinapadala…",
"id": "Mengirim…",
"ja": "送信中…",
"ko": "전송 중…",
},
"شكرًا، الإعلان اتبلّغ عنه للمراجعة.": {
"en": "Thanks, the listing was reported for review.",
"zh": "谢谢，已举报该商品等待审核。",
"fr": "Merci, l'annonce a été signalée pour vérification.",
"es": "Gracias, el anuncio se envió a revisión.",
"de": "Danke, das Inserat wurde zur Prüfung gemeldet.",
"it": "Grazie, l'annuncio è stato segnalato per la verifica.",
"pt": "Obrigado, o anúncio foi enviado para análise.",
"ru": "Спасибо, объявление отправлено на проверку.",
"tr": "Teşekkürler, ilan incelemeye gönderildi.",
"hi": "धन्यवाद, लिस्टिंग जाँच के लिए भेज दी गई है।",
"ur": "شکریہ، اشتہار جانچ کے لیے بھیج دیا گیا ہے۔",
"bn": "ধন্যবাদ, বিজ্ঞাপনটি যাচাইয়ের জন্য পাঠানো হয়েছে।",
"tl": "Salamat, naipadala na ang listing para suriin.",
"id": "Terima kasih, iklan sudah dilaporkan untuk ditinjau.",
"ja": "ありがとうございます。広告は審査のために報告されました。",
"ko": "감사합니다. 광고가 검토를 위해 신고되었습니다.",
},
"معرفناش نبعت البلاغ. جرّب تاني.": {
"en": "Could not send the report. Try again.",
"zh": "无法发送举报。请重试。",
"fr": "Impossible d'envoyer le signalement. Réessayez.",
"es": "No se pudo enviar la denuncia. Inténtalo otra vez.",
"de": "Die Meldung konnte nicht gesendet werden. Versuch es noch einmal.",
"it": "Non è stato possibile inviare la segnalazione. Riprova.",
"pt": "Não foi possível enviar a denúncia. Tente de novo.",
"ru": "Не удалось отправить жалобу. Попробуйте ещё раз.",
"tr": "Bildirim gönderilemedi. Tekrar dene.",
"hi": "रिपोर्ट नहीं भेजी जा सकी। फिर कोशिश करें।",
"ur": "اطلاع نہیں بھیجی جا سکی۔ دوبارہ کوشش کریں۔",
"bn": "রিপোর্ট পাঠানো যায়নি। আবার চেষ্টা করুন।",
"tl": "Hindi naipadala ang report. Subukan ulit.",
"id": "Laporan tidak bisa dikirim. Coba lagi.",
"ja": "報告を送信できませんでした。もう一度お試しください。",
"ko": "신고를 보내지 못했습니다. 다시 시도하세요.",
},
"الاتفاق والدفع بين البايع والمشتري على طول. المنصة بتاخد عمولتها بعد ما الصفقة تتم.": {
"en": "The deal and the payment happen directly between buyer and seller. No commission from anyone.",
"zh": "交易和付款由买卖双方直接完成。不向任何人收取佣金。",
"fr": "L'accord et le paiement se font directement entre acheteur et vendeur. Aucune commission prélevée.",
"es": "El trato y el pago son directamente entre comprador y vendedor. Sin comisión para nadie.",
"de": "Absprache und Zahlung laufen direkt zwischen Käufer und Verkäufer. Von niemandem eine Provision.",
"it": "L'accordo e il pagamento avvengono direttamente tra compratore e venditore. Nessuna commissione da nessuno.",
"pt": "O acordo e o pagamento acontecem direto entre comprador e vendedor. Nenhuma comissão de ninguém.",
"ru": "Договор и оплата идут напрямую между покупателем и продавцом. Комиссию никто не платит.",
"tr": "Anlaşma ve ödeme doğrudan alıcı ile satıcı arasında olur. Kimseden komisyon alınmaz.",
"hi": "सौदा और भुगतान सीधे खरीदार और विक्रेता के बीच होता है। किसी से कोई कमीशन नहीं।",
"ur": "سودا اور ادائیگی سیدھے خریدار اور بیچنے والے کے درمیان ہوتی ہے۔ کسی سے کوئی کمیشن نہیں۔",
"bn": "চুক্তি ও পেমেন্ট সরাসরি ক্রেতা ও বিক্রেতার মধ্যে হয়। কারও কাছ থেকে কোনো কমিশন নেই।",
"tl": "Ang usapan at bayad ay direkta sa pagitan ng bumibili at nagbebenta. Walang komisyon mula sa kahit kanino.",
"id": "Kesepakatan dan pembayaran langsung antara pembeli dan penjual. Tidak ada komisi dari siapa pun.",
"ja": "取引と支払いは買い手と売り手の間で直接行われます。手数料は誰からもかかりません。",
"ko": "거래와 결제는 구매자와 판매자 사이에서 직접 이루어집니다. 누구에게도 수수료가 없습니다.",
},
"لسه منشرتش حاجة.": {
"en": "You have not posted anything yet.",
"zh": "你还没有发布任何商品。",
"fr": "Vous n'avez encore rien publié.",
"es": "Todavía no has publicado nada.",
"de": "Du hast noch nichts eingestellt.",
"it": "Non hai ancora pubblicato nulla.",
"pt": "Você ainda não publicou nada.",
"ru": "Вы ещё ничего не разместили.",
"tr": "Henüz bir şey yayınlamadın.",
"hi": "आपने अभी कुछ पोस्ट नहीं किया।",
"ur": "آپ نے ابھی کچھ شائع نہیں کیا۔",
"bn": "আপনি এখনো কিছু পোস্ট করেননি।",
"tl": "Wala ka pang nai-post.",
"id": "Anda belum memasang apa pun.",
"ja": "まだ何も出品していません。",
"ko": "아직 아무것도 올리지 않았습니다.",
},
"سجّل دخول عشان تشوف إعلاناتك وتديرها.": {
"en": "Sign in to see and manage your listings.",
"zh": "登录后可查看和管理你的商品。",
"fr": "Connectez-vous pour voir et gérer vos annonces.",
"es": "Inicia sesión para ver y gestionar tus anuncios.",
"de": "Melde dich an, um deine Inserate zu sehen und zu verwalten.",
"it": "Accedi per vedere e gestire i tuoi annunci.",
"pt": "Entre para ver e gerenciar seus anúncios.",
"ru": "Войдите, чтобы видеть свои объявления и управлять ими.",
"tr": "İlanlarını görmek ve yönetmek için giriş yap.",
"hi": "अपनी लिस्टिंग देखने और संभालने के लिए साइन इन करें।",
"ur": "اپنے اشتہارات دیکھنے اور سنبھالنے کے لیے سائن اِن کریں۔",
"bn": "আপনার বিজ্ঞাপন দেখতে ও চালাতে সাইন ইন করুন।",
"tl": "Mag-sign in para makita at mapamahalaan ang mga listing mo.",
"id": "Masuk untuk melihat dan mengelola iklan Anda.",
"ja": "サインインすると広告の確認と管理ができます。",
"ko": "로그인하면 광고를 확인하고 관리할 수 있습니다.",
},
"اختار صورة": {
"en": "Choose a photo",
"zh": "选择图片",
"fr": "Choisir une photo",
"es": "Elegir una foto",
"de": "Foto wählen",
"it": "Scegli una foto",
"pt": "Escolher uma foto",
"ru": "Выбрать фото",
"tr": "Fotoğraf seç",
"hi": "फ़ोटो चुनें",
"ur": "تصویر منتخب کریں",
"bn": "ছবি বেছে নিন",
"tl": "Pumili ng larawan",
"id": "Pilih foto",
"ja": "写真を選択",
"ko": "사진 선택",
},
"الصورة اللي اخترتها": {
"en": "Your chosen photo",
"zh": "你选择的图片",
"fr": "Votre photo",
"es": "Tu foto elegida",
"de": "Dein gewähltes Foto",
"it": "La tua foto",
"pt": "Sua foto escolhida",
"ru": "Ваше фото",
"tr": "Seçtiğin fotoğraf",
"hi": "आपकी चुनी फ़ोटो",
"ur": "آپ کی منتخب تصویر",
"bn": "আপনার বেছে নেওয়া ছবি",
"tl": "Ang pinili mong larawan",
"id": "Foto pilihan Anda",
"ja": "選択した写真",
"ko": "선택한 사진",
},
"شيل الصورة": {
"en": "Remove photo",
"zh": "移除图片",
"fr": "Retirer la photo",
"es": "Quitar la foto",
"de": "Foto entfernen",
"it": "Rimuovi la foto",
"pt": "Remover a foto",
"ru": "Убрать фото",
"tr": "Fotoğrafı kaldır",
"hi": "फ़ोटो हटाएँ",
"ur": "تصویر ہٹائیں",
"bn": "ছবি সরান",
"tl": "Alisin ang larawan",
"id": "Hapus foto",
"ja": "写真を削除",
"ko": "사진 삭제",
},
"اكتب اللي بتبيعه.": {
"en": "Describe what you are selling.",
"zh": "请描述你要卖的东西。",
"fr": "Décrivez ce que vous vendez.",
"es": "Describe lo que vendes.",
"de": "Beschreib, was du verkaufst.",
"it": "Descrivi cosa vendi.",
"pt": "Descreva o que você vende.",
"ru": "Опишите, что вы продаёте.",
"tr": "Neyi sattığını yaz.",
"hi": "लिखें कि आप क्या बेच रहे हैं।",
"ur": "لکھیں کہ آپ کیا بیچ رہے ہیں۔",
"bn": "আপনি কী বিক্রি করছেন লিখুন।",
"tl": "Ilarawan kung ano ang ibinebenta mo.",
"id": "Jelaskan apa yang Anda jual.",
"ja": "販売する商品を説明してください。",
"ko": "판매할 물건을 설명하세요.",
},
"اكتب المدينة.": {
"en": "Enter the city.",
"zh": "请输入城市。",
"fr": "Saisissez la ville.",
"es": "Escribe la ciudad.",
"de": "Gib die Stadt ein.",
"it": "Inserisci la città.",
"pt": "Digite a cidade.",
"ru": "Укажите город.",
"tr": "Şehri yaz.",
"hi": "शहर लिखें।",
"ur": "شہر لکھیں۔",
"bn": "শহরের নাম লিখুন।",
"tl": "Ilagay ang lungsod.",
"id": "Tulis kota.",
"ja": "都市を入力してください。",
"ko": "도시를 입력하세요.",
},
"اكتب رقم موبايل مع كود الدولة.": {
"en": "Enter a mobile number with the country code.",
"zh": "请输入带国家代码的手机号。",
"fr": "Saisissez un numéro de mobile avec l'indicatif du pays.",
"es": "Escribe un número de móvil con el código del país.",
"de": "Gib eine Handynummer mit Ländervorwahl ein.",
"it": "Inserisci un numero di cellulare con il prefisso del paese.",
"pt": "Digite um número de celular com o código do país.",
"ru": "Укажите номер мобильного с кодом страны.",
"tr": "Ülke koduyla birlikte cep telefonu numarası yaz.",
"hi": "देश कोड के साथ मोबाइल नंबर लिखें।",
"ur": "ملکی کوڈ کے ساتھ موبائل نمبر لکھیں۔",
"bn": "দেশের কোডসহ মোবাইল নম্বর লিখুন।",
"tl": "Ilagay ang numero ng cellphone kasama ang country code.",
"id": "Tulis nomor ponsel dengan kode negara.",
"ja": "国番号付きの携帯番号を入力してください。",
"ko": "국가 코드가 포함된 휴대폰 번호를 입력하세요.",
},
"اختار الفئة.": {
"en": "Choose a category.",
"zh": "请选择分类。",
"fr": "Choisissez une catégorie.",
"es": "Elige una categoría.",
"de": "Wähle eine Kategorie.",
"it": "Scegli una categoria.",
"pt": "Escolha uma categoria.",
"ru": "Выберите категорию.",
"tr": "Bir kategori seç.",
"hi": "श्रेणी चुनें।",
"ur": "زمرہ منتخب کریں۔",
"bn": "একটি বিভাগ বেছে নিন।",
"tl": "Pumili ng kategorya.",
"id": "Pilih kategori.",
"ja": "カテゴリーを選択してください。",
"ko": "카테고리를 선택하세요.",
},
"اختار الدولة.": {
"en": "Choose a country.",
"zh": "请选择国家。",
"fr": "Choisissez un pays.",
"es": "Elige un país.",
"de": "Wähle ein Land.",
"it": "Scegli un paese.",
"pt": "Escolha um país.",
"ru": "Выберите страну.",
"tr": "Bir ülke seç.",
"hi": "देश चुनें।",
"ur": "ملک منتخب کریں۔",
"bn": "একটি দেশ বেছে নিন।",
"tl": "Pumili ng bansa.",
"id": "Pilih negara.",
"ja": "国を選択してください。",
"ko": "국가를 선택하세요.",
},
"سجّل دخول عشان تنشر إعلان.": {
"en": "Sign in to post a listing.",
"zh": "登录后发布商品。",
"fr": "Connectez-vous pour publier une annonce.",
"es": "Inicia sesión para publicar un anuncio.",
"de": "Melde dich an, um ein Inserat aufzugeben.",
"it": "Accedi per pubblicare un annuncio.",
"pt": "Entre para publicar um anúncio.",
"ru": "Войдите, чтобы подать объявление.",
"tr": "İlan vermek için giriş yap.",
"hi": "लिस्टिंग पोस्ट करने के लिए साइन इन करें।",
"ur": "اشتہار شائع کرنے کے لیے سائن اِن کریں۔",
"bn": "বিজ্ঞাপন দিতে সাইন ইন করুন।",
"tl": "Mag-sign in para makapag-post ng listing.",
"id": "Masuk untuk memasang iklan.",
"ja": "サインインして広告を出してください。",
"ko": "로그인하고 광고를 올리세요.",
},
"بننشر…": {
"en": "Posting…",
"zh": "发布中…",
"fr": "Publication…",
"es": "Publicando…",
"de": "Wird eingestellt…",
"it": "Pubblicazione…",
"pt": "Publicando…",
"ru": "Публикуем…",
"tr": "Yayınlanıyor…",
"hi": "पोस्ट हो रहा है…",
"ur": "شائع ہو رہا ہے…",
"bn": "পোস্ট হচ্ছে…",
"tl": "Nagpo-post…",
"id": "Memasang…",
"ja": "出品中…",
"ko": "올리는 중…",
},
"وصلت لحد ١٠ إعلانات في اليوم. جرّب بكرة.": {
"en": "You have reached 10 listings today. Try again tomorrow.",
"zh": "你今天已达 10 条上限。明天再试。",
"fr": "Vous avez atteint 10 annonces aujourd'hui. Réessayez demain.",
"es": "Has llegado a 10 anuncios hoy. Inténtalo mañana.",
"de": "Du hast heute 10 Inserate erreicht. Versuch es morgen wieder.",
"it": "Hai raggiunto 10 annunci oggi. Riprova domani.",
"pt": "Você chegou a 10 anúncios hoje. Tente amanhã.",
"ru": "Вы достигли 10 объявлений за сегодня. Попробуйте завтра.",
"tr": "Bugün 10 ilana ulaştın. Yarın tekrar dene.",
"hi": "आज आप 10 लिस्टिंग तक पहुँच गए हैं। कल फिर कोशिश करें।",
"ur": "آج آپ 10 اشتہارات تک پہنچ گئے ہیں۔ کل دوبارہ کوشش کریں۔",
"bn": "আজ আপনি ১০টি বিজ্ঞাপনে পৌঁছেছেন। কাল আবার চেষ্টা করুন।",
"tl": "Umabot ka na sa 10 listing ngayong araw. Subukan bukas.",
"id": "Anda sudah mencapai 10 iklan hari ini. Coba lagi besok.",
"ja": "本日の出品上限（10件）に達しました。明日もう一度お試しください。",
"ko": "오늘 광고 한도(10개)에 도달했습니다. 내일 다시 시도하세요.",
},
"معرفناش ننشر. اتأكد من الاتصال وجرّب تاني.": {
"en": "Could not post. Check your connection and try again.",
"zh": "无法发布。请检查网络后重试。",
"fr": "Impossible de publier. Vérifiez votre connexion et réessayez.",
"es": "No se pudo publicar. Revisa tu conexión e inténtalo otra vez.",
"de": "Einstellen ging nicht. Prüfe deine Verbindung und versuch es noch einmal.",
"it": "Non è stato possibile pubblicare. Controlla la connessione e riprova.",
"pt": "Não foi possível publicar. Verifique a conexão e tente de novo.",
"ru": "Не удалось опубликовать. Проверьте соединение и попробуйте ещё раз.",
"tr": "Yayınlanamadı. Bağlantını kontrol edip tekrar dene.",
"hi": "पोस्ट नहीं हो सका। अपना कनेक्शन जाँचें और फिर कोशिश करें।",
"ur": "شائع نہیں ہو سکا۔ اپنا کنکشن دیکھیں اور دوبارہ کوشش کریں۔",
"bn": "পোস্ট করা যায়নি। আপনার সংযোগ দেখে আবার চেষ্টা করুন।",
"tl": "Hindi na-post. Tingnan ang koneksyon at subukan ulit.",
"id": "Tidak bisa memasang. Periksa koneksi dan coba lagi.",
"ja": "出品できませんでした。接続を確認してもう一度お試しください。",
"ko": "올리지 못했습니다. 연결을 확인하고 다시 시도하세요.",
},
"الإيميل أو كلمة السر غير صحيحة، أو الحساب لسه مش موجود. لو معندكش حساب اضغط «اعمل حساب جديد».": {
"en": "The email or password is wrong, or the account does not exist yet. If you have no account, tap Create account.",
"zh": "邮箱或密码错误，或账号尚不存在。没有账号请点“创建账号”。",
"fr": "L'e-mail ou le mot de passe est incorrect, ou le compte n'existe pas encore. Si vous n'avez pas de compte, appuyez sur Créer un compte.",
"es": "El correo o la contraseña no son correctos, o la cuenta aún no existe. Si no tienes cuenta, pulsa Crear cuenta.",
"de": "E-Mail oder Passwort ist falsch, oder das Konto gibt es noch nicht. Wenn du kein Konto hast, tippe auf Konto erstellen.",
"it": "L'email o la password non sono corretti, o l'account non esiste ancora. Se non hai un account, tocca Crea account.",
"pt": "O e-mail ou a senha estão errados, ou a conta ainda não existe. Se você não tem conta, toque em Criar conta.",
"ru": "Неверная почта или пароль, либо аккаунта ещё нет. Если аккаунта нет, нажмите «Создать аккаунт».",
"tr": "E-posta veya şifre yanlış ya da hesap henüz yok. Hesabın yoksa Hesap oluştur'a dokun.",
"hi": "ईमेल या पासवर्ड ग़लत है, या खाता अभी नहीं है। अगर खाता नहीं है तो खाता बनाएँ पर टैप करें।",
"ur": "ای میل یا پاس ورڈ غلط ہے، یا اکاؤنٹ ابھی نہیں ہے۔ اگر اکاؤنٹ نہیں ہے تو اکاؤنٹ بنائیں پر ٹیپ کریں۔",
"bn": "ইমেইল বা পাসওয়ার্ড ভুল, বা অ্যাকাউন্ট এখনো নেই। অ্যাকাউন্ট না থাকলে অ্যাকাউন্ট খুলুন চাপুন।",
"tl": "Mali ang email o password, o wala pa ang account. Kung wala kang account, i-tap ang Gumawa ng account.",
"id": "Email atau kata sandi salah, atau akunnya belum ada. Kalau belum punya akun, ketuk Buat akun.",
"ja": "メールアドレスかパスワードが違うか、アカウントがまだありません。アカウントがない場合は「アカウント作成」をタップしてください。",
"ko": "이메일이나 비밀번호가 틀렸거나 계정이 없습니다. 계정이 없으면 '계정 만들기'를 누르세요.",
},
"لازم تأكد بريدك الأول من الرسالة اللي وصلك، وبعدين سجّل دخول.": {
"en": "Confirm your email from the message you received, then sign in.",
"zh": "请先通过邮件确认邮箱，然后登录。",
"fr": "Confirmez votre e-mail depuis le message reçu, puis connectez-vous.",
"es": "Confirma tu correo desde el mensaje que recibiste y luego inicia sesión.",
"de": "Bestätige zuerst deine E-Mail über die Nachricht, die du bekommen hast, und melde dich dann an.",
"it": "Conferma prima la tua email dal messaggio che hai ricevuto, poi accedi.",
"pt": "Confirme seu e-mail pela mensagem que você recebeu e depois entre.",
"ru": "Сначала подтвердите почту по письму, которое пришло, и потом войдите.",
"tr": "Önce gelen mesajdan e-postanı onayla, sonra giriş yap.",
"hi": "पहले मिले संदेश से अपना ईमेल पक्का करें, फिर साइन इन करें।",
"ur": "پہلے موصول پیغام سے اپنی ای میل کی تصدیق کریں، پھر سائن اِن کریں۔",
"bn": "প্রথমে পাওয়া বার্তা থেকে আপনার ইমেইল নিশ্চিত করুন, তারপর সাইন ইন করুন।",
"tl": "Kumpirmahin muna ang email mo mula sa mensaheng natanggap, tapos mag-sign in.",
"id": "Konfirmasi dulu email Anda dari pesan yang masuk, lalu masuk.",
"ja": "受信したメッセージからメールを確認してから、サインインしてください。",
"ko": "받은 메시지에서 이메일을 확인한 후 로그인하세요.",
},
"البريد ده معمول بيه حساب بالفعل. سجّل دخول بدل ما تعمل حساب جديد.": {
"en": "This email already has an account. Sign in instead of creating a new one.",
"zh": "该邮箱已有账号，请直接登录。",
"fr": "Cet e-mail a déjà un compte. Connectez-vous au lieu de créer un nouveau compte.",
"es": "Este correo ya tiene una cuenta. Inicia sesión en vez de crear otra.",
"de": "Diese E-Mail hat schon ein Konto. Melde dich an, statt ein neues zu erstellen.",
"it": "Questa email ha già un account. Accedi invece di crearne uno nuovo.",
"pt": "Este e-mail já tem uma conta. Entre em vez de criar outra.",
"ru": "На эту почту уже есть аккаунт. Войдите, а не создавайте новый.",
"tr": "Bu e-postada zaten bir hesap var. Yeni hesap açmak yerine giriş yap.",
"hi": "इस ईमेल पर पहले से खाता है। नया बनाने के बजाय साइन इन करें।",
"ur": "اس ای میل پر پہلے سے اکاؤنٹ ہے۔ نیا بنانے کے بجائے سائن اِن کریں۔",
"bn": "এই ইমেইলে আগেই অ্যাকাউন্ট আছে। নতুন না খুলে সাইন ইন করুন।",
"tl": "May account na ang email na ito. Mag-sign in sa halip na gumawa ng bago.",
"id": "Email ini sudah punya akun. Masuk saja, tidak perlu membuat akun baru.",
"ja": "このメールにはすでにアカウントがあります。新規作成ではなくサインインしてください。",
"ko": "이 이메일은 이미 계정이 있습니다. 새로 만들지 말고 로그인하세요.",
},
"في مشكلة في الاتصال. جرّب تاني.": {
"en": "There is a connection problem. Try again.",
"zh": "网络连接有问题。请重试。",
"fr": "Problème de connexion. Réessayez.",
"es": "Hay un problema de conexión. Inténtalo otra vez.",
"de": "Es gibt ein Verbindungsproblem. Versuch es noch einmal.",
"it": "C'è un problema di connessione. Riprova.",
"pt": "Há um problema de conexão. Tente de novo.",
"ru": "Проблема с соединением. Попробуйте ещё раз.",
"tr": "Bağlantı sorunu var. Tekrar dene.",
"hi": "कनेक्शन में दिक्कत है। फिर कोशिश करें।",
"ur": "کنکشن میں مسئلہ ہے۔ دوبارہ کوشش کریں۔",
"bn": "সংযোগে সমস্যা হচ্ছে। আবার চেষ্টা করুন।",
"tl": "May problema sa koneksyon. Subukan ulit.",
"id": "Ada masalah koneksi. Coba lagi.",
"ja": "接続に問題があります。もう一度お試しください。",
"ko": "연결에 문제가 있습니다. 다시 시도하세요.",
},
"استنى دقيقة كده وبعدين اضغط تاني.": {
"en": "Wait a minute, then tap again.",
"zh": "请稍等一分钟后再试。",
"fr": "Attendez une minute, puis appuyez à nouveau.",
"es": "Espera un minuto y vuelve a pulsar.",
"de": "Warte eine Minute und tippe dann noch einmal.",
"it": "Aspetta un minuto, poi tocca di nuovo.",
"pt": "Espere um minuto e toque de novo.",
"ru": "Подождите минуту и нажмите снова.",
"tr": "Bir dakika bekle, sonra tekrar dokun.",
"hi": "एक मिनट रुकें, फिर दोबारा टैप करें।",
"ur": "ایک منٹ رُکیں، پھر دوبارہ ٹیپ کریں۔",
"bn": "এক মিনিট অপেক্ষা করে আবার চাপুন।",
"tl": "Maghintay ng isang minuto, tapos i-tap ulit.",
"id": "Tunggu satu menit, lalu ketuk lagi.",
"ja": "1分待ってからもう一度タップしてください。",
"ko": "1분 후에 다시 눌러 주세요.",
},
"بعتنالك رسايل كتير في وقت قصير. استنى شوية (ساعة تقريبًا) وجرّب تاني.": {
"en": "Too many messages sent recently. Wait about an hour and try again.",
"zh": "邮件发送过于频繁。请等待约一小时后再试。",
"fr": "Trop de messages envoyés récemment. Attendez environ une heure et réessayez.",
"es": "Se enviaron demasiados mensajes en poco tiempo. Espera alrededor de una hora e inténtalo otra vez.",
"de": "Zu viele Nachrichten in kurzer Zeit. Warte etwa eine Stunde und versuch es dann noch einmal.",
"it": "Hai inviato troppi messaggi in poco tempo. Aspetta circa un'ora e riprova.",
"pt": "Muitas mensagens enviadas em pouco tempo. Espere cerca de uma hora e tente de novo.",
"ru": "Слишком много писем за короткое время. Подождите около часа и попробуйте снова.",
"tr": "Kısa sürede çok fazla mesaj gönderildi. Yaklaşık bir saat bekleyip tekrar dene.",
"hi": "कम समय में बहुत सारे संदेश भेजे गए। लगभग एक घंटा रुककर फिर कोशिश करें।",
"ur": "تھوڑی دیر میں بہت سے پیغام بھیجے گئے۔ تقریباً ایک گھنٹہ رُک کر دوبارہ کوشش کریں۔",
"bn": "অল্প সময়ে অনেক বার্তা পাঠানো হয়েছে। প্রায় এক ঘণ্টা অপেক্ষা করে আবার চেষ্টা করুন।",
"tl": "Masyadong maraming mensaheng naipadala kamakailan. Maghintay ng mga isang oras at subukan ulit.",
"id": "Terlalu banyak pesan dikirim dalam waktu singkat. Tunggu sekitar satu jam dan coba lagi.",
"ja": "短時間に送信しすぎました。1時間ほど待ってからもう一度お試しください。",
"ko": "최근에 너무 많이 보냈습니다. 약 1시간 후에 다시 시도하세요.",
},
"كلمة السر ضعيفة. اكتب ٦ حروف على الأقل، ويستحسن حروف وأرقام.": {
"en": "Weak password. Use at least 6 characters, ideally letters and numbers.",
"zh": "密码太弱。至少 6 个字符，建议字母加数字。",
"fr": "Mot de passe faible. Utilisez au moins 6 caractères, de préférence lettres et chiffres.",
"es": "Contraseña débil. Usa al menos 6 caracteres, mejor con letras y números.",
"de": "Schwaches Passwort. Nimm mindestens 6 Zeichen, am besten Buchstaben und Zahlen.",
"it": "Password debole. Usa almeno 6 caratteri, meglio lettere e numeri.",
"pt": "Senha fraca. Use pelo menos 6 caracteres, de preferência letras e números.",
"ru": "Слабый пароль. Нужно не меньше 6 символов, лучше буквы и цифры.",
"tr": "Şifre zayıf. En az 6 karakter kullan, tercihen harf ve rakam.",
"hi": "कमज़ोर पासवर्ड। कम से कम 6 अक्षर रखें, बेहतर हो अक्षर और अंक दोनों।",
"ur": "کمزور پاس ورڈ۔ کم از کم 6 حروف رکھیں، بہتر ہے حروف اور ہندسے دونوں۔",
"bn": "দুর্বল পাসওয়ার্ড। অন্তত ৬টি অক্ষর দিন, ভালো হয় অক্ষর ও সংখ্যা মিলিয়ে।",
"tl": "Mahinang password. Gumamit ng hindi bababa sa 6 na karakter, mas mabuti may titik at numero.",
"id": "Kata sandi lemah. Pakai minimal 6 karakter, sebaiknya huruf dan angka.",
"ja": "パスワードが弱すぎます。6文字以上、できれば英数字を組み合わせてください。",
"ko": "비밀번호가 너무 약합니다. 6자 이상, 가능하면 문자와 숫자를 함께 사용하세요.",
},
"الكود مش صح أو انتهت صلاحيته. اضغط «ادخل بلينك على الإيميل» تاني وخد الكود الجديد.": {
"en": "The code is wrong or expired. Tap Get a sign-in link by email again for a new one.",
"zh": "验证码错误或已过期。请再次获取新的验证码。",
"fr": "Le code est faux ou expiré. Appuyez de nouveau sur Recevoir un lien par e-mail pour en obtenir un nouveau.",
"es": "El código es incorrecto o caducó. Pulsa otra vez Recibir un enlace por correo para obtener uno nuevo.",
"de": "Der Code ist falsch oder abgelaufen. Tippe noch einmal auf Anmeldelink per E-Mail, um einen neuen zu bekommen.",
"it": "Il codice è sbagliato o scaduto. Tocca di nuovo Ricevi un link via email per averne uno nuovo.",
"pt": "O código está errado ou expirou. Toque de novo em Receber um link por e-mail para pegar um novo.",
"ru": "Код неверный или устарел. Нажмите «Получить ссылку на почту» ещё раз, чтобы пришёл новый.",
"tr": "Kod yanlış ya da süresi doldu. Yeni kod için E-postayla giriş bağlantısı al'a tekrar dokun.",
"hi": "कोड ग़लत है या समाप्त हो गया। नया पाने के लिए ईमेल पर साइन-इन लिंक भेजें पर दोबारा टैप करें।",
"ur": "کوڈ غلط ہے یا ختم ہو گیا۔ نیا حاصل کرنے کے لیے ای میل پر سائن اِن لنک بھیجیں پر دوبارہ ٹیپ کریں۔",
"bn": "কোডটি ভুল বা সময় শেষ। নতুন কোড পেতে ইমেইলে সাইন-ইন লিংক পাঠান আবার চাপুন।",
"tl": "Mali o nag-expire ang code. I-tap ulit ang Kumuha ng sign-in link sa email para sa bago.",
"id": "Kodenya salah atau sudah kedaluwarsa. Ketuk lagi Kirim tautan masuk lewat email untuk kode baru.",
"ja": "コードが違うか期限切れです。「メールのリンクでサインイン」をタップして新しいコードを取得してください。",
"ko": "코드가 틀렸거나 만료되었습니다. '이메일 링크로 로그인'을 눌러 새 코드를 받으세요.",
},
"مفيش حساب بالبريد ده. اضغط «اعمل حساب جديد» الأول.": {
"en": "No account with this email. Tap Create account first.",
"zh": "该邮箱没有账号。请先创建账号。",
"fr": "Aucun compte avec cet e-mail. Appuyez d'abord sur Créer un compte.",
"es": "No hay cuenta con este correo. Pulsa primero Crear cuenta.",
"de": "Kein Konto mit dieser E-Mail. Tippe zuerst auf Konto erstellen.",
"it": "Nessun account con questa email. Tocca prima Crea account.",
"pt": "Nenhuma conta com este e-mail. Toque primeiro em Criar conta.",
"ru": "Нет аккаунта с этой почтой. Сначала нажмите «Создать аккаунт».",
"tr": "Bu e-postayla hesap yok. Önce Hesap oluştur'a dokun.",
"hi": "इस ईमेल से कोई खाता नहीं। पहले खाता बनाएँ पर टैप करें।",
"ur": "اس ای میل سے کوئی اکاؤنٹ نہیں۔ پہلے اکاؤنٹ بنائیں پر ٹیپ کریں۔",
"bn": "এই ইমেইলে কোনো অ্যাকাউন্ট নেই। আগে অ্যাকাউন্ট খুলুন চাপুন।",
"tl": "Walang account sa email na ito. I-tap muna ang Gumawa ng account.",
"id": "Tidak ada akun dengan email ini. Ketuk dulu Buat akun.",
"ja": "このメールのアカウントはありません。先に「アカウント作成」をタップしてください。",
"ko": "이 이메일의 계정이 없습니다. 먼저 '계정 만들기'를 누르세요.",
},
"معرفناش نسجّل دخولك.": {
"en": "Could not sign you in.",
"zh": "无法登录。",
"fr": "Impossible de vous connecter.",
"es": "No se pudo iniciar sesión.",
"de": "Anmeldung hat nicht geklappt.",
"it": "Non è stato possibile accedere.",
"pt": "Não foi possível entrar.",
"ru": "Не удалось войти.",
"tr": "Giriş yapılamadı.",
"hi": "साइन इन नहीं हो सका।",
"ur": "سائن اِن نہیں ہو سکا۔",
"bn": "সাইন ইন করা যায়নি।",
"tl": "Hindi ka na-sign in.",
"id": "Tidak bisa masuk.",
"ja": "サインインできませんでした。",
"ko": "로그인하지 못했습니다.",
},
"مسجّل دخول": {
"en": "Signed in",
"zh": "已登录",
"fr": "Connecté",
"es": "Sesión iniciada",
"de": "Angemeldet",
"it": "Accesso effettuato",
"pt": "Conectado",
"ru": "Вы вошли",
"tr": "Giriş yapıldı",
"hi": "साइन इन है",
"ur": "سائن اِن ہے",
"bn": "সাইন ইন করা আছে",
"tl": "Naka-sign in",
"id": "Sudah masuk",
"ja": "サインイン済み",
"ko": "로그인됨",
},
"تسجيل خروج": {
"en": "Sign out",
"zh": "退出登录",
"fr": "Se déconnecter",
"es": "Cerrar sesión",
"de": "Abmelden",
"it": "Esci",
"pt": "Sair",
"ru": "Выйти",
"tr": "Çıkış yap",
"hi": "साइन आउट",
"ur": "سائن آؤٹ",
"bn": "সাইন আউট",
"tl": "Mag-sign out",
"id": "Keluar",
"ja": "サインアウト",
"ko": "로그아웃",
},
"التصفح مفتوح للكل. سجّل دخول عشان تنشر.": {
"en": "Browsing is open to everyone. Sign in to post.",
"zh": "浏览无需登录，发布请先登录。",
"fr": "La consultation est ouverte à tous. Connectez-vous pour publier.",
"es": "Explorar está abierto a todos. Inicia sesión para publicar.",
"de": "Stöbern ist für alle offen. Melde dich an, um etwas einzustellen.",
"it": "Sfogliare è aperto a tutti. Accedi per pubblicare.",
"pt": "Navegar é aberto a todos. Entre para publicar.",
"ru": "Просмотр открыт всем. Войдите, чтобы подать объявление.",
"tr": "Gözatmak herkese açık. İlan vermek için giriş yap.",
"hi": "देखना सबके लिए खुला है। पोस्ट करने के लिए साइन इन करें।",
"ur": "دیکھنا سب کے لیے کھلا ہے۔ شائع کرنے کے لیے سائن اِن کریں۔",
"bn": "দেখা সবার জন্য খোলা। পোস্ট করতে সাইন ইন করুন।",
"tl": "Bukas sa lahat ang pag-browse. Mag-sign in para makapag-post.",
"id": "Menjelajah terbuka untuk semua. Masuk untuk memasang iklan.",
"ja": "閲覧は誰でもできます。出品するにはサインインしてください。",
"ko": "둘러보기는 누구나 가능합니다. 광고를 올리려면 로그인하세요.",
},
"تسجيل الدخول": {
"en": "Sign in",
"zh": "登录",
"fr": "Se connecter",
"es": "Iniciar sesión",
"de": "Anmelden",
"it": "Accedi",
"pt": "Entrar",
"ru": "Войти",
"tr": "Giriş yap",
"hi": "साइन इन",
"ur": "سائن اِن",
"bn": "সাইন ইন",
"tl": "Mag-sign in",
"id": "Masuk",
"ja": "サインイン",
"ko": "로그인",
},
"انت مسجّل دخول": {
"en": "You are signed in",
"zh": "你已登录",
"fr": "Vous êtes connecté",
"es": "Has iniciado sesión",
"de": "Du bist angemeldet",
"it": "Hai effettuato l'accesso",
"pt": "Você está conectado",
"ru": "Вы вошли в аккаунт",
"tr": "Giriş yaptın",
"hi": "आप साइन इन हैं",
"ur": "آپ سائن اِن ہیں",
"bn": "আপনি সাইন ইন করা আছেন",
"tl": "Naka-sign in ka",
"id": "Anda sudah masuk",
"ja": "サインインしています",
"ko": "로그인되어 있습니다",
},
"مسجّل دخول بـ ": {
"en": "Signed in as ",
"zh": "已登录：",
"fr": "Connecté avec ",
"es": "Sesión iniciada como ",
"de": "Angemeldet als ",
"it": "Accesso come ",
"pt": "Conectado como ",
"ru": "Вы вошли как ",
"tr": "Şununla giriş yapıldı: ",
"hi": "इससे साइन इन: ",
"ur": "اس سے سائن اِن: ",
"bn": "যে অ্যাকাউন্টে সাইন ইন: ",
"tl": "Naka-sign in bilang ",
"id": "Masuk sebagai ",
"ja": "次のアカウントでサインイン中: ",
"ko": "로그인 계정: ",
},
"حسابك": {
"en": "your account",
"zh": "你的账号",
"fr": "votre compte",
"es": "tu cuenta",
"de": "dein Konto",
"it": "il tuo account",
"pt": "sua conta",
"ru": "ваш аккаунт",
"tr": "hesabın",
"hi": "आपका खाता",
"ur": "آپ کا اکاؤنٹ",
"bn": "আপনার অ্যাকাউন্ট",
"tl": "ang account mo",
"id": "akun Anda",
"ja": "あなたのアカウント",
"ko": "내 계정",
},
". إعلاناتك في تاب إعلاناتي، وانت الوحيد اللي تقدر تحذفها.": {
"en": ". Your listings are under My listings, and only you can delete them.",
"zh": "。你的商品在“我的商品”里，只有你能删除。",
"fr": ". Vos annonces sont dans l'onglet Mes annonces, et vous seul pouvez les supprimer.",
"es": ". Tus anuncios están en Mis anuncios, y solo tú puedes borrarlos.",
"de": ". Deine Inserate stehen unter Meine Inserate, und nur du kannst sie löschen.",
"it": ". I tuoi annunci sono in I miei annunci, e solo tu puoi eliminarli.",
"pt": ". Seus anúncios estão em Meus anúncios, e só você pode apagá-los.",
"ru": ". Ваши объявления во вкладке «Мои объявления», и удалить их можете только вы.",
"tr": ". İlanların İlanlarım sekmesinde ve onları sadece sen silebilirsin.",
"hi": "। आपकी लिस्टिंग मेरी लिस्टिंग में हैं, और सिर्फ़ आप ही उन्हें हटा सकते हैं।",
"ur": "۔ آپ کے اشتہارات میرے اشتہارات میں ہیں، اور صرف آپ ہی انہیں حذف کر سکتے ہیں۔",
"bn": "। আপনার বিজ্ঞাপন আমার বিজ্ঞাপনে আছে, এবং কেবল আপনিই সেগুলো মুছতে পারেন।",
"tl": ". Nasa Aking mga listing ang mga listing mo, at ikaw lang ang makakabura nito.",
"id": ". Iklan Anda ada di Iklan saya, dan hanya Anda yang bisa menghapusnya.",
"ja": "。広告は「マイ広告」にあり、削除できるのはあなただけです。",
"ko": ". 광고는 '내 광고'에 있으며 삭제는 본인만 할 수 있습니다.",
},
"إعلاناتي": {
"en": "My listings",
"zh": "我的商品",
"fr": "Mes annonces",
"es": "Mis anuncios",
"de": "Meine Inserate",
"it": "I miei annunci",
"pt": "Meus anúncios",
"ru": "Мои объявления",
"tr": "İlanlarım",
"hi": "मेरी लिस्टिंग",
"ur": "میرے اشتہارات",
"bn": "আমার বিজ্ঞাপন",
"tl": "Aking mga listing",
"id": "Iklan saya",
"ja": "マイ広告",
"ko": "내 광고",
},
"إنشاء حساب": {
"en": "Create account",
"zh": "创建账号",
"fr": "Créer un compte",
"es": "Crear cuenta",
"de": "Konto erstellen",
"it": "Crea account",
"pt": "Criar conta",
"ru": "Создать аккаунт",
"tr": "Hesap oluştur",
"hi": "खाता बनाएँ",
"ur": "اکاؤنٹ بنائیں",
"bn": "অ্যাকাউন্ট খুলুন",
"tl": "Gumawa ng account",
"id": "Buat akun",
"ja": "アカウント作成",
"ko": "계정 만들기",
},
"الحساب محتاجينه بس عشان تنشر إعلان أو تحذفه. التصفح والتواصل مع البايع شغالين من غير حساب.": {
"en": "You only need an account to post or delete a listing. Browsing and contacting sellers work without one.",
"zh": "只有发布或删除商品才需要账号。浏览和联系卖家无需账号。",
"fr": "Un compte sert seulement à publier ou supprimer une annonce. La consultation et le contact avec les vendeurs fonctionnent sans compte.",
"es": "Solo necesitas una cuenta para publicar o borrar un anuncio. Explorar y contactar con vendedores funciona sin cuenta.",
"de": "Ein Konto brauchst du nur, um ein Inserat aufzugeben oder zu löschen. Stöbern und Kontakt mit Verkäufern geht ohne Konto.",
"it": "L'account serve solo per pubblicare o eliminare un annuncio. Sfogliare e contattare i venditori funziona senza account.",
"pt": "A conta só é necessária para publicar ou apagar um anúncio. Navegar e falar com vendedores funciona sem conta.",
"ru": "Аккаунт нужен только чтобы подать или удалить объявление. Просмотр и связь с продавцом работают без аккаунта.",
"tr": "Hesap sadece ilan vermek veya silmek için gerekli. Gözatmak ve satıcıyla iletişim hesapsız da çalışır.",
"hi": "खाता सिर्फ़ लिस्टिंग पोस्ट या हटाने के लिए चाहिए। देखना और विक्रेता से संपर्क बिना खाते के भी चलता है।",
"ur": "اکاؤنٹ صرف اشتہار شائع کرنے یا حذف کرنے کے لیے چاہیے۔ دیکھنا اور بیچنے والے سے رابطہ بغیر اکاؤنٹ بھی چلتا ہے۔",
"bn": "অ্যাকাউন্ট দরকার কেবল বিজ্ঞাপন পোস্ট বা মুছতে। দেখা ও বিক্রেতার সঙ্গে যোগাযোগ অ্যাকাউন্ট ছাড়াই চলে।",
"tl": "Kailangan lang ng account para makapag-post o makabura ng listing. Gumagana ang pag-browse at pakikipag-ugnayan sa nagbebenta kahit walang account.",
"id": "Akun hanya perlu untuk memasang atau menghapus iklan. Menjelajah dan menghubungi penjual berjalan tanpa akun.",
"ja": "アカウントが必要なのは出品や削除のときだけです。閲覧と売り手への連絡はアカウントなしでできます。",
"ko": "계정은 광고를 올리거나 삭제할 때만 필요합니다. 둘러보기와 판매자 연락은 계정 없이 가능합니다.",
},
"بريدك الإلكتروني": {
"en": "Your email",
"zh": "你的邮箱",
"fr": "Votre e-mail",
"es": "Tu correo electrónico",
"de": "Deine E-Mail",
"it": "La tua email",
"pt": "Seu e-mail",
"ru": "Ваша почта",
"tr": "E-postan",
"hi": "आपका ईमेल",
"ur": "آپ کی ای میل",
"bn": "আপনার ইমেইল",
"tl": "Ang email mo",
"id": "Email Anda",
"ja": "メールアドレス",
"ko": "이메일",
},
"كلمة السر، ٦ حروف على الأقل": {
"en": "Password, at least 6 characters",
"zh": "密码，至少 6 个字符",
"fr": "Mot de passe, au moins 6 caractères",
"es": "Contraseña, al menos 6 caracteres",
"de": "Passwort, mindestens 6 Zeichen",
"it": "Password, almeno 6 caratteri",
"pt": "Senha, pelo menos 6 caracteres",
"ru": "Пароль, не меньше 6 символов",
"tr": "Şifre, en az 6 karakter",
"hi": "पासवर्ड, कम से कम 6 अक्षर",
"ur": "پاس ورڈ، کم از کم 6 حروف",
"bn": "পাসওয়ার্ড, অন্তত ৬টি অক্ষর",
"tl": "Password, hindi bababa sa 6 na karakter",
"id": "Kata sandi, minimal 6 karakter",
"ja": "パスワード（6文字以上）",
"ko": "비밀번호(6자 이상)",
},
"عندي حساب بالفعل": {
"en": "I already have an account",
"zh": "我已有账号",
"fr": "J'ai déjà un compte",
"es": "Ya tengo cuenta",
"de": "Ich habe schon ein Konto",
"it": "Ho già un account",
"pt": "Já tenho conta",
"ru": "У меня уже есть аккаунт",
"tr": "Zaten hesabım var",
"hi": "मेरा खाता पहले से है",
"ur": "میرا اکاؤنٹ پہلے سے ہے",
"bn": "আমার আগেই অ্যাকাউন্ট আছে",
"tl": "May account na ako",
"id": "Saya sudah punya akun",
"ja": "すでにアカウントを持っています",
"ko": "이미 계정이 있습니다",
},
"اعمل حساب جديد": {
"en": "Create an account",
"zh": "创建新账号",
"fr": "Créer un compte",
"es": "Crear una cuenta",
"de": "Konto erstellen",
"it": "Crea un account",
"pt": "Criar uma conta",
"ru": "Создать аккаунт",
"tr": "Hesap oluştur",
"hi": "खाता बनाएँ",
"ur": "اکاؤنٹ بنائیں",
"bn": "অ্যাকাউন্ট খুলুন",
"tl": "Gumawa ng account",
"id": "Buat akun",
"ja": "アカウントを作成",
"ko": "계정 만들기",
},
"اكتب بريدك الإلكتروني الأول.": {
"en": "Enter your email first.",
"zh": "请先输入邮箱。",
"fr": "Saisissez d'abord votre e-mail.",
"es": "Escribe primero tu correo electrónico.",
"de": "Gib zuerst deine E-Mail ein.",
"it": "Inserisci prima la tua email.",
"pt": "Digite seu e-mail primeiro.",
"ru": "Сначала введите почту.",
"tr": "Önce e-postanı yaz.",
"hi": "पहले अपना ईमेल लिखें।",
"ur": "پہلے اپنی ای میل لکھیں۔",
"bn": "আগে আপনার ইমেইল লিখুন।",
"tl": "Ilagay muna ang email mo.",
"id": "Tulis email Anda dulu.",
"ja": "先にメールアドレスを入力してください。",
"ko": "먼저 이메일을 입력하세요.",
},
"كلمة السر لازم ٦ حروف على الأقل.": {
"en": "The password must be at least 6 characters.",
"zh": "密码至少 6 个字符。",
"fr": "Le mot de passe doit contenir au moins 6 caractères.",
"es": "La contraseña debe tener al menos 6 caracteres.",
"de": "Das Passwort muss mindestens 6 Zeichen haben.",
"it": "La password deve avere almeno 6 caratteri.",
"pt": "A senha precisa ter pelo menos 6 caracteres.",
"ru": "Пароль должен быть не короче 6 символов.",
"tr": "Şifre en az 6 karakter olmalı.",
"hi": "पासवर्ड कम से कम 6 अक्षर का होना चाहिए।",
"ur": "پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے۔",
"bn": "পাসওয়ার্ড অন্তত ৬টি অক্ষরের হতে হবে।",
"tl": "Dapat hindi bababa sa 6 na karakter ang password.",
"id": "Kata sandi harus minimal 6 karakter.",
"ja": "パスワードは6文字以上にしてください。",
"ko": "비밀번호는 6자 이상이어야 합니다.",
},
"بنعمل الحساب…": {
"en": "Creating the account…",
"zh": "正在创建账号…",
"fr": "Création du compte…",
"es": "Creando la cuenta…",
"de": "Konto wird erstellt…",
"it": "Creazione dell'account…",
"pt": "Criando a conta…",
"ru": "Создаём аккаунт…",
"tr": "Hesap oluşturuluyor…",
"hi": "खाता बन रहा है…",
"ur": "اکاؤنٹ بن رہا ہے…",
"bn": "অ্যাকাউন্ট তৈরি হচ্ছে…",
"tl": "Ginagawa ang account…",
"id": "Membuat akun…",
"ja": "アカウントを作成中…",
"ko": "계정을 만드는 중…",
},
"بنسجّل الدخول…": {
"en": "Signing in…",
"zh": "正在登录…",
"fr": "Connexion…",
"es": "Iniciando sesión…",
"de": "Anmeldung läuft…",
"it": "Accesso in corso…",
"pt": "Entrando…",
"ru": "Входим…",
"tr": "Giriş yapılıyor…",
"hi": "साइन इन हो रहा है…",
"ur": "سائن اِن ہو رہا ہے…",
"bn": "সাইন ইন হচ্ছে…",
"tl": "Nag-sign in…",
"id": "Sedang masuk…",
"ja": "サインイン中…",
"ko": "로그인 중…",
},
"لو الرسالة فيها كود ٦ أرقام، اكتبه هنا وهتدخل على طول من غير ما تسيب الصفحة:": {
"en": "If the message has a 6-digit code, enter it here to sign in without leaving the page:",
"zh": "如果邮件里有 6 位验证码，在此输入即可直接登录：",
"fr": "Si le message contient un code à 6 chiffres, saisissez-le ici pour vous connecter sans quitter la page :",
"es": "Si el mensaje trae un código de 6 dígitos, escríbelo aquí y entrarás sin salir de la página:",
"de": "Wenn die Nachricht einen 6-stelligen Code enthält, gib ihn hier ein und du bist angemeldet, ohne die Seite zu verlassen:",
"it": "Se il messaggio contiene un codice di 6 cifre, scrivilo qui e entrerai subito senza lasciare la pagina:",
"pt": "Se a mensagem tiver um código de 6 dígitos, digite aqui e você entra sem sair da página:",
"ru": "Если в письме есть код из 6 цифр, введите его здесь, и вы войдёте, не покидая страницу:",
"tr": "Mesajda 6 haneli kod varsa buraya yaz, sayfadan çıkmadan giriş yaparsın:",
"hi": "अगर संदेश में 6 अंकों का कोड है, उसे यहाँ लिखें और आप पेज छोड़े बिना साइन इन हो जाएँगे:",
"ur": "اگر پیغام میں 6 ہندسوں کا کوڈ ہے تو اسے یہاں لکھیں اور آپ صفحہ چھوڑے بغیر سائن اِن ہو جائیں گے:",
"bn": "বার্তায় ৬ সংখ্যার কোড থাকলে এখানে লিখুন, পেজ না ছেড়েই সাইন ইন হয়ে যাবেন:",
"tl": "Kung may 6-digit na code ang mensahe, ilagay ito dito at makakapasok ka nang hindi lumalabas sa page:",
"id": "Kalau pesannya berisi kode 6 angka, tulis di sini dan Anda langsung masuk tanpa meninggalkan halaman:",
"ja": "メッセージに6桁のコードがある場合は、ここに入力するとページを離れずにサインインできます:",
"ko": "메시지에 6자리 코드가 있으면 여기에 입력해 페이지를 떠나지 않고 로그인하세요:",
},
"الكود: ٦ أرقام": {
"en": "Code: 6 digits",
"zh": "验证码：6 位",
"fr": "Code : 6 chiffres",
"es": "Código: 6 dígitos",
"de": "Code: 6 Ziffern",
"it": "Codice: 6 cifre",
"pt": "Código: 6 dígitos",
"ru": "Код: 6 цифр",
"tr": "Kod: 6 hane",
"hi": "कोड: 6 अंक",
"ur": "کوڈ: 6 ہندسے",
"bn": "কোড: ৬ সংখ্যা",
"tl": "Code: 6 digit",
"id": "Kode: 6 angka",
"ja": "コード: 6桁",
"ko": "코드: 6자리",
},
"ادخل بالكود": {
"en": "Sign in with the code",
"zh": "用验证码登录",
"fr": "Se connecter avec le code",
"es": "Entrar con el código",
"de": "Mit dem Code anmelden",
"it": "Accedi con il codice",
"pt": "Entrar com o código",
"ru": "Войти по коду",
"tr": "Kodla giriş yap",
"hi": "कोड से साइन इन करें",
"ur": "کوڈ سے سائن اِن کریں",
"bn": "কোড দিয়ে সাইন ইন করুন",
"tl": "Pumasok gamit ang code",
"id": "Masuk dengan kode",
"ja": "コードでサインイン",
"ko": "코드로 로그인",
},
"ادخل بلينك على الإيميل": {
"en": "Sign in with an email link",
"zh": "通过邮件链接登录",
"fr": "Recevoir un lien par e-mail",
"es": "Recibir un enlace por correo",
"de": "Anmeldelink per E-Mail",
"it": "Ricevi un link via email",
"pt": "Receber um link por e-mail",
"ru": "Получить ссылку на почту",
"tr": "E-postayla giriş bağlantısı al",
"hi": "ईमेल पर साइन-इन लिंक भेजें",
"ur": "ای میل پر سائن اِن لنک بھیجیں",
"bn": "ইমেইলে সাইন-ইন লিংক পাঠান",
"tl": "Kumuha ng sign-in link sa email",
"id": "Kirim tautan masuk lewat email",
"ja": "メールのリンクでサインイン",
"ko": "이메일 링크로 로그인",
},
"اكتب بريدك الإلكتروني فوق الأول، وبعدين اضغط «ادخل بلينك على الإيميل».": {
"en": "Enter your email above first, then tap Sign in with an email link.",
"zh": "请先在上方输入邮箱，然后点“通过邮件链接登录”。",
"fr": "Saisissez d'abord votre e-mail ci-dessus, puis appuyez sur Recevoir un lien par e-mail.",
"es": "Escribe primero tu correo arriba y luego pulsa Recibir un enlace por correo.",
"de": "Gib oben zuerst deine E-Mail ein und tippe dann auf Anmeldelink per E-Mail.",
"it": "Inserisci prima la tua email qui sopra, poi tocca Ricevi un link via email.",
"pt": "Digite seu e-mail acima primeiro, depois toque em Receber um link por e-mail.",
"ru": "Сначала введите почту выше, потом нажмите «Получить ссылку на почту».",
"tr": "Önce yukarıya e-postanı yaz, sonra E-postayla giriş bağlantısı al'a dokun.",
"hi": "पहले ऊपर अपना ईमेल लिखें, फिर ईमेल पर साइन-इन लिंक भेजें पर टैप करें।",
"ur": "پہلے اوپر اپنی ای میل لکھیں، پھر ای میل پر سائن اِن لنک بھیجیں پر ٹیپ کریں۔",
"bn": "আগে উপরে আপনার ইমেইল লিখুন, তারপর ইমেইলে সাইন-ইন লিংক পাঠান চাপুন।",
"tl": "Ilagay muna ang email mo sa itaas, tapos i-tap ang Kumuha ng sign-in link sa email.",
"id": "Tulis email Anda di atas dulu, lalu ketuk Kirim tautan masuk lewat email.",
"ja": "先に上の欄にメールアドレスを入力してから、「メールのリンクでサインイン」をタップしてください。",
"ko": "먼저 위에 이메일을 입력한 뒤 '이메일 링크로 로그인'을 누르세요.",
},
"بنبعت اللينك…": {
"en": "Sending the link…",
"zh": "正在发送链接…",
"fr": "Envoi du lien…",
"es": "Enviando el enlace…",
"de": "Link wird gesendet…",
"it": "Invio del link…",
"pt": "Enviando o link…",
"ru": "Отправляем ссылку…",
"tr": "Bağlantı gönderiliyor…",
"hi": "लिंक भेजा जा रहा है…",
"ur": "لنک بھیجا جا رہا ہے…",
"bn": "লিংক পাঠানো হচ্ছে…",
"tl": "Ipinapadala ang link…",
"id": "Mengirim tautan…",
"ja": "リンクを送信中…",
"ko": "링크를 보내는 중…",
},
"بعتنالك لينك دخول على ": {
"en": "We sent a sign-in link to ",
"zh": "我们已发送登录链接至 ",
"fr": "Nous avons envoyé un lien de connexion à ",
"es": "Te enviamos un enlace de acceso a ",
"de": "Wir haben einen Anmeldelink geschickt an ",
"it": "Ti abbiamo inviato un link di accesso a ",
"pt": "Enviamos um link de acesso para ",
"ru": "Мы отправили ссылку для входа на ",
"tr": "Giriş bağlantısı şuraya gönderildi: ",
"hi": "हमने साइन-इन लिंक भेजा है: ",
"ur": "ہم نے سائن اِن لنک بھیجا ہے: ",
"bn": "আমরা সাইন-ইন লিংক পাঠিয়েছি: ",
"tl": "Nagpadala kami ng sign-in link sa ",
"id": "Kami mengirim tautan masuk ke ",
"ja": "サインイン用のリンクを送信しました: ",
"ko": "로그인 링크를 보냈습니다: ",
},
". افتح البريد (وكمان مجلد السبام): اضغط اللينك، أو اكتب الكود اللي في الرسالة تحت.": {
"en": ". Open your email (and the spam folder): tap the link, or enter the code from the message below.",
"zh": "。请查收邮件（也看看垃圾箱）：点击链接，或在下方输入邮件里的验证码。",
"fr": ". Ouvrez votre e-mail (et le dossier spam) : appuyez sur le lien, ou saisissez le code du message ci-dessous.",
"es": ". Abre tu correo (y la carpeta de spam): pulsa el enlace, o escribe abajo el código del mensaje.",
"de": ". Öffne deine E-Mail (auch den Spamordner): tippe auf den Link oder gib unten den Code aus der Nachricht ein.",
"it": ". Apri la tua email (anche lo spam): tocca il link, o scrivi qui sotto il codice del messaggio.",
"pt": ". Abra seu e-mail (e a pasta de spam): toque no link, ou digite abaixo o código da mensagem.",
"ru": ". Откройте почту (и папку спама): нажмите ссылку или введите код из письма ниже.",
"tr": ". E-postanı aç (spam klasörüne de bak): bağlantıya dokun ya da aşağıya mesajdaki kodu yaz.",
"hi": "। अपना ईमेल खोलें (स्पैम फ़ोल्डर भी): लिंक पर टैप करें, या नीचे संदेश का कोड लिखें।",
"ur": "۔ اپنی ای میل کھولیں (اسپام فولڈر بھی): لنک پر ٹیپ کریں، یا نیچے پیغام کا کوڈ لکھیں۔",
"bn": "। আপনার ইমেইল খুলুন (স্প্যাম ফোল্ডারও): লিংকে চাপুন, বা নিচে বার্তার কোড লিখুন।",
"tl": ". Buksan ang email mo (pati spam folder): i-tap ang link, o ilagay sa ibaba ang code mula sa mensahe.",
"id": ". Buka email Anda (dan folder spam): ketuk tautannya, atau tulis kode dari pesan di bawah.",
"ja": "。メール（迷惑メールフォルダも）を開いて、リンクをタップするか、メッセージのコードを下に入力してください。",
"ko": ". 이메일(스팸함 포함)을 열어 링크를 누르거나, 아래에 메시지의 코드를 입력하세요.",
},
"اضغط «ادخل بلينك على الإيميل» الأول عشان نبعتلك الكود.": {
"en": "Tap Sign in with an email link first so we can send you a code.",
"zh": "请先点“通过邮件链接登录”以获取验证码。",
"fr": "Appuyez d'abord sur Recevoir un lien par e-mail pour que nous puissions vous envoyer un code.",
"es": "Pulsa primero Recibir un enlace por correo para que podamos enviarte un código.",
"de": "Tippe zuerst auf Anmeldelink per E-Mail, damit wir dir einen Code schicken können.",
"it": "Tocca prima Ricevi un link via email così possiamo mandarti un codice.",
"pt": "Toque primeiro em Receber um link por e-mail para podermos enviar um código.",
"ru": "Сначала нажмите «Получить ссылку на почту», чтобы мы отправили вам код.",
"tr": "Sana kod gönderebilmemiz için önce E-postayla giriş bağlantısı al'a dokun.",
"hi": "पहले ईमेल पर साइन-इन लिंक भेजें पर टैप करें ताकि हम आपको कोड भेज सकें।",
"ur": "پہلے ای میل پر سائن اِن لنک بھیجیں پر ٹیپ کریں تاکہ ہم آپ کو کوڈ بھیج سکیں۔",
"bn": "আগে ইমেইলে সাইন-ইন লিংক পাঠান চাপুন, যাতে আমরা আপনাকে কোড পাঠাতে পারি।",
"tl": "I-tap muna ang Kumuha ng sign-in link sa email para makapagpadala kami ng code.",
"id": "Ketuk dulu Kirim tautan masuk lewat email supaya kami bisa mengirim kode.",
"ja": "先に「メールのリンクでサインイン」をタップすると、コードを送信できます。",
"ko": "먼저 '이메일 링크로 로그인'을 눌러야 코드를 보낼 수 있습니다.",
},
"اكتب الكود اللي في الرسالة (٦ أرقام).": {
"en": "Enter the code from the message (6 digits).",
"zh": "请输入邮件里的 6 位验证码。",
"fr": "Saisissez le code du message (6 chiffres).",
"es": "Escribe el código del mensaje (6 dígitos).",
"de": "Gib den Code aus der Nachricht ein (6 Ziffern).",
"it": "Scrivi il codice del messaggio (6 cifre).",
"pt": "Digite o código da mensagem (6 dígitos).",
"ru": "Введите код из письма (6 цифр).",
"tr": "Mesajdaki kodu yaz (6 hane).",
"hi": "संदेश का कोड लिखें (6 अंक)।",
"ur": "پیغام کا کوڈ لکھیں (6 ہندسے)۔",
"bn": "বার্তার কোড লিখুন (৬ সংখ্যা)।",
"tl": "Ilagay ang code mula sa mensahe (6 digit).",
"id": "Tulis kode dari pesan (6 angka).",
"ja": "メッセージのコード（6桁）を入力してください。",
"ko": "메시지의 코드(6자리)를 입력하세요.",
},
"بنتحقق من الكود…": {
"en": "Checking the code…",
"zh": "正在验证…",
"fr": "Vérification du code…",
"es": "Comprobando el código…",
"de": "Code wird geprüft…",
"it": "Verifica del codice…",
"pt": "Verificando o código…",
"ru": "Проверяем код…",
"tr": "Kod kontrol ediliyor…",
"hi": "कोड जाँचा जा रहा है…",
"ur": "کوڈ جانچا جا رہا ہے…",
"bn": "কোড যাচাই হচ্ছে…",
"tl": "Sinusuri ang code…",
"id": "Memeriksa kode…",
"ja": "コードを確認中…",
"ko": "코드를 확인하는 중…",
},
"الكود مش صح أو انتهت صلاحيته.": {
"en": "The code is wrong or expired.",
"zh": "验证码错误或已过期。",
"fr": "Le code est faux ou expiré.",
"es": "El código es incorrecto o caducó.",
"de": "Der Code ist falsch oder abgelaufen.",
"it": "Il codice è sbagliato o scaduto.",
"pt": "O código está errado ou expirou.",
"ru": "Код неверный или устарел.",
"tr": "Kod yanlış ya da süresi doldu.",
"hi": "कोड ग़लत है या समाप्त हो गया।",
"ur": "کوڈ غلط ہے یا ختم ہو گیا۔",
"bn": "কোডটি ভুল বা সময় শেষ।",
"tl": "Mali o nag-expire ang code.",
"id": "Kodenya salah atau sudah kedaluwarsa.",
"ja": "コードが違うか期限切れです。",
"ko": "코드가 틀렸거나 만료되었습니다.",
},
"نسيت كلمة السر؟": {
"en": "Forgot password?",
"zh": "忘记密码？",
"fr": "Mot de passe oublié ?",
"es": "¿Olvidaste la contraseña?",
"de": "Passwort vergessen?",
"it": "Password dimenticata?",
"pt": "Esqueceu a senha?",
"ru": "Забыли пароль?",
"tr": "Şifreni mi unuttun?",
"hi": "पासवर्ड भूल गए?",
"ur": "پاس ورڈ بھول گئے؟",
"bn": "পাসওয়ার্ড ভুলে গেছেন?",
"tl": "Nakalimutan ang password?",
"id": "Lupa kata sandi?",
"ja": "パスワードをお忘れですか？",
"ko": "비밀번호를 잊으셨나요?",
},
"اكتب بريدك الإلكتروني فوق الأول، وبعدين اضغط «نسيت كلمة السر؟».": {
"en": "Enter your email above first, then tap Forgot password?.",
"zh": "请先在上方输入邮箱，然后点“忘记密码？”。",
"fr": "Saisissez d'abord votre e-mail ci-dessus, puis appuyez sur Mot de passe oublié ?.",
"es": "Escribe primero tu correo arriba y luego pulsa ¿Olvidaste la contraseña?.",
"de": "Gib oben zuerst deine E-Mail ein und tippe dann auf Passwort vergessen?.",
"it": "Inserisci prima la tua email qui sopra, poi tocca Password dimenticata?.",
"pt": "Digite seu e-mail acima primeiro, depois toque em Esqueceu a senha?.",
"ru": "Сначала введите почту выше, потом нажмите «Забыли пароль?».",
"tr": "Önce yukarıya e-postanı yaz, sonra Şifreni mi unuttun?'a dokun.",
"hi": "पहले ऊपर अपना ईमेल लिखें, फिर पासवर्ड भूल गए? पर टैप करें।",
"ur": "پہلے اوپر اپنی ای میل لکھیں، پھر پاس ورڈ بھول گئے؟ پر ٹیپ کریں۔",
"bn": "আগে উপরে আপনার ইমেইল লিখুন, তারপর পাসওয়ার্ড ভুলে গেছেন? চাপুন।",
"tl": "Ilagay muna ang email mo sa itaas, tapos i-tap ang Nakalimutan ang password?.",
"id": "Tulis email Anda di atas dulu, lalu ketuk Lupa kata sandi?.",
"ja": "先に上の欄にメールアドレスを入力してから、「パスワードをお忘れですか？」をタップしてください。",
"ko": "먼저 위에 이메일을 입력한 뒤 '비밀번호를 잊으셨나요?'를 누르세요.",
},
"بنبعت لينك تغيير كلمة السر…": {
"en": "Sending the password reset link…",
"zh": "正在发送重置密码链接…",
"fr": "Envoi du lien de réinitialisation…",
"es": "Enviando el enlace para cambiar la contraseña…",
"de": "Link zum Zurücksetzen wird gesendet…",
"it": "Invio del link per cambiare la password…",
"pt": "Enviando o link para mudar a senha…",
"ru": "Отправляем ссылку для смены пароля…",
"tr": "Şifre değiştirme bağlantısı gönderiliyor…",
"hi": "पासवर्ड बदलने का लिंक भेजा जा रहा है…",
"ur": "پاس ورڈ بدلنے کا لنک بھیجا جا رہا ہے…",
"bn": "পাসওয়ার্ড বদলের লিংক পাঠানো হচ্ছে…",
"tl": "Ipinapadala ang link para palitan ang password…",
"id": "Mengirim tautan ganti kata sandi…",
"ja": "パスワード再設定リンクを送信中…",
"ko": "비밀번호 재설정 링크를 보내는 중…",
},
"بعتنالك لينك على ": {
"en": "We sent a link to ",
"zh": "我们已发送链接至 ",
"fr": "Nous avons envoyé un lien à ",
"es": "Enviamos un enlace a ",
"de": "Wir haben einen Link geschickt an ",
"it": "Ti abbiamo inviato un link a ",
"pt": "Enviamos um link para ",
"ru": "Мы отправили ссылку на ",
"tr": "Şuraya bir bağlantı gönderdik: ",
"hi": "हमने लिंक भेजा है: ",
"ur": "ہم نے لنک بھیجا ہے: ",
"bn": "আমরা একটি লিংক পাঠিয়েছি: ",
"tl": "Nagpadala kami ng link sa ",
"id": "Kami mengirim tautan ke ",
"ja": "リンクを送信しました: ",
"ko": "링크를 보냈습니다: ",
},
" تغيّر منه كلمة السر. بص في البريد (وكمان مجلد السبام) واضغط اللينك.": {
"en": " to change your password. Check your email (and spam) and tap the link.",
"zh": " 用于修改密码。请查收邮件（含垃圾箱）并点击链接。",
"fr": " pour changer votre mot de passe. Regardez votre e-mail (et le spam) et appuyez sur le lien.",
"es": " para cambiar tu contraseña. Mira tu correo (y el spam) y pulsa el enlace.",
"de": ", um dein Passwort zu ändern. Schau in deine E-Mail (auch Spam) und tippe auf den Link.",
"it": " per cambiare la password. Guarda la tua email (anche lo spam) e tocca il link.",
"pt": " para mudar sua senha. Olhe seu e-mail (e o spam) e toque no link.",
"ru": " чтобы сменить пароль. Посмотрите почту (и спам) и нажмите ссылку.",
"tr": " şifreni değiştirmen için. E-postana (ve spam'e) bakıp bağlantıya dokun.",
"hi": " पर अपना पासवर्ड बदलने के लिए। अपना ईमेल (और स्पैम) देखें और लिंक पर टैप करें।",
"ur": " پر اپنا پاس ورڈ بدلنے کے لیے۔ اپنی ای میل (اور اسپام) دیکھیں اور لنک پر ٹیپ کریں۔",
"bn": " ঠিকানায়, পাসওয়ার্ড বদলানোর জন্য। আপনার ইমেইল (ও স্প্যাম) দেখে লিংকে চাপুন।",
"tl": " para palitan ang password mo. Tingnan ang email mo (at spam) at i-tap ang link.",
"id": " untuk mengganti kata sandi Anda. Lihat email Anda (dan spam) lalu ketuk tautannya.",
"ja": "（パスワード変更用）。メール（迷惑メールも）を確認してリンクをタップしてください。",
"ko": "(비밀번호 변경용). 이메일(스팸함 포함)을 확인하고 링크를 누르세요.",
},
"افتح بريدك واكّد الحساب": {
"en": "Open your email and confirm the account",
"zh": "打开邮件确认账号",
"fr": "Ouvrez votre e-mail et confirmez le compte",
"es": "Abre tu correo y confirma la cuenta",
"de": "Öffne deine E-Mail und bestätige das Konto",
"it": "Apri la tua email e conferma l'account",
"pt": "Abra seu e-mail e confirme a conta",
"ru": "Откройте почту и подтвердите аккаунт",
"tr": "E-postanı aç ve hesabı onayla",
"hi": "अपना ईमेल खोलें और खाता पक्का करें",
"ur": "اپنی ای میل کھولیں اور اکاؤنٹ کی تصدیق کریں",
"bn": "আপনার ইমেইল খুলে অ্যাকাউন্ট নিশ্চিত করুন",
"tl": "Buksan ang email mo at kumpirmahin ang account",
"id": "Buka email Anda dan konfirmasi akun",
"ja": "メールを開いてアカウントを確認してください",
"ko": "이메일을 열어 계정을 확인하세요",
},
"حسابك اتعمل. بعتنالك رسالة تأكيد على ": {
"en": "Your account was created. We sent a confirmation message to ",
"zh": "账号已创建，我们已发送确认邮件至 ",
"fr": "Votre compte a été créé. Nous avons envoyé un message de confirmation à ",
"es": "Tu cuenta se creó. Enviamos un mensaje de confirmación a ",
"de": "Dein Konto wurde erstellt. Wir haben eine Bestätigung geschickt an ",
"it": "Il tuo account è stato creato. Ti abbiamo inviato un messaggio di conferma a ",
"pt": "Sua conta foi criada. Enviamos uma mensagem de confirmação para ",
"ru": "Аккаунт создан. Мы отправили письмо с подтверждением на ",
"tr": "Hesabın oluşturuldu. Onay mesajı şuraya gönderildi: ",
"hi": "आपका खाता बन गया। हमने पुष्टि संदेश भेजा है: ",
"ur": "آپ کا اکاؤنٹ بن گیا۔ ہم نے تصدیقی پیغام بھیجا ہے: ",
"bn": "আপনার অ্যাকাউন্ট তৈরি হয়েছে। আমরা নিশ্চিতকরণ বার্তা পাঠিয়েছি: ",
"tl": "Nagawa na ang account mo. Nagpadala kami ng kumpirmasyon sa ",
"id": "Akun Anda sudah dibuat. Kami mengirim pesan konfirmasi ke ",
"ja": "アカウントを作成しました。確認メッセージを送信しました: ",
"ko": "계정이 만들어졌습니다. 확인 메시지를 보냈습니다: ",
},
"— اضغط اللينك اللي جواها وانت هتلاقي نفسك مسجّل دخول على طول. لو مش لاقيها، بص في مجلد السبام.": {
"en": "— tap the link inside and you will be signed in right away. If you cannot find it, check the spam folder.",
"zh": "— 点击其中的链接即可直接登录。找不到请查看垃圾箱。",
"fr": ". Appuyez sur le lien qu'il contient et vous serez connecté tout de suite. Si vous ne le trouvez pas, regardez dans le dossier spam.",
"es": ". Pulsa el enlace que lleva dentro y entrarás directamente. Si no lo encuentras, mira en la carpeta de spam.",
"de": ". Tippe auf den Link darin und du bist sofort angemeldet. Wenn du sie nicht findest, schau im Spamordner.",
"it": ". Tocca il link che contiene e sarai subito collegato. Se non lo trovi, guarda nella cartella spam.",
"pt": ". Toque no link dentro dela e você já entra. Se não encontrar, olhe na pasta de spam.",
"ru": ". Нажмите ссылку в нём, и вы сразу войдёте. Если не нашли, посмотрите в папке спама.",
"tr": ". İçindeki bağlantıya dokun, hemen giriş yapmış olursun. Bulamazsan spam klasörüne bak.",
"hi": "। उसमें दिए लिंक पर टैप करें और आप तुरंत साइन इन हो जाएँगे। अगर न मिले तो स्पैम फ़ोल्डर देखें।",
"ur": "۔ اس میں دیے لنک پر ٹیپ کریں اور آپ فوراً سائن اِن ہو جائیں گے۔ اگر نہ ملے تو اسپام فولڈر دیکھیں۔",
"bn": "। ভেতরের লিংকে চাপুন, সঙ্গে সঙ্গে সাইন ইন হয়ে যাবেন। না পেলে স্প্যাম ফোল্ডার দেখুন।",
"tl": ". I-tap ang link sa loob at agad kang makakapasok. Kung hindi mo makita, tingnan ang spam folder.",
"id": ". Ketuk tautan di dalamnya dan Anda langsung masuk. Kalau tidak ketemu, lihat folder spam.",
"ja": "。中のリンクをタップするとすぐにサインインされます。見つからない場合は迷惑メールフォルダを確認してください。",
"ko": ". 안의 링크를 누르면 바로 로그인됩니다. 찾을 수 없으면 스팸함을 확인하세요.",
},
"ابعت الرسالة تاني": {
"en": "Resend the message",
"zh": "重新发送",
"fr": "Renvoyer le message",
"es": "Enviar el mensaje otra vez",
"de": "Nachricht noch einmal senden",
"it": "Invia di nuovo il messaggio",
"pt": "Enviar a mensagem de novo",
"ru": "Отправить письмо ещё раз",
"tr": "Mesajı tekrar gönder",
"hi": "संदेश फिर भेजें",
"ur": "پیغام دوبارہ بھیجیں",
"bn": "বার্তা আবার পাঠান",
"tl": "Ipadala ulit ang mensahe",
"id": "Kirim ulang pesannya",
"ja": "メッセージを再送",
"ko": "메시지 다시 보내기",
},
"بعتناها تاني على ": {
"en": "Sent again to ",
"zh": "已再次发送至 ",
"fr": "Renvoyé à ",
"es": "Enviado otra vez a ",
"de": "Noch einmal gesendet an ",
"it": "Inviato di nuovo a ",
"pt": "Enviado de novo para ",
"ru": "Отправлено ещё раз на ",
"tr": "Tekrar gönderildi: ",
"hi": "फिर भेजा गया: ",
"ur": "دوبارہ بھیجا گیا: ",
"bn": "আবার পাঠানো হয়েছে: ",
"tl": "Naipadala ulit sa ",
"id": "Dikirim ulang ke ",
"ja": "再送しました: ",
"ko": "다시 보냈습니다: ",
},
"أنا أكّدت، سجّل دخول": {
"en": "I confirmed, sign in",
"zh": "我已确认，去登录",
"fr": "J'ai confirmé, me connecter",
"es": "Ya confirmé, entrar",
"de": "Ich habe bestätigt, anmelden",
"it": "Ho confermato, accedi",
"pt": "Já confirmei, entrar",
"ru": "Я подтвердил, войти",
"tr": "Onayladım, giriş yap",
"hi": "मैंने पक्का कर लिया, साइन इन करें",
"ur": "میں نے تصدیق کر لی، سائن اِن کریں",
"bn": "আমি নিশ্চিত করেছি, সাইন ইন করুন",
"tl": "Nakumpirma ko na, mag-sign in",
"id": "Saya sudah konfirmasi, masuk",
"ja": "確認しました、サインインする",
"ko": "확인했습니다, 로그인",
},
"كلمة سر جديدة": {
"en": "New password",
"zh": "新密码",
"fr": "Nouveau mot de passe",
"es": "Nueva contraseña",
"de": "Neues Passwort",
"it": "Nuova password",
"pt": "Nova senha",
"ru": "Новый пароль",
"tr": "Yeni şifre",
"hi": "नया पासवर्ड",
"ur": "نیا پاس ورڈ",
"bn": "নতুন পাসওয়ার্ড",
"tl": "Bagong password",
"id": "Kata sandi baru",
"ja": "新しいパスワード",
"ko": "새 비밀번호",
},
"اكتب كلمة السر الجديدة مرتين، وبعد كده تقدر تسجّل دخول بيها على طول.": {
"en": "Enter the new password twice, then you can sign in with it right away.",
"zh": "请输入两次新密码，之后即可直接登录。",
"fr": "Saisissez le nouveau mot de passe deux fois, puis vous pourrez vous connecter avec tout de suite.",
"es": "Escribe la nueva contraseña dos veces y después podrás entrar con ella directamente.",
"de": "Gib das neue Passwort zweimal ein, danach kannst du dich direkt damit anmelden.",
"it": "Scrivi la nuova password due volte, poi potrai accedere subito con quella.",
"pt": "Digite a nova senha duas vezes e depois você já pode entrar com ela.",
"ru": "Введите новый пароль дважды, и потом сможете сразу войти с ним.",
"tr": "Yeni şifreyi iki kez yaz, sonra hemen onunla giriş yapabilirsin.",
"hi": "नया पासवर्ड दो बार लिखें, फिर आप उससे तुरंत साइन इन कर सकते हैं।",
"ur": "نیا پاس ورڈ دو بار لکھیں، پھر آپ اس سے فوراً سائن اِن کر سکتے ہیں۔",
"bn": "নতুন পাসওয়ার্ড দুইবার লিখুন, তারপর সেটি দিয়ে সঙ্গে সঙ্গে সাইন ইন করতে পারবেন।",
"tl": "Ilagay ang bagong password nang dalawang beses, tapos makakapasok ka agad gamit ito.",
"id": "Tulis kata sandi baru dua kali, lalu Anda bisa langsung masuk dengannya.",
"ja": "新しいパスワードを2回入力すると、すぐにそのパスワードでサインインできます。",
"ko": "새 비밀번호를 두 번 입력하면 바로 그 비밀번호로 로그인할 수 있습니다.",
},
"كلمة السر الجديدة، ٦ حروف على الأقل": {
"en": "New password, at least 6 characters",
"zh": "新密码，至少 6 个字符",
"fr": "Nouveau mot de passe, au moins 6 caractères",
"es": "Nueva contraseña, al menos 6 caracteres",
"de": "Neues Passwort, mindestens 6 Zeichen",
"it": "Nuova password, almeno 6 caratteri",
"pt": "Nova senha, pelo menos 6 caracteres",
"ru": "Новый пароль, не меньше 6 символов",
"tr": "Yeni şifre, en az 6 karakter",
"hi": "नया पासवर्ड, कम से कम 6 अक्षर",
"ur": "نیا پاس ورڈ، کم از کم 6 حروف",
"bn": "নতুন পাসওয়ার্ড, অন্তত ৬টি অক্ষর",
"tl": "Bagong password, hindi bababa sa 6 na karakter",
"id": "Kata sandi baru, minimal 6 karakter",
"ja": "新しいパスワード（6文字以上）",
"ko": "새 비밀번호(6자 이상)",
},
"اكتبها تاني": {
"en": "Type it again",
"zh": "再输入一次",
"fr": "Saisissez-le encore",
"es": "Escríbela otra vez",
"de": "Noch einmal eingeben",
"it": "Scrivila di nuovo",
"pt": "Digite de novo",
"ru": "Введите ещё раз",
"tr": "Tekrar yaz",
"hi": "फिर से लिखें",
"ur": "دوبارہ لکھیں",
"bn": "আবার লিখুন",
"tl": "Ilagay ulit",
"id": "Tulis lagi",
"ja": "もう一度入力",
"ko": "다시 입력",
},
"احفظ كلمة السر": {
"en": "Save the password",
"zh": "保存密码",
"fr": "Enregistrer le mot de passe",
"es": "Guardar la contraseña",
"de": "Passwort speichern",
"it": "Salva la password",
"pt": "Salvar a senha",
"ru": "Сохранить пароль",
"tr": "Şifreyi kaydet",
"hi": "पासवर्ड सहेजें",
"ur": "پاس ورڈ محفوظ کریں",
"bn": "পাসওয়ার্ড সংরক্ষণ করুন",
"tl": "I-save ang password",
"id": "Simpan kata sandi",
"ja": "パスワードを保存",
"ko": "비밀번호 저장",
},
"الكلمتين مش زي بعض. اكتبهم تاني.": {
"en": "The two do not match. Type them again.",
"zh": "两次输入不一致。请重新输入。",
"fr": "Les deux ne correspondent pas. Saisissez-les à nouveau.",
"es": "Las dos no coinciden. Escríbelas otra vez.",
"de": "Die beiden sind nicht gleich. Gib sie noch einmal ein.",
"it": "Le due non coincidono. Scrivile di nuovo.",
"pt": "As duas não são iguais. Digite de novo.",
"ru": "Пароли не совпадают. Введите их снова.",
"tr": "İkisi aynı değil. Tekrar yaz.",
"hi": "दोनों एक जैसे नहीं हैं। फिर से लिखें।",
"ur": "دونوں ایک جیسے نہیں۔ دوبارہ لکھیں۔",
"bn": "দুটো মিলছে না। আবার লিখুন।",
"tl": "Hindi magkatugma ang dalawa. Ilagay ulit.",
"id": "Keduanya tidak sama. Tulis lagi.",
"ja": "一致しません。もう一度入力してください。",
"ko": "일치하지 않습니다. 다시 입력하세요.",
},
"بنحفظ…": {
"en": "Saving…",
"zh": "保存中…",
"fr": "Enregistrement…",
"es": "Guardando…",
"de": "Wird gespeichert…",
"it": "Salvataggio…",
"pt": "Salvando…",
"ru": "Сохраняем…",
"tr": "Kaydediliyor…",
"hi": "सहेजा जा रहा है…",
"ur": "محفوظ ہو رہا ہے…",
"bn": "সংরক্ষণ হচ্ছে…",
"tl": "Sine-save…",
"id": "Menyimpan…",
"ja": "保存中…",
"ko": "저장 중…",
},
"Global Market — سوق للبيع والشراء": {
"en": "Global Market — buy and sell",
"zh": "Global Market — 买卖市场",
"fr": "Global Market — vendre et acheter",
"es": "Global Market — comprar y vender",
"de": "Global Market — kaufen und verkaufen",
"it": "Global Market — compra e vendi",
"pt": "Global Market — compre e venda",
"ru": "Global Market — покупайте и продавайте",
"tr": "Global Market — al ve sat",
"hi": "Global Market — खरीदें और बेचें",
"ur": "Global Market — خریدیں اور بیچیں",
"bn": "Global Market — কিনুন ও বিক্রি করুন",
"tl": "Global Market — bumili at magbenta",
"id": "Global Market — jual beli",
"ja": "Global Market — 売買マーケット",
"ko": "Global Market — 사고파는 장터",
},
"بيع وشراء في العالم كله: انشر إعلانك مجانًا، المشتري يلاقي اللي بيدوّر عليه، والاتنين يتكلموا مع بعض مباشرة.": {
"en": "Buy and sell worldwide: post your listing free, find what you are looking for, and talk to each other directly.",
"zh": "全球买卖：免费发布商品，买家找到所需，双方直接沟通。",
"fr": "Achetez et vendez : publiez votre annonce gratuitement, trouvez ce que vous cherchez et parlez-vous directement.",
"es": "Compra y vende: publica tu anuncio gratis, encuentra lo que buscas y hablad directamente.",
"de": "Kaufen und verkaufen: Inserat kostenlos aufgeben, finden was du suchst und direkt miteinander reden.",
"it": "Compra e vendi: pubblica il tuo annuncio gratis, trova quello che cerchi e parlatevi direttamente.",
"pt": "Compre e venda: publique seu anúncio de graça, encontre o que procura e falem direto um com o outro.",
"ru": "Покупайте и продавайте: разместите объявление бесплатно, найдите то, что ищете, и общайтесь напрямую.",
"tr": "Al ve sat: ilanını ücretsiz ver, aradığını bul ve doğrudan konuşun.",
"hi": "खरीदें और बेचें: अपनी लिस्टिंग मुफ़्त पोस्ट करें, जो चाहिए वह खोजें और सीधे एक-दूसरे से बात करें।",
"ur": "خریدیں اور بیچیں: اپنا اشتہار مفت شائع کریں، جو ڈھونڈ رہے ہیں وہ پائیں اور سیدھے ایک دوسرے سے بات کریں۔",
"bn": "কিনুন ও বিক্রি করুন: আপনার বিজ্ঞাপন ফ্রি পোস্ট করুন, যা খুঁজছেন তা পান এবং সরাসরি কথা বলুন।",
"tl": "Bumili at magbenta: i-post nang libre ang listing mo, hanapin ang kailangan mo at mag-usap nang direkta.",
"id": "Jual beli: pasang iklan Anda gratis, temukan yang Anda cari, dan bicara langsung satu sama lain.",
"ja": "世界で売買: 無料で出品、探しているものが見つかり、直接やり取りできます。",
"ko": "전 세계에서 사고파세요: 무료로 광고를 올리고, 찾는 물건을 찾고, 직접 대화하세요.",
},
"النشر مجاني للكل، ومفيش أي عمولة ومفيش أي رسوم على حد دلوقتي. ومفيش دفع أونلاين على الموقع: البايع والمشتري بيتفقوا ويتقاضوا مباشرة.": {
"en": "Posting is free for everyone, with no commission and no fees right now. There is no online payment on the site: buyer and seller agree and pay each other directly.",
"zh": "所有人免费发布，目前不收佣金和任何费用。网站不处理在线支付：买卖双方直接商定并付款。",
"fr": "Publier est gratuit pour tous, sans commission ni frais pour l'instant. Il n'y a aucun paiement en ligne sur le site : acheteur et vendeur s'accordent et se paient directement.",
"es": "Publicar es gratis para todos, sin comisión ni tasas por ahora. No hay pago en línea en el sitio: comprador y vendedor acuerdan y se pagan directamente.",
"de": "Einstellen ist für alle kostenlos, ohne Provision und ohne Gebühren im Moment. Auf der Seite gibt es keine Online-Zahlung: Käufer und Verkäufer einigen sich und zahlen direkt.",
"it": "Pubblicare è gratis per tutti, senza commissioni e senza costi per ora. Sul sito non c'è pagamento online: compratore e venditore si accordano e si pagano direttamente.",
"pt": "Publicar é grátis para todos, sem comissão e sem taxas por enquanto. Não há pagamento online no site: comprador e vendedor combinam e pagam direto um ao outro.",
"ru": "Размещение бесплатно для всех, без комиссии и без платы сейчас. На сайте нет онлайн-оплаты: покупатель и продавец договариваются и платят друг другу напрямую.",
"tr": "İlan vermek herkes için ücretsiz, şu an komisyon ve ücret yok. Sitede online ödeme yok: alıcı ve satıcı anlaşır ve birbirine doğrudan öder.",
"hi": "पोस्ट करना सबके लिए मुफ़्त है, अभी कोई कमीशन और कोई फ़ीस नहीं। साइट पर ऑनलाइन भुगतान नहीं है: खरीदार और विक्रेता तय करते हैं और सीधे एक-दूसरे को पैसे देते हैं।",
"ur": "شائع کرنا سب کے لیے مفت ہے، ابھی کوئی کمیشن اور کوئی فیس نہیں۔ سائٹ پر آن لائن ادائیگی نہیں: خریدار اور بیچنے والا طے کرتے ہیں اور سیدھے ایک دوسرے کو ادائیگی کرتے ہیں۔",
"bn": "পোস্ট করা সবার জন্য ফ্রি, এখন কোনো কমিশন ও কোনো ফি নেই। সাইটে অনলাইন পেমেন্ট নেই: ক্রেতা ও বিক্রেতা ঠিক করে সরাসরি একে অন্যকে দেয়।",
"tl": "Libre ang pag-post para sa lahat, walang komisyon at walang bayad sa ngayon. Walang online na bayad sa site: nagkakasundo at direktang nagbabayaran ang bumibili at nagbebenta.",
"id": "Memasang iklan gratis untuk semua, tanpa komisi dan tanpa biaya untuk sekarang. Tidak ada pembayaran online di situs: pembeli dan penjual sepakat dan membayar langsung satu sama lain.",
"ja": "今は誰でも無料で出品でき、手数料も費用もありません。サイト上でのオンライン決済はなく、買い手と売り手が直接合意して支払います。",
"ko": "지금은 누구나 무료로 광고를 올릴 수 있고 수수료도 비용도 없습니다. 사이트에서 온라인 결제는 없으며 구매자와 판매자가 직접 합의해 결제합니다.",
},
"مفيش أي دفع على الموقع ده.": {
"en": "No payment on this site.",
"zh": "本站不处理任何付款。",
"fr": "Aucun paiement sur ce site.",
"es": "Ningún pago en este sitio.",
"de": "Keine Zahlung auf dieser Seite.",
"it": "Nessun pagamento su questo sito.",
"pt": "Nenhum pagamento neste site.",
"ru": "На этом сайте нет оплаты.",
"tr": "Bu sitede ödeme yok.",
"hi": "इस साइट पर कोई भुगतान नहीं।",
"ur": "اس سائٹ پر کوئی ادائیگی نہیں۔",
"bn": "এই সাইটে কোনো পেমেন্ট নেই।",
"tl": "Walang bayad sa site na ito.",
"id": "Tidak ada pembayaran di situs ini.",
"ja": "このサイトでは支払いは行いません。",
"ko": "이 사이트에서는 결제하지 않습니다.",
},
"اتفق مع البايع مباشرة، عاين الحاجة قبل ما تدفع أي حاجة، واتقابلوا في مكان عام. التبليغ عن إعلان مش بيرجّع فلوس.": {
"en": "Agree with the seller directly, inspect the item before paying anything, and meet in a public place. Reporting a listing does not get money back.",
"zh": "请直接与卖家商定，付款前先验货，在公共场所见面。举报商品不会退款。",
"fr": "Accordez-vous directement avec le vendeur, inspectez l'article avant de payer quoi que ce soit et rencontrez-vous dans un lieu public. Signaler une annonce ne rembourse pas.",
"es": "Acuerda directamente con el vendedor, revisa el artículo antes de pagar nada y queda en un lugar público. Denunciar un anuncio no devuelve el dinero.",
"de": "Einige dich direkt mit dem Verkäufer, sieh dir die Sache an, bevor du etwas zahlst, und trefft euch an einem öffentlichen Ort. Eine Meldung bringt kein Geld zurück.",
"it": "Accordati direttamente con il venditore, guarda l'oggetto prima di pagare qualsiasi cosa e incontratevi in un luogo pubblico. Segnalare un annuncio non restituisce i soldi.",
"pt": "Combine direto com o vendedor, veja o item antes de pagar qualquer coisa e encontrem-se num lugar público. Denunciar um anúncio não devolve dinheiro.",
"ru": "Договаривайтесь с продавцом напрямую, осмотрите вещь до того, как что-то платить, и встречайтесь в публичном месте. Жалоба на объявление не возвращает деньги.",
"tr": "Satıcıyla doğrudan anlaş, bir şey ödemeden önce ürünü gör ve halka açık bir yerde buluşun. İlanı bildirmek parayı geri getirmez.",
"hi": "विक्रेता से सीधे तय करें, कुछ भी देने से पहले सामान देखें, और किसी सार्वजनिक जगह पर मिलें। लिस्टिंग की रिपोर्ट करने से पैसे वापस नहीं आते।",
"ur": "بیچنے والے سے سیدھے طے کریں، کچھ بھی دینے سے پہلے سامان دیکھیں، اور کسی عوامی جگہ پر ملیں۔ اشتہار کی اطلاع دینے سے پیسے واپس نہیں آتے۔",
"bn": "বিক্রেতার সঙ্গে সরাসরি ঠিক করুন, কিছু দেওয়ার আগে জিনিসটি দেখুন, এবং প্রকাশ্য জায়গায় দেখা করুন। বিজ্ঞাপনের রিপোর্ট করলে টাকা ফেরত আসে না।",
"tl": "Makipag-usap nang direkta sa nagbebenta, tingnan ang item bago magbayad ng kahit ano, at magkita sa pampublikong lugar. Hindi nagbabalik ng pera ang pag-report ng listing.",
"id": "Sepakati langsung dengan penjual, periksa barangnya sebelum membayar apa pun, dan bertemulah di tempat umum. Melaporkan iklan tidak mengembalikan uang.",
"ja": "売り手と直接合意し、支払う前に商品を確認し、人目のある場所で会ってください。広告を報告してもお金は戻りません。",
"ko": "판매자와 직접 합의하고, 결제 전에 물건을 확인하고, 사람이 많은 곳에서 만나세요. 광고를 신고해도 돈이 돌아오지는 않습니다.",
},
"انشر اللي بتبيعه مجانًا، مع صورة وسعر ورقم تليفونك.": {
"en": "Post what you are selling for free, with a photo, price and phone number.",
"zh": "免费发布你要卖的东西，附上照片、价格和电话。",
"fr": "Publiez gratuitement ce que vous vendez, avec une photo, un prix et votre numéro de téléphone.",
"es": "Publica gratis lo que vendes, con foto, precio y tu número de teléfono.",
"de": "Stell kostenlos ein, was du verkaufst, mit Foto, Preis und deiner Telefonnummer.",
"it": "Pubblica gratis quello che vendi, con foto, prezzo e il tuo numero di telefono.",
"pt": "Publique de graça o que você vende, com foto, preço e seu telefone.",
"ru": "Разместите бесплатно то, что продаёте, с фото, ценой и номером телефона.",
"tr": "Sattığını ücretsiz yayınla: fotoğraf, fiyat ve telefon numaranla.",
"hi": "जो बेच रहे हैं उसे मुफ़्त पोस्ट करें, फ़ोटो, कीमत और अपने फ़ोन नंबर के साथ।",
"ur": "جو بیچ رہے ہیں اسے مفت شائع کریں، تصویر، قیمت اور اپنے فون نمبر کے ساتھ۔",
"bn": "আপনি যা বিক্রি করছেন তা ফ্রি পোস্ট করুন, ছবি, দাম ও আপনার ফোন নম্বরসহ।",
"tl": "I-post nang libre ang ibinebenta mo, may larawan, presyo at numero ng telepono.",
"id": "Pasang gratis apa yang Anda jual, dengan foto, harga, dan nomor telepon Anda.",
"ja": "売りたいものを無料で出品。写真・価格・電話番号を添えて。",
"ko": "팔고 싶은 물건을 무료로 올리세요. 사진, 가격, 전화번호를 함께.",
},
"المشتري يدوّر، وبعدين يتصل أو يراسلك على واتساب.": {
"en": "The buyer searches, then calls or messages you on WhatsApp.",
"zh": "买家搜索后通过电话或 WhatsApp 联系你。",
"fr": "L'acheteur cherche, puis vous appelle ou vous écrit sur WhatsApp.",
"es": "El comprador busca y luego te llama o te escribe por WhatsApp.",
"de": "Der Käufer sucht und ruft dich dann an oder schreibt dir auf WhatsApp.",
"it": "Il compratore cerca, poi ti chiama o ti scrive su WhatsApp.",
"pt": "O comprador procura e depois liga ou fala com você no WhatsApp.",
"ru": "Покупатель ищет, а потом звонит вам или пишет в WhatsApp.",
"tr": "Alıcı arar, sonra seni arar veya WhatsApp'tan yazar.",
"hi": "खरीदार खोजता है, फिर आपको कॉल करता है या WhatsApp पर संदेश भेजता है।",
"ur": "خریدار ڈھونڈتا ہے، پھر آپ کو کال کرتا ہے یا WhatsApp پر پیغام بھیجتا ہے۔",
"bn": "ক্রেতা খোঁজে, তারপর আপনাকে কল করে বা WhatsApp-এ বার্তা দেয়।",
"tl": "Maghahanap ang bumibili, tapos tatawagan ka o i-message sa WhatsApp.",
"id": "Pembeli mencari, lalu menelepon atau mengirim pesan WhatsApp kepada Anda.",
"ja": "買い手が検索し、電話かWhatsAppで連絡します。",
"ko": "구매자가 검색하고 전화나 WhatsApp으로 연락합니다.",
},
"تتفقوا وتتقاضوا مباشرة. مفيش أي فلوس بتتحرك على الموقع، ومفيش عمولة على حد.": {
"en": "You agree and pay each other directly. No money moves through the site, and no commission from anyone.",
"zh": "双方直接商定并付款。网站不涉及资金流转，也不向任何人收取佣金。",
"fr": "Vous vous accordez et vous vous payez directement. Aucun argent ne passe par le site et aucune commission n'est prélevée.",
"es": "Acordáis y os pagáis directamente. No se mueve dinero por el sitio y no hay comisión para nadie.",
"de": "Ihr einigt euch und zahlt direkt. Über die Seite fließt kein Geld und es gibt keine Provision.",
"it": "Vi accordate e vi pagate direttamente. Sul sito non passa denaro e non c'è commissione per nessuno.",
"pt": "Vocês combinam e pagam direto. Nenhum dinheiro passa pelo site e não há comissão para ninguém.",
"ru": "Вы договариваетесь и платите друг другу напрямую. Через сайт деньги не идут, комиссии ни для кого нет.",
"tr": "Anlaşırsınız ve birbirinize doğrudan ödersiniz. Siteden para geçmez ve kimseden komisyon alınmaz.",
"hi": "आप तय करते हैं और सीधे एक-दूसरे को पैसे देते हैं। साइट से कोई पैसा नहीं जाता और किसी से कमीशन नहीं।",
"ur": "آپ طے کرتے ہیں اور سیدھے ایک دوسرے کو ادائیگی کرتے ہیں۔ سائٹ سے کوئی پیسہ نہیں جاتا اور کسی سے کمیشن نہیں۔",
"bn": "আপনারা ঠিক করেন এবং সরাসরি একে অন্যকে দেন। সাইট দিয়ে কোনো টাকা যায় না এবং কারও কাছ থেকে কমিশন নেই।",
"tl": "Magkakasundo kayo at direktang magbabayaran. Walang perang dumadaan sa site at walang komisyon mula sa kahit kanino.",
"id": "Anda sepakat dan membayar langsung satu sama lain. Tidak ada uang lewat situs dan tidak ada komisi dari siapa pun.",
"ja": "直接合意して支払います。サイトを通してお金は動かず、手数料も誰からもかかりません。",
"ko": "직접 합의해 결제합니다. 사이트를 통해 돈이 오가지 않고 수수료도 없습니다.",
},
"لاحقًا، لما السوق يكبر، ممكن نضيف عمولة صغيرة، وهنعلنها بوضوح قبل ما تبدأ. النهارده مفيش أي رسوم على حد.": {
"en": "Later, as the market grows, we may add a small commission and will announce it clearly before it starts. Today there are no fees for anyone.",
"zh": "将来市场扩大后可能加收少量佣金，开始前会明确通知。目前不向任何人收费。",
"fr": "Plus tard, quand le marché grandira, nous pourrons ajouter une petite commission et nous l'annoncerons clairement avant qu'elle commence. Aujourd'hui, il n'y a aucun frais pour personne.",
"es": "Más adelante, cuando el mercado crezca, podremos añadir una comisión pequeña y la anunciaremos claramente antes de que empiece. Hoy no hay tasas para nadie.",
"de": "Später, wenn der Markt wächst, können wir eine kleine Provision hinzufügen und kündigen sie klar an, bevor sie beginnt. Heute gibt es für niemanden Gebühren.",
"it": "Più avanti, quando il mercato crescerà, potremo aggiungere una piccola commissione e la annunceremo chiaramente prima che inizi. Oggi non ci sono costi per nessuno.",
"pt": "Mais tarde, quando o mercado crescer, podemos adicionar uma comissão pequena e vamos avisar claramente antes de começar. Hoje não há taxas para ninguém.",
"ru": "Позже, когда рынок вырастет, мы можем добавить небольшую комиссию и объявим о ней заранее и понятно. Сегодня платы нет ни для кого.",
"tr": "İleride pazar büyüdüğünde küçük bir komisyon ekleyebiliriz ve başlamadan önce açıkça duyururuz. Bugün kimseden ücret alınmıyor.",
"hi": "आगे, जब बाज़ार बढ़ेगा, हम छोटा कमीशन जोड़ सकते हैं और शुरू होने से पहले साफ़ बता देंगे। आज किसी से कोई फ़ीस नहीं।",
"ur": "آگے، جب بازار بڑھے گا، ہم چھوٹا کمیشن شامل کر سکتے ہیں اور شروع ہونے سے پہلے صاف بتا دیں گے۔ آج کسی سے کوئی فیس نہیں۔",
"bn": "পরে, বাজার বড় হলে আমরা ছোট কমিশন যোগ করতে পারি এবং শুরু হওয়ার আগে স্পষ্টভাবে জানাব। আজ কারও জন্য কোনো ফি নেই।",
"tl": "Mamaya, kapag lumaki ang merkado, maaaring magdagdag kami ng maliit na komisyon at ipapaalam nang malinaw bago ito magsimula. Ngayon, walang bayad para sa kahit kanino.",
"id": "Nanti, ketika pasar tumbuh, kami mungkin menambahkan komisi kecil dan akan mengumumkannya dengan jelas sebelum mulai. Hari ini tidak ada biaya untuk siapa pun.",
"ja": "今後市場が成長したら、少額の手数料を追加する可能性があり、開始前に明確にお知らせします。現在は誰にも費用はかかりません。",
"ko": "나중에 시장이 커지면 소액의 수수료를 추가할 수 있으며 시작 전에 분명히 알립니다. 지금은 누구에게도 비용이 없습니다.",
},
"تصفح": {
"en": "Browse",
"zh": "浏览",
"fr": "Parcourir",
"es": "Explorar",
"de": "Stöbern",
"it": "Sfoglia",
"pt": "Navegar",
"ru": "Просмотр",
"tr": "Gözat",
"hi": "देखें",
"ur": "دیکھیں",
"bn": "দেখুন",
"tl": "Mag-browse",
"id": "Jelajah",
"ja": "閲覧",
"ko": "둘러보기",
},
"إعلاناتي (": {
"en": "My listings (",
"zh": "我的商品 (",
"fr": "Mes annonces (",
"es": "Mis anuncios (",
"de": "Meine Inserate (",
"it": "I miei annunci (",
"pt": "Meus anúncios (",
"ru": "Мои объявления (",
"tr": "İlanlarım (",
"hi": "मेरी लिस्टिंग (",
"ur": "میرے اشتہارات (",
"bn": "আমার বিজ্ঞাপন (",
"tl": "Aking mga listing (",
"id": "Iklan saya (",
"ja": "マイ広告 (",
"ko": "내 광고 (",
},
"مسح الفلاتر": {
"en": "Clear filters",
"zh": "清除筛选",
"fr": "Effacer les filtres",
"es": "Borrar filtros",
"de": "Filter löschen",
"it": "Cancella i filtri",
"pt": "Limpar filtros",
"ru": "Сбросить фильтры",
"tr": "Filtreleri temizle",
"hi": "फ़िल्टर हटाएँ",
"ur": "فلٹر ہٹائیں",
"bn": "ফিল্টার মুছুন",
"tl": "I-clear ang mga filter",
"id": "Hapus filter",
"ja": "フィルターを解除",
"ko": "필터 해제",
},
"إعلان جديد": {
"en": "New listing",
"zh": "新商品",
"fr": "Nouvelle annonce",
"es": "Anuncio nuevo",
"de": "Neues Inserat",
"it": "Nuovo annuncio",
"pt": "Novo anúncio",
"ru": "Новое объявление",
"tr": "Yeni ilan",
"hi": "नई लिस्टिंग",
"ur": "نیا اشتہار",
"bn": "নতুন বিজ্ঞাপন",
"tl": "Bagong listing",
"id": "Iklan baru",
"ja": "新規広告",
"ko": "새 광고",
},
"بتبيع إيه؟": {
"en": "What are you selling?",
"zh": "你在卖什么？",
"fr": "Que vendez-vous ?",
"es": "¿Qué vendes?",
"de": "Was verkaufst du?",
"it": "Cosa vendi?",
"pt": "O que você vende?",
"ru": "Что вы продаёте?",
"tr": "Ne satıyorsun?",
"hi": "आप क्या बेच रहे हैं?",
"ur": "آپ کیا بیچ رہے ہیں؟",
"bn": "আপনি কী বিক্রি করছেন?",
"tl": "Ano ang ibinebenta mo?",
"id": "Apa yang Anda jual?",
"ja": "何を売りますか？",
"ko": "무엇을 파나요?",
},
"السعر (اختياري)": {
"en": "Price (optional)",
"zh": "价格（可选）",
"fr": "Prix (facultatif)",
"es": "Precio (opcional)",
"de": "Preis (optional)",
"it": "Prezzo (facoltativo)",
"pt": "Preço (opcional)",
"ru": "Цена (необязательно)",
"tr": "Fiyat (isteğe bağlı)",
"hi": "कीमत (वैकल्पिक)",
"ur": "قیمت (اختیاری)",
"bn": "দাম (ঐচ্ছিক)",
"tl": "Presyo (opsyonal)",
"id": "Harga (opsional)",
"ja": "価格（任意）",
"ko": "가격(선택)",
},
"الفئة": {
"en": "Category",
"zh": "分类",
"fr": "Catégorie",
"es": "Categoría",
"de": "Kategorie",
"it": "Categoria",
"pt": "Categoria",
"ru": "Категория",
"tr": "Kategori",
"hi": "श्रेणी",
"ur": "زمرہ",
"bn": "বিভাগ",
"tl": "Kategorya",
"id": "Kategori",
"ja": "カテゴリー",
"ko": "카테고리",
},
"الدولة": {
"en": "Country",
"zh": "国家",
"fr": "Pays",
"es": "País",
"de": "Land",
"it": "Paese",
"pt": "País",
"ru": "Страна",
"tr": "Ülke",
"hi": "देश",
"ur": "ملک",
"bn": "দেশ",
"tl": "Bansa",
"id": "Negara",
"ja": "国",
"ko": "국가",
},
"المدينة": {
"en": "City",
"zh": "城市",
"fr": "Ville",
"es": "Ciudad",
"de": "Stadt",
"it": "Città",
"pt": "Cidade",
"ru": "Город",
"tr": "Şehir",
"hi": "शहर",
"ur": "شہر",
"bn": "শহর",
"tl": "Lungsod",
"id": "Kota",
"ja": "都市",
"ko": "도시",
},
"رقم الموبايل مع كود الدولة (واتساب)": {
"en": "Mobile number with country code (WhatsApp)",
"zh": "手机号含国家代码（WhatsApp）",
"fr": "Numéro de mobile avec indicatif du pays (WhatsApp)",
"es": "Número de móvil con código de país (WhatsApp)",
"de": "Handynummer mit Ländervorwahl (WhatsApp)",
"it": "Numero di cellulare con prefisso del paese (WhatsApp)",
"pt": "Celular com código do país (WhatsApp)",
"ru": "Номер мобильного с кодом страны (WhatsApp)",
"tr": "Ülke kodlu cep telefonu (WhatsApp)",
"hi": "देश कोड के साथ मोबाइल नंबर (WhatsApp)",
"ur": "ملکی کوڈ کے ساتھ موبائل نمبر (WhatsApp)",
"bn": "দেশের কোডসহ মোবাইল নম্বর (WhatsApp)",
"tl": "Numero ng cellphone na may country code (WhatsApp)",
"id": "Nomor ponsel dengan kode negara (WhatsApp)",
"ja": "国番号付き携帯番号（WhatsApp）",
"ko": "국가 코드 포함 휴대폰 번호(WhatsApp)",
},
"تفاصيل (اختياري)": {
"en": "Details (optional)",
"zh": "详情（可选）",
"fr": "Détails (facultatif)",
"es": "Detalles (opcional)",
"de": "Details (optional)",
"it": "Dettagli (facoltativo)",
"pt": "Detalhes (opcional)",
"ru": "Подробности (необязательно)",
"tr": "Ayrıntılar (isteğe bağlı)",
"hi": "विवरण (वैकल्पिक)",
"ur": "تفصیلات (اختیاری)",
"bn": "বিস্তারিত (ঐচ্ছিক)",
"tl": "Detalye (opsyonal)",
"id": "Detail (opsional)",
"ja": "詳細（任意）",
"ko": "상세 설명(선택)",
},
"اعرض رقمي على الإعلان. لو سيبته مقفول، المشتري يوصلك على واتساب برضه.": {
"en": "Show my number on the listing. If you leave it off, buyers can still reach you on WhatsApp.",
"zh": "在商品上显示我的号码。若关闭，买家仍可通过 WhatsApp 联系你。",
"fr": "Afficher mon numéro sur l'annonce. Si vous le laissez décoché, les acheteurs peuvent quand même vous joindre sur WhatsApp.",
"es": "Mostrar mi número en el anuncio. Si lo dejas desmarcado, los compradores también pueden contactarte por WhatsApp.",
"de": "Meine Nummer im Inserat zeigen. Wenn du es aus lässt, erreichen dich Käufer trotzdem über WhatsApp.",
"it": "Mostra il mio numero sull'annuncio. Se lo lasci spento, i compratori ti raggiungono comunque su WhatsApp.",
"pt": "Mostrar meu número no anúncio. Se deixar desligado, os compradores ainda falam com você no WhatsApp.",
"ru": "Показывать мой номер в объявлении. Если выключить, покупатели всё равно смогут написать в WhatsApp.",
"tr": "Numaramı ilanda göster. Kapalı bırakırsan alıcılar yine WhatsApp'tan sana ulaşabilir.",
"hi": "मेरा नंबर लिस्टिंग पर दिखाएँ। अगर बंद रखें, खरीदार फिर भी WhatsApp पर आपसे संपर्क कर सकते हैं।",
"ur": "میرا نمبر اشتہار پر دکھائیں۔ اگر بند رکھیں، خریدار پھر بھی WhatsApp پر آپ سے رابطہ کر سکتے ہیں۔",
"bn": "বিজ্ঞাপনে আমার নম্বর দেখান। বন্ধ রাখলে ক্রেতারা তবুও WhatsApp-এ আপনাকে পাবেন।",
"tl": "Ipakita ang numero ko sa listing. Kung iiwan na patay, maaari ka pa ring maabot ng bumibili sa WhatsApp.",
"id": "Tampilkan nomor saya di iklan. Kalau dibiarkan mati, pembeli tetap bisa menghubungi Anda lewat WhatsApp.",
"ja": "広告に番号を表示する。オフにしても買い手はWhatsAppで連絡できます。",
"ko": "광고에 번호 표시. 끄더라도 구매자는 WhatsApp으로 연락할 수 있습니다.",
},
"صورة (اختياري)": {
"en": "Photo (optional)",
"zh": "照片（可选）",
"fr": "Photo (facultatif)",
"es": "Foto (opcional)",
"de": "Foto (optional)",
"it": "Foto (facoltativa)",
"pt": "Foto (opcional)",
"ru": "Фото (необязательно)",
"tr": "Fotoğraf (isteğe bağlı)",
"hi": "फ़ोटो (वैकल्पिक)",
"ur": "تصویر (اختیاری)",
"bn": "ছবি (ঐচ্ছিক)",
"tl": "Larawan (opsyonal)",
"id": "Foto (opsional)",
"ja": "写真（任意）",
"ko": "사진(선택)",
},
"انشر الإعلان": {
"en": "Post the listing",
"zh": "发布商品",
"fr": "Publier l'annonce",
"es": "Publicar el anuncio",
"de": "Inserat veröffentlichen",
"it": "Pubblica l'annuncio",
"pt": "Publicar o anúncio",
"ru": "Опубликовать объявление",
"tr": "İlanı yayınla",
"hi": "लिस्टिंग पोस्ट करें",
"ur": "اشتہار شائع کریں",
"bn": "বিজ্ঞাপন পোস্ট করুন",
"tl": "I-post ang listing",
"id": "Pasang iklan",
"ja": "広告を公開",
"ko": "광고 게시",
},
"إلغاء": {
"en": "Cancel",
"zh": "取消",
"fr": "Annuler",
"es": "Cancelar",
"de": "Abbrechen",
"it": "Annulla",
"pt": "Cancelar",
"ru": "Отмена",
"tr": "İptal",
"hi": "रद्द करें",
"ur": "منسوخ کریں",
"bn": "বাতিল",
"tl": "Kanselahin",
"id": "Batal",
"ja": "キャンセル",
"ko": "취소",
},
"رقمك بيظهر للمشتري عشان يوصلك مباشرة. متكتبش رقم مش بتاعك.": {
"en": "Your number is shown to buyers so they can reach you directly. Do not use someone else's number.",
"zh": "买家会看到你的号码以便直接联系。请勿使用他人号码。",
"fr": "Votre numéro est montré aux acheteurs pour qu'ils vous joignent directement. N'utilisez pas le numéro de quelqu'un d'autre.",
"es": "Tu número se muestra a los compradores para que te contacten directamente. No pongas el número de otra persona.",
"de": "Deine Nummer sehen Käufer, damit sie dich direkt erreichen. Nutze keine fremde Nummer.",
"it": "Il tuo numero è visibile ai compratori per raggiungerti direttamente. Non usare il numero di un'altra persona.",
"pt": "Seu número aparece para os compradores falarem direto com você. Não use o número de outra pessoa.",
"ru": "Ваш номер видят покупатели, чтобы связаться напрямую. Не указывайте чужой номер.",
"tr": "Numaran alıcılara doğrudan ulaşmaları için gösterilir. Başkasının numarasını yazma.",
"hi": "आपका नंबर खरीदारों को दिखता है ताकि वे सीधे संपर्क कर सकें। किसी और का नंबर न लिखें।",
"ur": "آپ کا نمبر خریداروں کو دکھتا ہے تاکہ وہ سیدھے رابطہ کر سکیں۔ کسی اور کا نمبر نہ لکھیں۔",
"bn": "আপনার নম্বর ক্রেতাদের দেখানো হয় যাতে তারা সরাসরি যোগাযোগ করতে পারে। অন্যের নম্বর লিখবেন না।",
"tl": "Ipinapakita ang numero mo sa bumibili para maabot ka nang direkta. Huwag gamitin ang numero ng iba.",
"id": "Nomor Anda ditampilkan ke pembeli agar mereka menghubungi langsung. Jangan pakai nomor orang lain.",
"ja": "あなたの番号は買い手に表示され、直接連絡できます。他人の番号は使わないでください。",
"ko": "번호는 구매자에게 표시되어 직접 연락할 수 있습니다. 다른 사람의 번호를 쓰지 마세요.",
},
"إعلاناتك": {
"en": "Your listings",
"zh": "你的商品",
"fr": "Vos annonces",
"es": "Tus anuncios",
"de": "Deine Inserate",
"it": "I tuoi annunci",
"pt": "Seus anúncios",
"ru": "Ваши объявления",
"tr": "İlanların",
"hi": "आपकी लिस्टिंग",
"ur": "آپ کے اشتہارات",
"bn": "আপনার বিজ্ঞাপন",
"tl": "Mga listing mo",
"id": "Iklan Anda",
"ja": "あなたの広告",
"ko": "내 광고",
},
"الإعلانات اللي نشرتها من الحساب ده.": {
"en": "The listings you posted from this account.",
"zh": "你用此账号发布的商品。",
"fr": "Les annonces que vous avez publiées depuis ce compte.",
"es": "Los anuncios que publicaste desde esta cuenta.",
"de": "Die Inserate, die du mit diesem Konto aufgegeben hast.",
"it": "Gli annunci che hai pubblicato con questo account.",
"pt": "Os anúncios que você publicou nesta conta.",
"ru": "Объявления, которые вы разместили с этого аккаунта.",
"tr": "Bu hesapla verdiğin ilanlar.",
"hi": "इस खाते से आपने जो लिस्टिंग पोस्ट कीं।",
"ur": "وہ اشتہارات جو آپ نے اس اکاؤنٹ سے شائع کیے۔",
"bn": "এই অ্যাকাউন্ট থেকে আপনি যে বিজ্ঞাপন পোস্ট করেছেন।",
"tl": "Ang mga listing na naipost mo mula sa account na ito.",
"id": "Iklan yang Anda pasang dari akun ini.",
"ja": "このアカウントから出品した広告です。",
"ko": "이 계정에서 올린 광고입니다.",
},
"كل اللي يفتح اللينك بيشوف نفس الإعلانات.": {
"en": "Everyone who opens the link sees the same listings.",
"zh": "打开链接的人看到的商品都相同。",
"fr": "Tous ceux qui ouvrent le lien voient les mêmes annonces.",
"es": "Todos los que abren el enlace ven los mismos anuncios.",
"de": "Alle, die den Link öffnen, sehen dieselben Inserate.",
"it": "Chi apre il link vede gli stessi annunci.",
"pt": "Todos que abrem o link veem os mesmos anúncios.",
"ru": "Все, кто открывает ссылку, видят одни и те же объявления.",
"tr": "Bağlantıyı açan herkes aynı ilanları görür.",
"hi": "जो भी लिंक खोलता है, उसे वही लिस्टिंग दिखती हैं।",
"ur": "جو بھی لنک کھولتا ہے، اسے وہی اشتہارات دکھتے ہیں۔",
"bn": "যে কেউ লিংক খুললে একই বিজ্ঞাপন দেখে।",
"tl": "Pareho ang listing na nakikita ng lahat ng nagbubukas ng link.",
"id": "Semua yang membuka tautan melihat iklan yang sama.",
"ja": "リンクを開いた全員が同じ広告を見ます。",
"ko": "링크를 연 모든 사람이 같은 광고를 봅니다.",
},
"سياسة المراجعة والاعتراضات": {
"en": "Moderation and appeals policy",
"zh": "审核与申诉政策",
"fr": "Politique de modération et de recours",
"es": "Política de moderación y reclamaciones",
"de": "Richtlinie zu Prüfung und Einspruch",
"it": "Politica di moderazione e ricorsi",
"pt": "Política de moderação e recursos",
"ru": "Правила проверки и обжалования",
"tr": "Denetim ve itiraz politikası",
"hi": "समीक्षा और अपील नीति",
"ur": "جانچ اور اپیل کی پالیسی",
"bn": "পর্যালোচনা ও আপিল নীতি",
"tl": "Patakaran sa pagsusuri at apela",
"id": "Kebijakan moderasi dan banding",
"ja": "審査と異議申し立ての方針",
"ko": "검토 및 이의 제기 정책",
},
"أقسام الموقع": {
"en": "Site sections",
"zh": "网站栏目",
"fr": "Sections du site",
"es": "Secciones del sitio",
"de": "Bereiche der Seite",
"it": "Sezioni del sito",
"pt": "Seções do site",
"ru": "Разделы сайта",
"tr": "Site bölümleri",
"hi": "साइट के हिस्से",
"ur": "سائٹ کے حصے",
"bn": "সাইটের অংশ",
"tl": "Mga seksyon ng site",
"id": "Bagian situs",
"ja": "サイトのセクション",
"ko": "사이트 섹션",
},
"دوّر: آيفون، كنبة، جاكيت، كهربائي...": {
"en": "Search: iPhone, sofa, jacket, electrician...",
"zh": "搜索：iPhone、沙发、夹克、电工...",
"fr": "Rechercher : iPhone, canapé, veste, électricien...",
"es": "Buscar: iPhone, sofá, chaqueta, electricista...",
"de": "Suchen: iPhone, Sofa, Jacke, Elektriker...",
"it": "Cerca: iPhone, divano, giacca, elettricista...",
"pt": "Buscar: iPhone, sofá, jaqueta, eletricista...",
"ru": "Поиск: iPhone, диван, куртка, электрик...",
"tr": "Ara: iPhone, koltuk, ceket, elektrikçi...",
"hi": "खोजें: iPhone, सोफ़ा, जैकेट, इलेक्ट्रीशियन...",
"ur": "تلاش کریں: iPhone، صوفہ، جیکٹ، الیکٹریشن...",
"bn": "খুঁজুন: iPhone, সোফা, জ্যাকেট, ইলেকট্রিশিয়ান...",
"tl": "Maghanap: iPhone, sofa, jacket, elektrisyan...",
"id": "Cari: iPhone, sofa, jaket, tukang listrik...",
"ja": "検索: iPhone、ソファ、ジャケット、電気工事...",
"ko": "검색: iPhone, 소파, 재킷, 전기 기사...",
},
"مثال: آيفون ١٣، ١٢٨ جيجا": {
"en": "e.g. iPhone 13, 128GB",
"zh": "例如：iPhone 13，128GB",
"fr": "ex. iPhone 13, 128 Go",
"es": "p. ej. iPhone 13, 128 GB",
"de": "z. B. iPhone 13, 128 GB",
"it": "es. iPhone 13, 128 GB",
"pt": "ex. iPhone 13, 128 GB",
"ru": "например: iPhone 13, 128 ГБ",
"tr": "örn. iPhone 13, 128 GB",
"hi": "जैसे iPhone 13, 128GB",
"ur": "مثلاً iPhone 13، 128GB",
"bn": "যেমন iPhone 13, 128GB",
"tl": "hal. iPhone 13, 128GB",
"id": "mis. iPhone 13, 128GB",
"ja": "例: iPhone 13、128GB",
"ko": "예: iPhone 13, 128GB",
},
"مثال: ٣٢٠ دولار، أو سيبها فاضية للسعر على السؤال": {
"en": "e.g. 320 dollars, or leave it empty for price on request",
"zh": "例如：320 美元，或留空表示价格面议",
"fr": "ex. 320 dollars, ou laissez vide pour prix sur demande",
"es": "p. ej. 320 dólares, o déjalo vacío para precio a consultar",
"de": "z. B. 320 Dollar, oder leer lassen für Preis auf Anfrage",
"it": "es. 320 dollari, o lascia vuoto per prezzo su richiesta",
"pt": "ex. 320 dólares, ou deixe vazio para preço a combinar",
"ru": "например: 320 долларов, или оставьте пустым для цены по запросу",
"tr": "örn. 320 dolar, ya da fiyat sorulur için boş bırak",
"hi": "जैसे 320 डॉलर, या कीमत पूछें के लिए खाली छोड़ें",
"ur": "مثلاً 320 ڈالر، یا قیمت پوچھیں کے لیے خالی چھوڑیں",
"bn": "যেমন ৩২০ ডলার, বা দাম জিজ্ঞেস করুন-এর জন্য খালি রাখুন",
"tl": "hal. 320 dolyar, o iwanang blangko para presyo kung tatanungin",
"id": "mis. 320 dolar, atau biarkan kosong untuk harga nego",
"ja": "例: 320ドル、空欄なら価格は応相談",
"ko": "예: 320달러, 비우면 가격 문의",
},
"الحالة، المقاس، إيه اللي جوه، أي حاجة تفيد المشتري": {
"en": "Condition, size, what is included, anything that helps the buyer",
"zh": "成色、尺寸、包含内容，以及任何对买家有用的信息",
"fr": "État, taille, ce qui est inclus, tout ce qui aide l'acheteur",
"es": "Estado, talla, qué incluye, cualquier cosa que ayude al comprador",
"de": "Zustand, Größe, was dabei ist, alles was dem Käufer hilft",
"it": "Condizioni, misura, cosa è incluso, tutto ciò che aiuta il compratore",
"pt": "Estado, tamanho, o que está incluído, qualquer coisa que ajude o comprador",
"ru": "Состояние, размер, что входит, всё, что поможет покупателю",
"tr": "Durum, beden, neler dahil, alıcıya yardımcı olacak her şey",
"hi": "हालत, साइज़, क्या-क्या शामिल है, कोई भी बात जो खरीदार की मदद करे",
"ur": "حالت، سائز، کیا کیا شامل ہے، کوئی بھی بات جو خریدار کی مدد کرے",
"bn": "অবস্থা, মাপ, কী কী আছে, ক্রেতার জন্য সহায়ক যেকোনো তথ্য",
"tl": "Kondisyon, sukat, ano ang kasama, anumang makakatulong sa bumibili",
"id": "Kondisi, ukuran, apa saja isinya, apa pun yang membantu pembeli",
"ja": "状態、サイズ、付属品、買い手の参考になること",
"ko": "상태, 크기, 포함 품목, 구매자에게 도움이 될 내용",
},
"مفيش إعلانات على Global Market": {
"en": "No listings on Global Market",
"zh": "Global Market 暂无商品",
"fr": "Aucune annonce sur Global Market",
"es": "Sin anuncios en Global Market",
"de": "Keine Inserate auf Global Market",
"it": "Nessun annuncio su Global Market",
"pt": "Sem anúncios no Global Market",
"ru": "На Global Market нет объявлений",
"tr": "Global Market'te ilan yok",
"hi": "Global Market पर कोई लिस्टिंग नहीं",
"ur": "Global Market پر کوئی اشتہار نہیں",
"bn": "Global Market-এ কোনো বিজ্ঞাপন নেই",
"tl": "Walang listing sa Global Market",
"id": "Belum ada iklan di Global Market",
"ja": "Global Market に広告はありません",
"ko": "Global Market에 광고가 없습니다",
},
"آيفون 13، 128 جيجا، مستعمل": {
"fr": "iPhone 13, 128 Go, d'occasion",
"es": "iPhone 13, 128 GB, usado",
"de": "iPhone 13, 128 GB, gebraucht",
"it": "iPhone 13, 128 GB, usato",
"pt": "iPhone 13, 128 GB, usado",
"ru": "iPhone 13, 128 ГБ, б/у",
"tr": "iPhone 13, 128 GB, ikinci el",
"hi": "iPhone 13, 128GB, इस्तेमाल किया हुआ",
"ur": "iPhone 13، 128GB، استعمال شدہ",
"bn": "iPhone 13, 128GB, ব্যবহৃত",
"tl": "iPhone 13, 128GB, gamit na",
"id": "iPhone 13, 128GB, bekas"
},
"مستعمل سنة، البطارية 89%، مع الكرتونة والشاحن. الشاشة سليمة.": {
"fr": "Utilisé un an, batterie à 89 %, boîte et chargeur inclus. Écran impeccable.",
"es": "Un año de uso, batería al 89 %, con caja y cargador. Pantalla impecable.",
"de": "Ein Jahr genutzt, Akku bei 89 %, mit OVP und Ladegerät. Display ohne Kratzer.",
"it": "Usato un anno, batteria all'89%, con scatola e caricatore. Schermo integro.",
"pt": "Usado um ano, bateria em 89%, com caixa e carregador. Tela sem marcas.",
"ru": "Год в использовании, батарея 89%, с коробкой и зарядкой. Экран без царапин.",
"tr": "Bir yıl kullanıldı, batarya %89, kutusu ve şarj aletiyle. Ekranı temiz.",
"hi": "एक साल इस्तेमाल, बैटरी 89%, डिब्बा और चार्जर साथ। स्क्रीन साफ़।",
"ur": "ایک سال استعمال، بیٹری 89%، ڈبہ اور چارجر ساتھ۔ اسکرین صاف۔",
"bn": "এক বছর ব্যবহার, ব্যাটারি ৮৯%, বক্স ও চার্জারসহ। স্ক্রিন পরিষ্কার।",
"tl": "Isang taong gamit, 89% ang baterya, may kahon at charger. Malinis ang screen.",
"id": "Dipakai setahun, baterai 89%, lengkap kotak dan charger. Layar mulus."
},
"تويوتا كورولا 2015، أوتوماتيك": {
"fr": "Toyota Corolla 2015, automatique",
"es": "Toyota Corolla 2015, automático",
"de": "Toyota Corolla 2015, Automatik",
"it": "Toyota Corolla 2015, automatica",
"pt": "Toyota Corolla 2015, automático",
"ru": "Toyota Corolla 2015, автомат",
"tr": "Toyota Corolla 2015, otomatik",
"hi": "टोयोटा कोरोला 2015, ऑटोमैटिक",
"ur": "ٹویوٹا کرولا 2015، آٹومیٹک",
"bn": "টয়োটা করোলা 2015, অটোমেটিক",
"tl": "Toyota Corolla 2015, automatic",
"id": "Toyota Corolla 2015, matic"
},
"ماشية 140 ألف كم، صيانة دورية، تكييف شغال، مفيش حوادث.": {
"fr": "140 000 km, entretien régulier, climatisation qui marche, aucun accident.",
"es": "140.000 km, mantenimiento al día, aire acondicionado funcionando, sin accidentes.",
"de": "140.000 km, regelmäßig gewartet, Klimaanlage funktioniert, keine Unfälle.",
"it": "140.000 km, tagliandi regolari, aria condizionata funzionante, nessun incidente.",
"pt": "140 mil km, revisões em dia, ar-condicionado funcionando, sem acidentes.",
"ru": "140 тыс. км, регулярное обслуживание, кондиционер работает, без аварий.",
"tr": "140 bin km, düzenli bakımlı, klima çalışıyor, kazası yok.",
"hi": "1 लाख 40 हज़ार किमी, नियमित सर्विस, AC चालू, कोई दुर्घटना नहीं।",
"ur": "ڈیڑھ لاکھ کلومیٹر، باقاعدہ سروس، اے سی چل رہا ہے، کوئی حادثہ نہیں۔",
"bn": "১ লাখ ৪০ হাজার কিমি, নিয়মিত সার্ভিস, এসি চালু, কোনো দুর্ঘটনা নেই।",
"tl": "140,000 km, regular ang service, gumagana ang aircon, walang aksidente.",
"id": "140 ribu km, servis rutin, AC berfungsi, tanpa kecelakaan."
},
"لابتوب لينوفو 14 بوصة، i5": {
"fr": "Ordinateur portable Lenovo 14 pouces, i5",
"es": "Portátil Lenovo 14 pulgadas, i5",
"de": "Lenovo Notebook 14 Zoll, i5",
"it": "Notebook Lenovo 14 pollici, i5",
"pt": "Notebook Lenovo 14 polegadas, i5",
"ru": "Ноутбук Lenovo 14 дюймов, i5",
"tr": "Lenovo dizüstü 14 inç, i5",
"hi": "लेनोवो लैपटॉप 14 इंच, i5",
"ur": "لینووو لیپ ٹاپ 14 انچ، i5",
"bn": "লেনোভো ল্যাপটপ ১৪ ইঞ্চি, i5",
"tl": "Lenovo laptop 14 pulgada, i5",
"id": "Laptop Lenovo 14 inci, i5"
},
"رام 8 جيجا، هارد 256 SSD، بطارية بتقعد 5 ساعات، مع الشاحن.": {
"fr": "8 Go de RAM, SSD 256 Go, batterie d'environ 5 heures, chargeur inclus.",
"es": "8 GB de RAM, SSD de 256 GB, batería de unas 5 horas, con cargador.",
"de": "8 GB RAM, 256 GB SSD, Akku hält etwa 5 Stunden, Ladegerät dabei.",
"it": "8 GB di RAM, SSD da 256 GB, batteria da circa 5 ore, caricatore incluso.",
"pt": "8 GB de RAM, SSD de 256 GB, bateria de cerca de 5 horas, com carregador.",
"ru": "8 ГБ ОЗУ, SSD 256 ГБ, батарея держит около 5 часов, зарядка в комплекте.",
"tr": "8 GB RAM, 256 GB SSD, batarya yaklaşık 5 saat gidiyor, şarj aleti dahil.",
"hi": "8GB रैम, 256GB SSD, बैटरी लगभग 5 घंटे, चार्जर साथ।",
"ur": "8GB ریم، 256GB SSD، بیٹری تقریباً 5 گھنٹے، چارجر ساتھ۔",
"bn": "৮জিবি র‍্যাম, ২৫৬জিবি এসএসডি, ব্যাটারি প্রায় ৫ ঘণ্টা, চার্জারসহ।",
"tl": "8GB RAM, 256GB SSD, tumatagal ng mga 5 oras ang baterya, may charger.",
"id": "RAM 8GB, SSD 256GB, baterai sekitar 5 jam, termasuk charger."
},
"جاكيت شتوي رجالي، مقاس L": {
"fr": "Veste d'hiver pour homme, taille L",
"es": "Chaqueta de invierno de hombre, talla L",
"de": "Herren-Winterjacke, Größe L",
"it": "Giacca invernale da uomo, taglia L",
"pt": "Jaqueta de inverno masculina, tamanho L",
"ru": "Мужская зимняя куртка, размер L",
"tr": "Erkek kışlık mont, L beden",
"hi": "पुरुषों की सर्दियों की जैकेट, साइज़ L",
"ur": "مردوں کی سردیوں کی جیکٹ، سائز L",
"bn": "পুরুষদের শীতের জ্যাকেট, সাইজ L",
"tl": "Panlalaking winter jacket, size L",
"id": "Jaket musim dingin pria, ukuran L"
},
"لبس مرة واحدة، لون كحلي، دافي ومقاوم للمية.": {
"fr": "Portée une fois, bleu marine, chaude et résistante à l'eau.",
"es": "Puesta una vez, azul marino, abrigada y resistente al agua.",
"de": "Einmal getragen, marineblau, warm und wasserabweisend.",
"it": "Indossata una volta, blu navy, calda e impermeabile.",
"pt": "Usada uma vez, azul-marinho, quente e resistente à água.",
"ru": "Надевалась один раз, тёмно-синяя, тёплая и не боится воды.",
"tr": "Bir kez giyildi, lacivert, sıcak tutuyor ve su geçirmiyor.",
"hi": "एक बार पहनी, नेवी ब्लू, गर्म और पानी से बचाव।",
"ur": "ایک بار پہنی، گہرا نیلا، گرم اور پانی سے محفوظ۔",
"bn": "একবার পরা, নেভি ব্লু, গরম রাখে ও পানি প্রতিরোধী।",
"tl": "Isang beses lang naisuot, navy blue, mainit at hindi tinatablan ng tubig.",
"id": "Dipakai sekali, biru dongker, hangat dan tahan air."
},
"كنبة 3 مقاعد، قماش بيج": {
"fr": "Canapé 3 places, tissu beige",
"es": "Sofá de 3 plazas, tela beis",
"de": "Sofa mit 3 Sitzen, beiger Stoff",
"it": "Divano 3 posti, tessuto beige",
"pt": "Sofá de 3 lugares, tecido bege",
"ru": "Диван на 3 места, бежевая ткань",
"tr": "3 kişilik koltuk, bej kumaş",
"hi": "3 सीटर सोफ़ा, बेज कपड़ा",
"ur": "3 نشستوں کا صوفہ، بیج کپڑا",
"bn": "৩ আসনের সোফা, বেইজ কাপড়",
"tl": "3-seater na sofa, beige na tela",
"id": "Sofa 3 dudukan, kain beige"
},
"حالة ممتازة، مقاس 210 سم، مفيش أي خدوش.": {
"fr": "Très bon état, 210 cm de large, aucune rayure.",
"es": "Excelente estado, 210 cm de ancho, sin arañazos.",
"de": "Sehr guter Zustand, 210 cm breit, keine Kratzer.",
"it": "Ottime condizioni, largo 210 cm, nessun graffio.",
"pt": "Ótimo estado, 210 cm de largura, sem riscos.",
"ru": "Отличное состояние, ширина 210 см, без царапин.",
"tr": "Çok iyi durumda, 210 cm genişlik, çizik yok.",
"hi": "बहुत अच्छी हालत, 210 सेमी चौड़ा, कोई खरोंच नहीं।",
"ur": "بہت اچھی حالت، 210 سینٹی میٹر چوڑا، کوئی خراش نہیں۔",
"bn": "খুব ভালো অবস্থা, ২১০ সেমি চওড়া, কোনো দাগ নেই।",
"tl": "Napakagandang kondisyon, 210 cm ang lapad, walang gasgas.",
"id": "Kondisi sangat baik, lebar 210 cm, tanpa goresan."
},
"بوكس هدية مع ورد": {
"fr": "Coffret cadeau avec fleurs",
"es": "Caja de regalo con flores",
"de": "Geschenkbox mit Blumen",
"it": "Box regalo con fiori",
"pt": "Caixa de presente com flores",
"ru": "Подарочный бокс с цветами",
"tr": "Çiçekli hediye kutusu",
"hi": "फूलों के साथ गिफ़्ट बॉक्स",
"ur": "پھولوں کے ساتھ گفٹ باکس",
"bn": "ফুলসহ গিফট বক্স",
"tl": "Regalong kahon na may bulaklak",
"id": "Kotak hadiah dengan bunga"
},
"بوكس شوكولاتة وبطاقة تهنئة مع بوكيه ورد صغير.": {
"fr": "Coffret de chocolats et carte de vœux avec un petit bouquet.",
"es": "Caja de bombones y tarjeta con un ramo pequeño.",
"de": "Schokoladenbox und Karte mit einem kleinen Blumenstrauß.",
"it": "Scatola di cioccolatini e biglietto con un piccolo mazzo di fiori.",
"pt": "Caixa de chocolates e cartão com um buquê pequeno.",
"ru": "Коробка конфет и открытка с небольшим букетом.",
"tr": "Çikolata kutusu ve küçük bir buketle kart.",
"hi": "चॉकलेट का डिब्बा और छोटे गुलदस्ते के साथ कार्ड।",
"ur": "چاکلیٹ کا ڈبہ اور چھوٹے گلدستے کے ساتھ کارڈ۔",
"bn": "চকলেটের বাক্স ও ছোট তোড়াসহ কার্ড।",
"tl": "Kahon ng tsokolate at card na may maliit na bouquet.",
"id": "Kotak cokelat dan kartu dengan buket kecil."
},
"عجلة جبلية 26 بوصة": {
"fr": "Vélo tout-terrain 26 pouces",
"es": "Bicicleta de montaña de 26 pulgadas",
"de": "Mountainbike 26 Zoll",
"it": "Mountain bike 26 pollici",
"pt": "Bicicleta mountain bike 26 polegadas",
"ru": "Горный велосипед 26 дюймов",
"tr": "26 inç dağ bisikleti",
"hi": "26 इंच माउंटेन साइकिल",
"ur": "26 انچ ماؤنٹین سائیکل",
"bn": "২৬ ইঞ্চি মাউন্টেন সাইকেল",
"tl": "26-pulgadang mountain bike",
"id": "Sepeda gunung 26 inci"
},
"21 سرعة، فرامل شغالة، الكاوتش جديد.": {
"fr": "21 vitesses, freins qui fonctionnent, pneus neufs.",
"es": "21 velocidades, frenos funcionando, neumáticos nuevos.",
"de": "21 Gänge, Bremsen funktionieren, Reifen neu.",
"it": "21 velocità, freni funzionanti, copertoni nuovi.",
"pt": "21 marchas, freios funcionando, pneus novos.",
"ru": "21 скорость, тормоза работают, покрышки новые.",
"tr": "21 vites, frenler çalışıyor, lastikler yeni.",
"hi": "21 स्पीड, ब्रेक चालू, टायर नए।",
"ur": "21 اسپیڈ، بریک چل رہے ہیں، ٹائر نئے۔",
"bn": "২১ স্পিড, ব্রেক কাজ করে, টায়ার নতুন।",
"tl": "21 speed, gumagana ang preno, bago ang gulong.",
"id": "21 gigi, rem berfungsi, ban baru."
},
"مجموعة كتب مستعملة": {
"fr": "Lot de livres d'occasion",
"es": "Lote de libros usados",
"de": "Paket gebrauchter Bücher",
"it": "Lotto di libri usati",
"pt": "Lote de livros usados",
"ru": "Набор б/у книг",
"tr": "İkinci el kitap seti",
"hi": "पुरानी किताबों का सेट",
"ur": "پرانی کتابوں کا سیٹ",
"bn": "পুরনো বইয়ের সেট",
"tl": "Set ng mga gamit na libro",
"id": "Set buku bekas"
},
"6 كتب متنوعة، حالة كويسة، للبيع مع بعض.": {
"fr": "6 livres variés, bon état, vendus ensemble.",
"es": "6 libros variados, buen estado, se venden juntos.",
"de": "6 verschiedene Bücher, guter Zustand, zusammen abzugeben.",
"it": "6 libri vari, buone condizioni, venduti insieme.",
"pt": "6 livros variados, bom estado, vendidos juntos.",
"ru": "6 разных книг, хорошее состояние, продаются вместе.",
"tr": "6 farklı kitap, iyi durumda, birlikte satılıyor.",
"hi": "6 अलग-अलग किताबें, अच्छी हालत, साथ में बिक रही हैं।",
"ur": "6 مختلف کتابیں، اچھی حالت، اکٹھی فروخت ہو رہی ہیں۔",
"bn": "৬টি ভিন্ন বই, ভালো অবস্থা, একসাথে বিক্রি হচ্ছে।",
"tl": "6 na iba't ibang libro, maayos ang kondisyon, sabay ibinebenta.",
"id": "6 buku beragam, kondisi baik, dijual satu paket."
},
"الاتفاق والدفع بين البايع والمشتري على طول. مفيش عمولة على حد.": {
"en": "The deal and the payment are directly between buyer and seller. No commission from anyone.",
"zh": "交易和付款由买卖双方直接完成，不向任何人收取佣金。",
"fr": "L'accord et le paiement se font directement entre acheteur et vendeur. Aucune commission prélevée.",
"es": "El trato y el pago son directamente entre comprador y vendedor. Sin comisión para nadie.",
"de": "Absprache und Zahlung laufen direkt zwischen Käufer und Verkäufer. Von niemandem eine Provision.",
"it": "L'accordo e il pagamento avvengono direttamente tra compratore e venditore. Nessuna commissione da nessuno.",
"pt": "O acordo e o pagamento acontecem direto entre comprador e vendedor. Nenhuma comissão de ninguém.",
"ru": "Договор и оплата идут напрямую между покупателем и продавцом. Комиссию никто не платит.",
"tr": "Anlaşma ve ödeme doğrudan alıcı ile satıcı arasında olur. Kimseden komisyon alınmaz.",
"hi": "सौदा और भुगतान सीधे खरीदार और विक्रेता के बीच होता है। किसी से कोई कमीशन नहीं।",
"ur": "سودا اور ادائیگی سیدھے خریدار اور بیچنے والے کے درمیان ہوتی ہے۔ کسی سے کوئی کمیشن نہیں۔",
"bn": "চুক্তি ও পেমেন্ট সরাসরি ক্রেতা ও বিক্রেতার মধ্যে হয়। কারও কাছ থেকে কোনো কমিশন নেই।",
"tl": "Ang usapan at bayad ay direkta sa pagitan ng bumibili at nagbebenta. Walang komisyon mula sa kahit kanino.",
"id": "Kesepakatan dan pembayaran langsung antara pembeli dan penjual. Tidak ada komisi dari siapa pun.",
"ja": "取引と支払いは買い手と売り手の間で直接です。手数料は誰からもかかりません。",
"ko": "거래와 결제는 구매자와 판매자 사이에서 직접입니다. 누구에게도 수수료가 없습니다.",
},
"سوق عالمي للبيع والشراء — انشر إعلانك مجانًا": {
"en": "A global marketplace to buy and sell — post free",
"zh": "全球买卖市场 — 免费发布您的广告",
"fr": "Un marché mondial pour acheter et vendre — publiez gratuitement",
"es": "Un mercado global para comprar y vender — publica gratis",
"de": "Ein weltweiter Marktplatz zum Kaufen und Verkaufen — Inserat kostenlos",
"it": "Un mercato globale per comprare e vendere — pubblica gratis",
"pt": "Um mercado global para comprar e vender — publique grátis",
"ru": "Мировая площадка для покупки и продажи — объявление бесплатно",
"tr": "Dünya çapında bir pazar — ilan vermek ücretsiz",
"hi": "दुनिया भर का बाज़ार — खरीदें और बेचें, विज्ञापन मुफ़्त",
"ur": "دنیا بھر کا بازار — خریدیں اور بیچیں، اشتہار مفت",
"bn": "বিশ্বজুড়ে বাজার — কিনুন ও বিক্রি করুন, বিজ্ঞাপন ফ্রি",
"tl": "Pandaigdigang pamilihan — bumili at magbenta, libre ang pag-post",
"id": "Pasar global untuk jual beli — pasang iklan gratis",
"ja": "世界のマーケットプレイス — 無料で出品",
"ko": "전 세계 장터 — 무료로 광고 올리기",
},
"مميز": {
"en": "Featured",
"zh": "精选",
"fr": "À la une",
"es": "Destacado",
"de": "Hervorgehoben",
"it": "In evidenza",
"pt": "Destaque",
"ru": "Выделено",
"tr": "Öne çıkan",
"hi": "विशेष",
"ur": "نمایاں",
"bn": "বিশেষ",
"tl": "Naka-feature",
"id": "Unggulan",
"ja": "注目",
"ko": "추천",
},
"مميز لحد ": {
"en": "Featured until ",
"zh": "精选至 ",
"fr": "À la une jusqu'au ",
"es": "Destacado hasta ",
"de": "Hervorgehoben bis ",
"it": "In evidenza fino al ",
"pt": "Destaque até ",
"ru": "Выделено до ",
"tr": "Öne çıkan, bitiş: ",
"hi": "विशेष, ",
"ur": "نمایاں، ",
"bn": "বিশেষ, ",
"tl": "Naka-feature hanggang ",
"id": "Unggulan hingga ",
"ja": "注目期限: ",
"ko": "추천 기간: ",
},
"عن المنصة": {
"en": "About the platform",
"zh": "关于平台",
"fr": "À propos",
"es": "Acerca de",
"de": "Über uns",
"it": "Chi siamo",
"pt": "Sobre",
"ru": "О платформе",
"tr": "Hakkında",
"hi": "प्लेटफ़ॉर्म के बारे में",
"ur": "پلیٹ فارم کے بارے میں",
"bn": "প্ল্যাটফর্ম সম্পর্কে",
"tl": "Tungkol sa platform",
"id": "Tentang platform",
"ja": "プラットフォームについて",
"ko": "플랫폼 소개",
},
"Global Market منصة أسسها ويملكها محمد صالح أحمد، رجل أعمال مصري مقيم في مصر. ": {
"en": "Global Market was founded and is owned by Mohamed Saleh Ahmed, an Egyptian businessman based in Egypt. ",
"zh": "Global Market 由埃及商人 Mohamed Saleh Ahmed 创立并拥有，现居埃及。",
"fr": "Global Market a été fondé et appartient à Mohamed Saleh Ahmed, homme d'affaires égyptien basé en Égypte. ",
"es": "Global Market fue fundado y es propiedad de Mohamed Saleh Ahmed, empresario egipcio con base en Egipto. ",
"de": "Global Market wurde von dem ägyptischen Geschäftsmann Mohamed Saleh Ahmed gegründet und gehört ihm; er lebt in Ägypten. ",
"it": "Global Market è stato fondato ed è di proprietà di Mohamed Saleh Ahmed, imprenditore egiziano con sede in Egitto. ",
"pt": "O Global Market foi fundado e pertence a Mohamed Saleh Ahmed, empresário egípcio sediado no Egito. ",
"ru": "Global Market основан и принадлежит египетскому предпринимателю Мохамеду Салеху Ахмеду, живущему в Египте. ",
"tr": "Global Market, Mısır'da yaşayan Mısırlı iş insanı Mohamed Saleh Ahmed tarafından kuruldu ve ona aittir. ",
"hi": "Global Market की स्थापना मिस्र के व्यवसायी मोहम्मद सालेह अहमद ने की है और यह उनका है, वे मिस्र में रहते हैं। ",
"ur": "Global Market مصر کے تاجر محمد صالح احمد نے قائم کیا اور یہ ان کی ملکیت ہے، وہ مصر میں مقیم ہیں۔ ",
"bn": "Global Market মিশরের ব্যবসায়ী মোহাম্মদ সালেহ আহমেদ প্রতিষ্ঠা করেছেন এবং এটি তাঁর, তিনি মিশরে থাকেন। ",
"tl": "Itinatag at pagmamay-ari ng Global Market ng negosyanteng Ehipsyo na si Mohamed Saleh Ahmed, nakabase sa Egypt. ",
"id": "Global Market didirikan dan dimiliki oleh pengusaha Mesir Mohamed Saleh Ahmed, yang berbasis di Mesir. ",
"ja": "Global Market はエジプトを拠点とするエジプト人実業家モハメド・サーレハ・アハメドが設立し、所有しています。",
"ko": "Global Market은 이집트를 기반으로 활동하는 이집트인 사업가 모하메드 살레흐 아흐메드가 설립하고 소유하고 있습니다.",
},
"القاهرة": {
"en": "Cairo",
"zh": "开罗",
"fr": "Le Caire",
"es": "El Cairo",
"de": "Kairo",
"it": "Il Cairo",
"pt": "Cairo",
"ru": "Каир",
"tr": "Kahire",
"hi": "काहिरा",
"ur": "قاہرہ",
"bn": "কায়রো",
"tl": "Cairo",
"id": "Kairo",
"ja": "カイロ",
"ko": "카이로",
},
"الإسكندرية": {
"en": "Alexandria",
"zh": "亚历山大",
"fr": "Alexandrie",
"es": "Alejandría",
"de": "Alexandria",
"it": "Alessandria",
"pt": "Alexandria",
"ru": "Александрия",
"tr": "İskenderiye",
"hi": "अलेक्ज़ेंड्रिया",
"ur": "اسکندریہ",
"bn": "আলেকজান্ড্রিয়া",
"tl": "Alexandria",
"id": "Alexandria",
"ja": "アレクサンドリア",
"ko": "알렉산드리아",
},
"المنصورة": {
"en": "Mansoura",
"zh": "曼苏拉",
"fr": "Mansourah",
"es": "Mansura",
"de": "Mansura",
"it": "Mansura",
"pt": "Mansoura",
"ru": "Мансура",
"tr": "Mansura",
"hi": "मंसूरा",
"ur": "منصورہ",
"bn": "মানসুরা",
"tl": "Mansoura",
"id": "Mansoura",
"ja": "マンスーラ",
"ko": "만수라",
},
"مصر": {
"en": "Egypt",
"zh": "埃及",
"fr": "Égypte",
"es": "Egipto",
"de": "Ägypten",
"it": "Egitto",
"pt": "Egito",
"ru": "Египет",
"tr": "Mısır",
"hi": "मिस्र",
"ur": "مصر",
"bn": "মিশর",
"tl": "Egypt",
"id": "Mesir",
"ja": "エジプト",
"ko": "이집트",
},
"الصين": {
"en": "China",
"zh": "中国",
"fr": "Chine",
"es": "China",
"de": "China",
"it": "Cina",
"pt": "China",
"ru": "Китай",
"tr": "Çin",
"hi": "चीन",
"ur": "چین",
"bn": "চীন",
"tl": "China",
"id": "Tiongkok",
"ja": "中国",
"ko": "중국",
},
"مثال: القاهرة": {
"en": "e.g. Cairo",
"zh": "例如：开罗",
"fr": "ex. Le Caire",
"es": "p. ej. El Cairo",
"de": "z. B. Kairo",
"it": "es. Il Cairo",
"pt": "ex. Cairo",
"ru": "например: Каир",
"tr": "örn. Kahire",
"hi": "जैसे काहिरा",
"ur": "مثلاً قاہرہ",
"bn": "যেমন কায়রো",
"tl": "hal. Cairo",
"id": "mis. Kairo",
"ja": "例: カイロ",
"ko": "예: 카이로",
},
"شارك الإعلان": {
"en": "Share this listing",
"zh": "分享这条广告",
"ja": "この広告を共有",
"ko": "이 광고 공유",
"fr": "Partager l'annonce",
"es": "Compartir el anuncio",
"de": "Inserat teilen",
"it": "Condividi l'annuncio",
"pt": "Compartilhar o anúncio",
"ru": "Поделиться объявлением",
"tr": "İlanı paylaş",
"hi": "लिस्टिंग साझा करें",
"ur": "اشتہار شیئر کریں",
"bn": "বিজ্ঞাপন শেয়ার করুন",
"tl": "Ibahagi ang listing",
"id": "Bagikan iklan"
},
"اتنسخ اللينك": {
"en": "Link copied",
"zh": "链接已复制",
"ja": "リンクをコピーしました",
"ko": "링크가 복사되었습니다",
"fr": "Lien copié",
"es": "Enlace copiado",
"de": "Link kopiert",
"it": "Link copiato",
"pt": "Link copiado",
"ru": "Ссылка скопирована",
"tr": "Bağlantı kopyalandı",
"hi": "लिंक कॉपी हो गया",
"ur": "لنک کاپی ہو گیا",
"bn": "লিংক কপি হয়েছে",
"tl": "Nakopya ang link",
"id": "Tautan disalin"
},
"كل إعلانات البايع": {
"en": "All listings from this seller",
"zh": "该卖家的全部广告",
"ja": "この出品者の広告すべて",
"ko": "이 판매자의 광고 전체",
"fr": "Toutes les annonces de ce vendeur",
"es": "Todos los anuncios de este vendedor",
"de": "Alle Inserate dieses Verkäufers",
"it": "Tutti gli annunci di questo venditore",
"pt": "Todos os anúncios deste vendedor",
"ru": "Все объявления продавца",
"tr": "Bu satıcının tüm ilanları",
"hi": "इस विक्रेता की सभी लिस्टिंग",
"ur": "اس بیچنے والے کے تمام اشتہارات",
"bn": "এই বিক্রেতার সব বিজ্ঞাপন",
"tl": "Lahat ng listing ng nagbebenta",
"id": "Semua iklan penjual ini"
},
"إعلانات مشابهة": {
"en": "Similar listings",
"zh": "类似广告",
"ja": "似ている広告",
"ko": "비슷한 광고",
"fr": "Annonces similaires",
"es": "Anuncios similares",
"de": "Ähnliche Inserate",
"it": "Annunci simili",
"pt": "Anúncios semelhantes",
"ru": "Похожие объявления",
"tr": "Benzer ilanlar",
"hi": "मिलती-जुलती लिस्टिंग",
"ur": "ملتے جلتے اشتہارات",
"bn": "একই ধরনের বিজ্ঞাপন",
"tl": "Katulad na listing",
"id": "Iklan serupa"
},
"نصايح سريعة قبل ما تنشر": {
"en": "Quick tips before you post",
"zh": "发布前的快速提示",
"ja": "投稿前のヒント",
"ko": "올리기 전 빠른 팁"
},
"صوّر الحاجة في النور النهار، مش في جراج مظلم.": {
"en": "Photograph it in daylight, not in a dark garage.",
"zh": "在白天拍照，不要在地下车库。",
"ja": "暗いガレージではなく昼光で撮る。",
"ko": "어두운 주차장이 아니라 낮에 촬영하세요."
},
"اكتب الموديل والسنة أو المقاس بالظبط.": {
"en": "Write the exact model and year, or the exact size.",
"zh": "写清型号和年份，或准确尺寸。",
"ja": "型番と年式、または正確なサイズを書く。",
"ko": "모델과 연식 또는 정확한 치수를 쓰세요."
},
"قول الحالة بصراحة، واذكر أي عيب.": {
"en": "State the condition honestly, and name any fault.",
"zh": "如实说明状况，指出任何瑕疵。",
"ja": "状態を正直に、傷や不具合も書く。",
"ko": "상태를 솔직히 쓰고 흠도 밝히세요."
},
"وضّح لو السعر قابل للتفاوض.": {
"en": "Say whether the price is negotiable.",
"zh": "说明价格是否可议。",
"ja": "価格が相談可かどうかを書く。",
"ko": "가격 협의 가능 여부를 밝히세요."
},
"ما تطلبش عربون قبل المقابلة، وما تدفعش قبل المعاينة.": {
"en": "Do not ask for a deposit before meeting, and do not pay before you inspect.",
"zh": "见面之前不要定金，验货之前不要付款。",
"ja": "会う前の手付金は求めず、確認前の支払いはしない。",
"ko": "만나기 전 예약금을 요구하지 말고, 확인 전 결제하지 마세요."
}
};
    var META = {
        ko: {
            title: 'Global Market — 사고파는 장터',
            desc: '전 세계에서 사고파세요: 무료로 광고를 올리고, 구매자가 직접 연락합니다. 사이트 결제 없음, 수수료 없음.',
            locale: 'ko_KR'
        },
        ja: {
            title: 'Global Market — 売買マーケット',
            desc: '世界で売買: 無料で出品、買い手が直接連絡。サイトでの支払いなし、手数料なし。',
            locale: 'ja_JP'
        },
        ar: {
            title: 'Global Market — سوق للبيع والشراء',
            desc: 'بيع وشراء في العالم كله: انشر إعلانك مجانًا، المشتري يلاقيه ويتكلم معاك مباشرة. لا دفع على الموقع ولا عمولة.',
            locale: 'ar_AR'
        },
        en: {
            title: 'Global Market — buy and sell, free to post',
            desc: 'Buy and sell worldwide: post your listing free, buyers contact you directly. No payment on the site and no commission.',
            locale: 'en_US'
        },
        zh: {
            title: 'Global Market — 免费发布，买卖自由',
            desc: '全球买卖：免费发布商品，买家直接联系你。网站不处理付款，也不收取佣金。',
            locale: 'zh_CN'
        },
        fr: {
            title: 'Global Market — vendre et acheter, publier gratuitement',
            desc: "Achetez et vendez : publiez votre annonce gratuitement, les acheteurs vous contactent directement. Aucun paiement sur le site et aucune commission.",
            locale: 'fr_FR'
        },
        es: {
            title: 'Global Market — compra y vende, publicar es gratis',
            desc: 'Compra y vende: publica tu anuncio gratis y los compradores te contactan directamente. Sin pagos en el sitio y sin comisión.',
            locale: 'es_ES'
        },
        de: {
            title: 'Global Market — kaufen und verkaufen, Inserate kostenlos',
            desc: 'Kaufen und verkaufen: Inserat kostenlos aufgeben, Käufer melden sich direkt bei dir. Keine Zahlung über die Seite und keine Provision.',
            locale: 'de_DE'
        },
        it: {
            title: 'Global Market — compra e vendi, pubblicare è gratis',
            desc: "Compra e vendi: pubblica il tuo annuncio gratis, gli acquirenti ti contattano direttamente. Nessun pagamento sul sito e nessuna commissione.",
            locale: 'it_IT'
        },
        pt: {
            title: 'Global Market — compre e venda, anunciar é grátis',
            desc: 'Compre e venda: publique o seu anúncio grátis e os compradores falam diretamente consigo. Sem pagamentos no site e sem comissão.',
            locale: 'pt_BR'
        },
        ru: {
            title: 'Global Market — покупайте и продавайте, объявления бесплатны',
            desc: 'Покупайте и продавайте: разместите объявление бесплатно, покупатели свяжутся с вами напрямую. На сайте нет оплаты и нет комиссии.',
            locale: 'ru_RU'
        },
        tr: {
            title: 'Global Market — al ve sat, ilan vermek ücretsiz',
            desc: 'Al ve sat: ilanını ücretsiz ver, alıcılar seninle doğrudan iletişime geçsin. Sitede ödeme yok, komisyon yok.',
            locale: 'tr_TR'
        },
        hi: {
            title: 'Global Market — खरीदें और बेचें, विज्ञापन मुफ़्त',
            desc: 'खरीदें और बेचें: अपना विज्ञापन मुफ़्त डालें, खरीदार सीधे आपसे संपर्क करते हैं। साइट पर कोई भुगतान नहीं और कोई कमीशन नहीं।',
            locale: 'hi_IN'
        },
        ur: {
            title: 'Global Market — خریدیں اور بیچیں، اشتہار مفت',
            desc: 'خریدیں اور بیچیں: اپنا اشتہار مفت لگائیں، خریدار سیدھا آپ سے رابطہ کرتے ہیں۔ سائٹ پر کوئی ادائیگی نہیں اور کوئی کمیشن نہیں۔',
            locale: 'ur_PK'
        },
        bn: {
            title: 'Global Market — কিনুন ও বিক্রি করুন, বিজ্ঞাপন ফ্রি',
            desc: 'কিনুন ও বিক্রি করুন: আপনার বিজ্ঞাপন ফ্রি দিন, ক্রেতারা সরাসরি আপনার সঙ্গে যোগাযোগ করবেন। সাইটে কোনো পেমেন্ট নেই, কোনো কমিশন নেই।',
            locale: 'bn_BD'
        },
        tl: {
            title: 'Global Market — bumili at magbenta, libre ang pag-post',
            desc: 'Bumili at magbenta: i-post nang libre ang listing mo, direktang kokontakin ka ng mga buyer. Walang bayad sa site at walang komisyon.',
            locale: 'fil_PH'
        },
        id: {
            title: 'Global Market — jual beli, pasang iklan gratis',
            desc: 'Jual beli: pasang iklan Anda gratis, pembeli menghubungi Anda langsung. Tidak ada pembayaran di situs dan tanpa komisi.',
            locale: 'id_ID'
        }
    };
    var LANG_LABEL = {
        ar: 'العربية', en: 'English', fr: 'Français', es: 'Español', de: 'Deutsch',
        it: 'Italiano', pt: 'Português', ru: 'Русский', tr: 'Türkçe', hi: 'हिन्दी',
        ur: 'اردو', bn: 'বাংলা', tl: 'Tagalog', id: 'Bahasa Indonesia', zh: '中文', ko: '한국어', ja: '日本語'
    };
    /* Languages whose noun for "listing" changes with the number. */
    var COUNT_FORMS = {
        ru: { one: 'объявление', few: 'объявления', many: 'объявлений' }
    };

    function t(text) {
        if (LANG === 'ar') return text;
        var row = I18N[text];
        if (row && row[LANG] != null) return row[LANG];
        var trimmed = String(text).trim();
        row = I18N[trimmed];
        if (row && row[LANG] != null) return row[LANG];
        return text;
    }

    function readLang() {
        try {
            var fromUrl = new URLSearchParams(window.location.search).get('lang');
            if (fromUrl && LANGS.indexOf(fromUrl) !== -1) {
                try { window.localStorage.setItem(LANG_KEY, fromUrl); } catch (e) {}
                return fromUrl;
            }
        } catch (e) {}
        try {
            var saved = window.localStorage.getItem(LANG_KEY);
            if (saved && LANGS.indexOf(saved) !== -1) return saved;
        } catch (e) {}
        try {
            if (/\.surge\.sh$/i.test(window.location.hostname)) {
                var pref = (navigator.languages && navigator.languages[0]) || navigator.language || '';
                if (/^zh\b|^zh[-_]/i.test(pref)) return 'zh';
            }
        } catch (e) {}
        return 'ar';
    }

    /* A page that shipped its own title and description keeps them: the category,
       guide and wanted pages are written per page, and the generic site title
       must not overwrite them once the app boots. */
    var PAGE_TITLE = document.title;
    var PAGE_DESC = (document.querySelector('meta[name="description"]') || {}).content || '';
    function pageOwnsTitle() {
        return !!PAGE_TITLE && PAGE_TITLE !== META.ar.title && PAGE_TITLE !== META.en.title;
    }
    function pageOwnsDesc() {
        return !!PAGE_DESC && PAGE_DESC !== META.ar.desc && PAGE_DESC !== META.en.desc;
    }
    function applyMeta() {
        var meta = META[LANG] || META.ar;
        if (!pageOwnsTitle()) document.title = meta.title;
        var pairs = [
            ['meta[name="description"]', meta.desc, pageOwnsDesc()],
            ['meta[property="og:title"]', meta.title, pageOwnsTitle()],
            ['meta[property="og:description"]', meta.desc, pageOwnsDesc()],
            ['meta[property="og:locale"]', meta.locale, false],
            ['meta[name="twitter:title"]', meta.title, pageOwnsTitle()],
            ['meta[name="twitter:description"]', meta.desc, pageOwnsDesc()]
        ];
        pairs.forEach(function (pair) {
            if (pair[2]) return;
            var node = document.querySelector(pair[0]);
            if (node) node.setAttribute('content', pair[1]);
        });
        var ld = document.querySelector('script[type="application/ld+json"]');
        if (ld) {
            try {
                var data = JSON.parse(ld.textContent);
                (data['@graph'] || []).forEach(function (item) {
                    if (item['@type'] === 'WebSite') {
                        item.description = meta.desc;
                        item.inLanguage = LANG === 'ar' ? ['ar', 'en', 'zh-Hans'] : [LANG === 'zh' ? 'zh-Hans' : LANG, 'ar', 'en'];
                    }
                });
                ld.textContent = JSON.stringify(data, null, 2);
            } catch (e) {}
        }
    }

    function translateStaticDom() {
        var skip = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1 };
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        var nodes = [], node;
        while ((node = walker.nextNode())) nodes.push(node);
        nodes.forEach(function (item) {
            var parent = item.parentNode;
            if (!parent || skip[parent.nodeName]) return;
            if (parent.closest && parent.closest('#lang-switch')) return;
            var raw = item.nodeValue;
            if (!raw) return;
            if (item.__gmAr == null) {
                if (!/[\u0600-\u06FF]/.test(raw)) return;
                item.__gmAr = raw;
            }
            var src = item.__gmAr;
            var core = src.trim();
            if (!core) return;
            var lead = src.slice(0, src.indexOf(core));
            var trail = src.slice(src.indexOf(core) + core.length);
            item.nodeValue = lead + t(core) + trail;
        });
        ['placeholder', 'title', 'aria-label'].forEach(function (attr) {
            Array.prototype.forEach.call(document.querySelectorAll('[' + attr + ']'), function (node) {
                var raw = node.getAttribute(attr);
                if (!raw) return;
                if (!node.__gmAttr) node.__gmAttr = {};
                if (node.__gmAttr[attr] == null) {
                    if (!/[\u0600-\u06FF]/.test(raw)) return;
                    node.__gmAttr[attr] = raw;
                }
                node.setAttribute(attr, t(node.__gmAttr[attr]));
            });
        });
    }

    function renderLangSwitch() {
        var host = el('lang-switch');
        if (!host) return;
        host.textContent = '';
        var picker = document.createElement('select');
        picker.className = 'lang-select';
        picker.id = 'lang-picker';
        picker.setAttribute('aria-label', 'اللغة / Language');
        LANGS.forEach(function (code) {
            var option = document.createElement('option');
            option.value = code;
            option.textContent = LANG_LABEL[code];
            option.setAttribute('lang', HTML_LANG[code] || code);
            if (code === LANG) option.selected = true;
            picker.appendChild(option);
        });
        picker.addEventListener('change', function () {
            var code = picker.value;
            if (code === LANG) return;
            var alt = '';
            try {
                if (code === 'en') alt = document.body.getAttribute('data-gm-en') || '';
                if (code === 'ar') alt = document.body.getAttribute('data-gm-ar') || '';
            } catch (e) {}
            if (alt) { window.location.href = alt; return; }
            LANG = code;
            try { window.localStorage.setItem(LANG_KEY, code); } catch (e) {}
            applyLang();
        });
        host.appendChild(picker);
    }

    function applyLang() {
        var html = document.documentElement;
        html.setAttribute('lang', HTML_LANG[LANG] || LANG);
        html.setAttribute('dir', RTL_LANGS.indexOf(LANG) !== -1 ? 'rtl' : 'ltr');
        applyMeta();
        renderLangSwitch();
        renderAuthBar();
        renderCats();
        renderPostCats();
        renderAll();
        if (state.view === 'account') renderAccount();
        translateStaticDom();
    }


    /* ---------- sample (demo) listings ----------
       Everything a visitor can mistake for a real offer lives in SAMPLE_LISTINGS.
       To remove every sample listing in one go: set SEED_SAMPLES = false (or delete
       SAMPLE_LISTINGS). Nothing else on the site depends on them. */
    var SEED_SAMPLES = true;
    var SAMPLE_LISTINGS = [
        {
            id: 'sample-phone', sample: true, category: 'mobiles', photo: 'samples/phone.jpg',
            price: '3,200 ج.م',
            title: { ar: 'آيفون 13، 128 جيجا، مستعمل', en: 'iPhone 13, 128GB, used', zh: 'iPhone 13，128GB，二手', ja: 'iPhone 13、128GB、中古', ko: 'iPhone 13, 128GB, 중고'},
            desc: {
                ar: 'مستعمل سنة، البطارية 89%، مع الكرتونة والشاحن. الشاشة سليمة.',
                en: 'Used for a year, battery at 89%, box and charger included. Screen is clean.',
                zh: '使用一年，电池 89%，含原包装和充电器，屏幕完好。', ja: '1年使用、バッテリー89%、箱と充電器付き。画面はきれいです。', ko: '1년 사용, 배터리 89%, 박스와 충전기 포함. 화면 깨끗합니다.'},
            city: { ar: 'القاهرة', en: 'Cairo', zh: '开罗' },
            country: { ar: 'مصر', en: 'Egypt', zh: '埃及' }
        },
        {
            id: 'sample-car', sample: true, category: 'cars', photo: 'samples/car.jpg',
            price: '55,000 ج.م',
            title: { ar: 'تويوتا كورولا 2015، أوتوماتيك', en: 'Toyota Corolla 2015, automatic', zh: '丰田卡罗拉 2015，自动挡', ja: 'トヨタ カローラ 2015、AT', ko: '토요타 코롤라 2015, 자동'},
            desc: {
                ar: 'ماشية 140 ألف كم، صيانة دورية، تكييف شغال، مفيش حوادث.',
                en: '140,000 km, serviced regularly, working air conditioning, no accidents.',
                zh: '行驶 14 万公里，定期保养，空调正常，无事故。', ja: '走行14万km、定期整備済み、エアコン動作、事故歴なし。', ko: '주행 14만km, 정기 정비, 에어컨 작동, 사고 없음.'},
            city: { ar: 'القاهرة', en: 'Cairo', zh: '开罗' },
            country: { ar: 'مصر', en: 'Egypt', zh: '埃及' }
        },
        {
            id: 'sample-laptop', sample: true, category: 'electronics', photo: 'samples/laptop.jpg',
            price: '2,400 ج.م',
            title: { ar: 'لابتوب لينوفو 14 بوصة، i5', en: 'Lenovo laptop 14 inch, i5', zh: '联想笔记本 14 英寸，i5', ja: 'Lenovo ノートPC 14インチ、i5', ko: 'Lenovo 노트북 14인치, i5'},
            desc: {
                ar: 'رام 8 جيجا، هارد 256 SSD، بطارية بتقعد 5 ساعات، مع الشاحن.',
                en: '8GB RAM, 256GB SSD, battery lasts about 5 hours, charger included.',
                zh: '8GB 内存，256GB 固态硬盘，续航约 5 小时，含充电器。', ja: 'メモリ8GB、SSD 256GB、バッテリー約5時間、充電器付き。', ko: '램 8GB, SSD 256GB, 배터리 약 5시간, 충전기 포함.'},
            city: { ar: 'الإسكندرية', en: 'Alexandria', zh: '亚历山大' },
            country: { ar: 'مصر', en: 'Egypt', zh: '埃及' }
        },
        {
            id: 'sample-jacket', sample: true, category: 'clothing', photo: 'samples/jacket.jpg',
            price: '120 ج.م',
            title: { ar: 'جاكيت شتوي رجالي، مقاس L', en: "Men's winter jacket, size L", zh: '男士冬季外套，L 码', ja: 'メンズ ウィンタージャケット、L', ko: '남성 겨울 재킷, L'},
            desc: {
                ar: 'لبس مرة واحدة، لون كحلي، دافي ومقاوم للمية.',
                en: 'Worn once, navy blue, warm and water resistant.',
                zh: '只穿过一次，藏青色，保暖防泼水。', ja: '一度だけ着用、ネイビー、暖かく撥水性あり。', ko: '한 번 착용, 네이비, 따뜻하고 생활 방수.'},
            city: { ar: 'القاهرة', en: 'Cairo', zh: '开罗' },
            country: { ar: 'مصر', en: 'Egypt', zh: '埃及' }
        },
        {
            id: 'sample-sofa', sample: true, category: 'furniture', photo: 'samples/sofa.jpg',
            price: '1,800 ج.م',
            title: { ar: 'كنبة 3 مقاعد، قماش بيج', en: 'Three seat sofa, beige fabric', zh: '三人布艺沙发，米色', ja: '3人掛けソファ、ベージュ生地', ko: '3인용 소파, 베이지 패브릭'},
            desc: {
                ar: 'حالة ممتازة، مقاس 210 سم، مفيش أي خدوش.',
                en: 'Excellent condition, 210 cm wide, no scratches.',
                zh: '状况良好，宽 210 厘米，无划痕。', ja: '状態良好、幅210cm、傷なし。', ko: '상태 좋음, 폭 210cm, 흠집 없음.'},
            city: { ar: 'المنصورة', en: 'Mansoura', zh: '曼苏拉' },
            country: { ar: 'مصر', en: 'Egypt', zh: '埃及' }
        },
        {
            id: 'sample-gift', sample: true, category: 'gifts', photo: 'samples/gift.jpg',
            price: '150 ج.م',
            title: { ar: 'بوكس هدية مع ورد', en: 'Gift box with flowers', zh: '礼盒配鲜花', ja: '花付きギフトボックス', ko: '꽃과 함께하는 선물 상자'},
            desc: {
                ar: 'بوكس شوكولاتة وبطاقة تهنئة مع بوكيه ورد صغير.',
                en: 'Chocolate box and a greeting card with a small bouquet.',
                zh: '巧克力礼盒和贺卡，附小束鲜花。', ja: 'チョコレートとグリーティングカード、小さな花束付き。', ko: '초콜릿 상자와 카드, 작은 꽃다발 포함.'},
            city: { ar: 'الإسكندرية', en: 'Alexandria', zh: '亚历山大' },
            country: { ar: 'مصر', en: 'Egypt', zh: '埃及' }
        },
        {
            id: 'sample-bike', sample: true, category: 'sports', photo: 'samples/bike.jpg',
            price: '900 ج.م',
            title: { ar: 'عجلة جبلية 26 بوصة', en: 'Mountain bike, 26 inch', zh: '26 英寸山地自行车', ja: 'マウンテンバイク 26インチ', ko: '산악 자전거 26인치'},
            desc: {
                ar: '21 سرعة، فرامل شغالة، الكاوتش جديد.',
                en: '21 speeds, working brakes, new tyres.',
                zh: '21 速，刹车正常，新轮胎。', ja: '21段変速、ブレーキ良好、タイヤ新品。', ko: '21단, 브레이크 정상, 타이어 새것.'},
            city: { ar: 'القاهرة', en: 'Cairo', zh: '开罗' },
            country: { ar: 'مصر', en: 'Egypt', zh: '埃及' }
        },
        {
            id: 'sample-books', sample: true, category: 'books', photo: 'samples/books.jpg',
            price: '60 ج.م',
            title: { ar: 'مجموعة كتب مستعملة', en: 'Bundle of used books', zh: '二手图书一套', ja: '中古本まとめ売り', ko: '중고 도서 묶음'},
            desc: {
                ar: '6 كتب متنوعة، حالة كويسة، للبيع مع بعض.',
                en: 'Six mixed books in good condition, sold together.',
                zh: '六本不同类型的书，状况良好，一起出售。', ja: '6冊セット、状態良好、まとめて販売。', ko: '상태 좋은 책 6권, 함께 판매.'},
            city: { ar: 'الإسكندرية', en: 'Alexandria', zh: '亚历山大' },
            country: { ar: 'مصر', en: 'Egypt', zh: '埃及' }
        }
    ];

    function pick(value) {
        if (value == null) return '';
        if (typeof value === 'string') return value;
        if (LANG !== 'ar') {
            var row = I18N[value.ar];
            if (row && row[LANG]) return row[LANG];
        }
        return value[LANG] || value.en || value.ar || '';
    }

    function sampleRows() { return SEED_SAMPLES ? SAMPLE_LISTINGS : []; }

    var CATEGORIES = [
        { id: 'all', ar: t('كل الفئات'), en: 'All categories' },
        { id: 'mobiles', ar: t('موبايلات وتابلت'), en: 'Mobiles and Tablets' },
        { id: 'cars', ar: t('عربيات ومركبات'), en: 'Cars and Vehicles' },
        { id: 'electronics', ar: t('إلكترونيات'), en: 'Electronics' },
        { id: 'clothing', ar: t('ملابس وموضة'), en: 'Clothing and Fashion' },
        { id: 'gifts', ar: t('هدايا'), en: 'Gifts' },
        { id: 'furniture', ar: t('أثاث ومفروشات'), en: 'Furniture and Home' },
        { id: 'appliances', ar: t('أجهزة منزلية'), en: 'Home Appliances' },
        { id: 'property', ar: t('عقارات'), en: 'Property' },
        { id: 'tools', ar: t('عدد ومعدات'), en: 'Tools and Equipment' },
        { id: 'sports', ar: t('رياضة ولياقة'), en: 'Sports and Fitness' },
        { id: 'kids', ar: t('أطفال ومستلزمات بيبي'), en: 'Kids and Baby' },
        { id: 'books', ar: t('كتب'), en: 'Books' },
        { id: 'animals', ar: t('حيوانات وطيور'), en: 'Animals and Pets' },
        { id: 'services', ar: t('خدمات'), en: 'Services' },
        { id: 'other', ar: t('أخرى'), en: 'Other' }
    ];

    var COUNTRIES = ['Egypt', 'China', 'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia', 'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czechia', 'DR Congo', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'];

    function bootParam(name) {
        try {
            var match = new RegExp('[?&]' + name + '=([a-z]+)').exec(window.location.search || '');
            return match ? match[1] : '';
        } catch (e) { return ''; }
    }
    var BOOT_CAT = (function () {
        try {
            var c = document.body.getAttribute('data-gm-cat') || bootParam('cat');
            return /^[a-z]+$/.test(c) ? c : 'all';
        } catch (e) { return 'all'; }
    })();
    /* wanted.html opens the board on مطلوب; ?kind=wanted does the same anywhere. */
    var BOOT_KIND = (function () {
        try {
            var k = document.body.getAttribute('data-gm-kind') || bootParam('kind');
            return k === 'wanted' ? 'wanted' : 'offer';
        } catch (e) { return 'offer'; }
    })();

    var state = {
        view: 'browse',
        query: '',
        seller: '',
        cat: BOOT_CAT,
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
        sort: 'new',
        attrs: {},
        kind: BOOT_KIND,
        form: { category: '', country: '', photo: null, kind: 'offer' }
    };

    var PAGE_LANG = (function () {
        try {
            var l = document.body.getAttribute('data-gm-lang') || '';
            return LANGS.indexOf(l) !== -1 ? l : '';
        } catch (e) { return ''; }
    })();
    LANG = PAGE_LANG || readLang();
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
                ? t('اللينك ده انتهت صلاحيته أو اتستخدم قبل كده. اطلب لينك جديد من تحت.')
                : t('اللينك مش شغال. جرّب تاني، أو اطلب لينك جديد من تحت.');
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
                if (!response.ok) throw new Error(payload.msg || payload.message || t('تعذّر تغيير كلمة السر.'));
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
                        attrs: row.attrs || {},
                        kind: row.kind || 'offer',
                        createdAt: new Date(row.created_at).getTime(),
                        featuredUntil: row.featured_until ? new Date(row.featured_until).getTime() : 0
                    };
                });
                state.loading = false;
                state.error = '';
            })
            .catch(function (error) {
                state.loading = false;
                state.error = t('معرفناش نحمّل الإعلانات. اتأكد من الاتصال وجرّب تاني.');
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
        for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return t(CATEGORIES[i].ar);
        return t('أخرى');
    }

    function fillChip(chip, item) {
        var label = document.createElement('span');
        label.className = 'chip-ar';
        label.textContent = t(item.ar);
        chip.appendChild(label);
    }

    function countText(n) {
        if (n === 0) return t('مفيش إعلانات');
        if (COUNT_FORMS[LANG]) {
            var forms = COUNT_FORMS[LANG];
            var m10 = n % 10, m100 = n % 100;
            var form = forms.many;
            if (m10 === 1 && m100 !== 11) form = forms.one;
            else if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) form = forms.few;
            return n + ' ' + form;
        }
        if (n === 1) return t('إعلان واحد');
        if (n === 2) return t('إعلانين');
        if (n <= 10) return n + t(' إعلانات');
        return n + t(' إعلان');
    }

    function priceText(listing) {
        if (!listing.price) return t('السعر على السؤال');
        if (LANG === 'ar') return listing.price;
        return String(listing.price).replace(/\s*ج\.م/g, ' EGP');
    }

    function timeAgo(ts) {
        var diff = Math.max(0, Date.now() - ts);
        var hours = Math.floor(diff / 3600000);
        if (hours < 1) return t('دلوقتي');
        if (hours < 24) return t('قبل ') + hours + t(' ساعة');
        var days = Math.floor(hours / 24);
        if (days === 1) return t('امبارح');
        if (days < 14) return t('قبل ') + days + t(' يوم');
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
            img.alt = pick(listing.title);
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
        title.textContent = pick(listing.title);
        var price = document.createElement('span');
        price.className = 'card-price';
        price.textContent = priceText(listing);
        var meta = document.createElement('span');
        meta.className = 'card-meta';
        var metaParts = [];
        if (pick(listing.city)) metaParts.push(pick(listing.city));
        if (pick(listing.country)) metaParts.push(pick(listing.country));
        if (!listing.sample) metaParts.push(timeAgo(listing.createdAt));
        meta.textContent = metaParts.join(' · ');
        body.appendChild(title);
        body.appendChild(price);
        body.appendChild(meta);

        card.appendChild(photo);
        card.appendChild(body);
        if ((listing.kind || 'offer') === 'wanted') {
            var wbadge = document.createElement('span');
            wbadge.className = 'card-badge card-wanted';
            wbadge.textContent = t('مطلوب');
            card.appendChild(wbadge);
        } else if (listing.sample) {
            var badge = document.createElement('span');
            badge.className = 'card-badge';
            badge.textContent = t('إعلان تجريبي');
            card.appendChild(badge);
        } else if (listing.owner_listing) {
            var obadge = document.createElement('span');
            obadge.className = 'card-badge card-owner';
            obadge.textContent = t('من أعمال المنصة');
            card.appendChild(obadge);
        } else if (isFeatured(listing)) {
            var fbadge = document.createElement('span');
            fbadge.className = 'card-badge card-featured';
            fbadge.textContent = t('مميز');
            card.appendChild(fbadge);
            if (listing.featuredUntil - Date.now() < 2 * 86400000) {
                var left = document.createElement('span');
                left.className = 'card-featured-left';
                var d = new Date(listing.featuredUntil);
                left.textContent = t('مميز لحد ') + d.getDate() + '/' + (d.getMonth() + 1);
                card.appendChild(left);
            }
        }
        return card;
    }

    function fillCountrySelect(select, withAll, value) {
        select.textContent = '';
        if (withAll) {
            var all = document.createElement('option');
            all.value = 'all';
            all.textContent = t('كل الدول');
            select.appendChild(all);
        } else {
            var choose = document.createElement('option');
            choose.value = '';
            choose.textContent = t('اختار الدولة');
            select.appendChild(choose);
        }
        COUNTRIES.forEach(function (name) {
            var option = document.createElement('option');
            option.value = name;
            option.textContent = name === 'Egypt' ? t('مصر') : (name === 'China' ? t('الصين') : name);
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
                state.attrs = {};
                renderCats();
                renderBrowse();
            });
            host.appendChild(chip);
        });
    }

    function isFeatured(listing) {
        return !listing.sample && listing.featuredUntil > Date.now();
    }

    function featuredFirst(rows) {
        return rows.slice().sort(function (a, b) {
            var fa = isFeatured(a) ? 1 : 0, fb = isFeatured(b) ? 1 : 0;
            if (fa !== fb) return fb - fa;
            return (b.createdAt || 0) - (a.createdAt || 0);
        });
    }


    /* Arabic-aware search: unify alef/hamza forms, ta marbuta, ya/alef maqsura,
       strip diacritics and the definite article, so موبايل / موبيل / تليفون all match. */
    function normAr(input) {
        var v = String(input == null ? '' : input).toLowerCase();
        try { v = v.normalize('NFKD'); } catch (e) {}
        v = v.replace(/[\u064B-\u0652\u0670\u06D6-\u06ED]/g, '');
        v = v.replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627');
        v = v.replace(/\u0649/g, '\u064A').replace(/\u0626/g, '\u064A').replace(/\u0624/g, '\u0648');
        v = v.replace(/\u0629/g, '\u0647').replace(/\u0640/g, '');
        v = v.replace(/(^|\s)ال/g, '$1').replace(/\s+/g, ' ');
        return v.trim();
    }
    /* Consonant skeleton: drops the long vowels and weak letters people spell
       differently (موبايل / موبيل), so both reduce to the same shape. */
    function skel(v) {
        return String(v || '').replace(/[\u0627\u0648\u064A\u0649\u0647\u0621\u0623\u0625\u0622\s]+/g, '');
    }
    /* Everyday synonyms Egyptian buyers actually type. */
    var SEARCH_SYNONYMS = {
        '\u0645\u0648\u0628\u0627\u064A\u0644': ['\u0645\u0648\u0628\u064A\u0644', '\u062A\u0644\u064A\u0641\u0648\u0646', '\u0647\u0627\u062A\u0641', '\u0633\u0645\u0627\u0631\u062A', '\u0627\u064A\u0641\u0648\u0646'],
        '\u0639\u0631\u0628\u064A\u0647': ['\u0639\u0631\u0628\u064A\u0629', '\u0633\u064A\u0627\u0631\u0629', '\u0633\u064A\u0627\u0631\u0647'],
        '\u0634\u0642\u0647': ['\u0634\u0642\u0629', '\u0639\u0642\u0627\u0631'],
        '\u062A\u0644\u0641\u0648\u0646': ['\u0645\u0648\u0628\u0627\u064A\u0644', '\u0647\u0627\u062A\u0641']
    };
    function tokenMatches(token, hay, haySkel, hayWords) {
        if (hay.indexOf(token) !== -1) return true;
        var ts = skel(token);
        if (ts.length >= 3 && hayWords && hayWords.indexOf(ts) !== -1) return true;
        var alts = SEARCH_SYNONYMS[token];
        if (alts) {
            for (var i = 0; i < alts.length; i++) {
                var alt = normAr(alts[i]);
                if (hay.indexOf(alt) !== -1) return true;
                var as = skel(alt);
                if (as.length >= 3 && haySkel.indexOf(as) !== -1) return true;
            }
        }
        return false;
    }
    function searchHay(listing) {
        var parts = [pick(listing.title), pick(listing.desc), pick(listing.city), pick(listing.country),
                     categoryLabel(listing.category), attrHay(listing)];
        return normAr(parts.join(' '));
    }

    /* Category fields. A buyer filters on these; the post form asks for them as
       soon as a category is picked. Stored in listings.attrs as {key: value}. */
    var COND = [['new', 'جديد', 'New'], ['like_new', 'زي الجديد', 'Like new'], ['used', 'مستعمل', 'Used']];
    var CAT_ATTRS = {
        mobiles: [
            ['brand', 'الماركة', 'Brand', [['iphone', 'آيفون', 'iPhone'], ['samsung', 'سامسونج', 'Samsung'], ['xiaomi', 'شاومي', 'Xiaomi'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND],
            ['storage', 'المساحة', 'Storage', [['64', '64 جيجا', '64GB'], ['128', '128 جيجا', '128GB'], ['256', '256 جيجا أو أكتر', '256GB+']]]
        ],
        cars: [
            ['brand', 'الماركة', 'Make', [['toyota', 'تويوتا', 'Toyota'], ['nissan', 'نيسان', 'Nissan'], ['hyundai', 'هيونداي', 'Hyundai'], ['kia', 'كيا', 'Kia'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND],
            ['fuel', 'الوقود', 'Fuel', [['petrol', 'بنزين', 'Petrol'], ['diesel', 'ديزل', 'Diesel'], ['hybrid', 'هايبرد', 'Hybrid'], ['electric', 'كهربا', 'Electric']]],
            ['year', 'سنة الصنع', 'Year', [['2020', '2020 أو أحدث', '2020 or newer'], ['2015', '2015–2019', '2015–2019'], ['2010', '2010–2014', '2010–2014'], ['older', 'أقدم من كده', 'Older']]]
        ],
        electronics: [
            ['type', 'النوع', 'Type', [['laptop', 'لابتوب', 'Laptop'], ['screen', 'شاشة أو تلفزيون', 'Screen or TV'], ['audio', 'سماعات وصوت', 'Audio'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND]
        ],
        clothing: [
            ['size', 'المقاس', 'Size', [['s', 'S', 'S'], ['m', 'M', 'M'], ['l', 'L', 'L'], ['xl', 'XL أو أكبر', 'XL or bigger'], ['other', 'مقاس تاني', 'Other size']]],
            ['condition', 'الحالة', 'Condition', COND]
        ],
        gifts: [
            ['type', 'النوع', 'Type', [['jewellery', 'مجوهرات', 'Jewellery'], ['watches', 'ساعات', 'Watches'], ['collectible', 'تحف ومقتنيات', 'Collectibles'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND]
        ],
        furniture: [
            ['type', 'النوع', 'Type', [['wardrobe', 'دولاب أو وحدة', 'Wardrobe or unit'], ['bed', 'سرير', 'Bed'], ['kitchen', 'مطبخ', 'Kitchen'], ['sofa', 'كنب أو مجلس', 'Sofa'], ['other', 'أخرى', 'Other']]],
            ['material', 'الخامة', 'Material', [['wood', 'خشب', 'Wood'], ['mdf', 'MDF', 'MDF'], ['aluminium', 'ألومنيوم', 'Aluminium'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND]
        ],
        appliances: [
            ['type', 'النوع', 'Type', [['fridge', 'تلاجة', 'Fridge'], ['washer', 'غسالة', 'Washer'], ['ac', 'تكييف', 'Air conditioner'], ['cooker', 'بوتاجاز', 'Cooker'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND]
        ],
        property: [
            ['deal', 'إيجار ولا بيع', 'Rent or sale', [['rent', 'إيجار', 'Rent'], ['sale', 'بيع', 'Sale']]],
            ['rooms', 'عدد الأوض', 'Rooms', [['1', 'أوضة', '1'], ['2', 'أوضتين', '2'], ['3', '3 أوض', '3'], ['4', '4 أوض أو أكتر', '4+']]]
        ],
        tools: [
            ['type', 'النوع', 'Type', [['power', 'عدد كهربائية', 'Power tools'], ['hand', 'عدد يدوية', 'Hand tools'], ['workshop', 'معدات ورشة', 'Workshop kit'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND]
        ],
        sports: [
            ['type', 'النوع', 'Type', [['bike', 'عجلة', 'Bicycle'], ['gym', 'أجهزة تمرين', 'Gym equipment'], ['wear', 'ملابس وأحذية رياضية', 'Sportswear'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND]
        ],
        kids: [
            ['type', 'النوع', 'Type', [['toys', 'ألعاب', 'Toys'], ['stroller', 'عربية بيبي', 'Stroller'], ['desk', 'مكتب دراسة', 'Study desk'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND]
        ],
        books: [
            ['type', 'النوع', 'Type', [['study', 'كتب دراسية', 'Textbooks'], ['fiction', 'روايات وأدب', 'Fiction'], ['reference', 'مراجع', 'Reference'], ['other', 'أخرى', 'Other']]],
            ['condition', 'الحالة', 'Condition', COND]
        ],
        animals: [
            ['type', 'النوع', 'Type', [['birds', 'طيور', 'Birds'], ['cats', 'قطط', 'Cats'], ['dogs', 'كلاب', 'Dogs'], ['supplies', 'مستلزمات', 'Supplies'], ['other', 'أخرى', 'Other']]]
        ],
        services: [
            ['type', 'النوع', 'Type', [['freelance', 'فريلانس', 'Freelance'], ['repair', 'صيانة وتركيب', 'Repair and fitting'], ['moving', 'نقل وشيل', 'Moving'], ['lessons', 'دروس', 'Lessons'], ['other', 'أخرى', 'Other']]]
        ]
    };
    function attrDefs(cat) { return CAT_ATTRS[cat] || []; }
    function al(ar, en) { return LANG === 'ar' ? ar : en; }
    function attrOptionLabel(def, value) {
        var opts = def[3] || [];
        for (var i = 0; i < opts.length; i++) if (opts[i][0] === value) return al(opts[i][1], opts[i][2]);
        return value;
    }
    function attrHay(listing) {
        var attrs = listing.attrs || {};
        var defs = attrDefs(listing.category);
        var out = [];
        for (var i = 0; i < defs.length; i++) {
            var value = attrs[defs[i][0]];
            if (value) out.push(defs[i][1], defs[i][2], attrOptionLabel(defs[i], value));
        }
        return out.join(' ');
    }
    /* Price as a number, so "١٢٠٠ جنيه" and "1,200 EGP" sort together.
       Anything without a number (حسب المقاس) sorts to the end. */
    function priceNum(listing) {
        var raw = String(listing.price || '');
        raw = raw.replace(/[\u0660-\u0669]/g, function (ch) { return String(ch.charCodeAt(0) - 1632); });
        var match = raw.match(/\d[\d.,]*/);
        if (!match) return null;
        var value = parseFloat(match[0].replace(/,/g, ''));
        return isFinite(value) ? value : null;
    }
    function condRank(listing) {
        var value = (listing.attrs || {}).condition;
        if (value === 'new') return 0;
        if (value === 'like_new') return 1;
        if (value === 'used') return 2;
        return 3;
    }
    function sortRows(rows) {
        var out = rows.slice();
        if (state.sort === 'price-asc' || state.sort === 'price-desc') {
            var dir = state.sort === 'price-asc' ? 1 : -1;
            out.sort(function (a, b) {
                var pa = priceNum(a), pb = priceNum(b);
                if (pa === null && pb === null) return b.createdAt - a.createdAt;
                if (pa === null) return 1;
                if (pb === null) return -1;
                if (pa === pb) return b.createdAt - a.createdAt;
                return (pa - pb) * dir;
            });
            return out;
        }
        if (state.sort === 'condition') {
            out.sort(function (a, b) {
                var d = condRank(a) - condRank(b);
                return d ? d : b.createdAt - a.createdAt;
            });
            return out;
        }
        return featuredFirst(out);
    }
    function filterBarHost() {
        var bar = el('filter-bar');
        if (bar) return bar;
        var results = el('results');
        if (!results) return null;
        bar = document.createElement('div');
        bar.id = 'filter-bar';
        bar.className = 'filter-bar';
        results.parentNode.insertBefore(bar, results);
        return bar;
    }
    function renderFilterBar() {
        var bar = filterBarHost();
        if (!bar) return;
        bar.textContent = '';

        var kindWrap = document.createElement('div');
        kindWrap.className = 'kind-switch';
        [['offer', 'معروض للبيع'], ['wanted', 'مطلوب']].forEach(function (pair) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = state.kind === pair[0] ? 'kind-btn is-active' : 'kind-btn';
            btn.textContent = t(pair[1]);
            btn.addEventListener('click', function () {
                state.kind = pair[0];
                state.attrs = {};
                renderBrowse();
            });
            kindWrap.appendChild(btn);
        });
        bar.appendChild(kindWrap);

        var sortWrap = document.createElement('label');
        sortWrap.className = 'filter-item';
        var sortLab = document.createElement('span');
        sortLab.className = 'filter-label';
        sortLab.textContent = t('ترتيب');
        var sortSel = document.createElement('select');
        sortSel.className = 'select filter-select';
        [['new', 'الأحدث'], ['price-asc', 'السعر: من الأقل للأعلى'], ['price-desc', 'السعر: من الأعلى للأقل'], ['condition', 'الحالة: الجديد الأول']]
            .forEach(function (pair) {
                var opt = document.createElement('option');
                opt.value = pair[0];
                opt.textContent = t(pair[1]);
                if (state.sort === pair[0]) opt.selected = true;
                sortSel.appendChild(opt);
            });
        sortSel.addEventListener('change', function () { state.sort = sortSel.value; renderBrowse(); });
        sortWrap.appendChild(sortLab);
        sortWrap.appendChild(sortSel);
        bar.appendChild(sortWrap);

        var defs = attrDefs(state.cat);
        defs.forEach(function (def) {
            var wrap = document.createElement('label');
            wrap.className = 'filter-item';
            var lab = document.createElement('span');
            lab.className = 'filter-label';
            lab.textContent = al(def[1], def[2]);
            var sel = document.createElement('select');
            sel.className = 'select filter-select';
            var allOpt = document.createElement('option');
            allOpt.value = '';
            allOpt.textContent = t('الكل');
            sel.appendChild(allOpt);
            (def[3] || []).forEach(function (opt) {
                var o = document.createElement('option');
                o.value = opt[0];
                o.textContent = al(opt[1], opt[2]);
                if (state.attrs[def[0]] === opt[0]) o.selected = true;
                sel.appendChild(o);
            });
            sel.addEventListener('change', function () {
                if (sel.value) state.attrs[def[0]] = sel.value;
                else delete state.attrs[def[0]];
                renderBrowse();
            });
            wrap.appendChild(lab);
            wrap.appendChild(sel);
            bar.appendChild(wrap);
        });
    }

    function filtered() {
        var tokens = normAr(state.query.trim()).split(' ').filter(Boolean);
        var defs = attrDefs(state.cat);
        return sortRows(state.listings.filter(function (listing) {
            if ((listing.kind || 'offer') !== state.kind) return false;
            if (state.cat !== 'all' && listing.category !== state.cat) return false;
            if (state.country !== 'all' && listing.country !== state.country) return false;
            if (state.seller && normalizePhone(listing.phone) !== state.seller) return false;
            if (tokens.length) {
                var hay = searchHay(listing);
                var haySkel = skel(hay);
                var hayWords = hay.split(' ').map(skel);
                for (var i = 0; i < tokens.length; i++) if (!tokenMatches(tokens[i], hay, haySkel, hayWords)) return false;
            }
            for (var d = 0; d < defs.length; d++) {
                var want = state.attrs[defs[d][0]];
                if (want && (listing.attrs || {})[defs[d][0]] !== want) return false;
            }
            return true;
        }));
    }

    function renderBrowse() {
        renderFilterBar();
        var rows = filtered();
        el('result-count').textContent = state.loading ? t('بنحمّل…') : countText(rows.length);
        el('clear-filters').hidden = !(state.cat !== 'all' || state.country !== 'all' || state.query);
        el('head-fact').textContent = state.loading ? t('بنحمّل الإعلانات…') : countText(state.listings.length) + t(' على Global Market');

        var results = el('results');
        results.textContent = '';

        if (state.error) {
            var err = document.createElement('div');
            err.className = 'empty';
            var errTitle = document.createElement('p');
            errTitle.className = 'empty-title';
            errTitle.textContent = t('حصلت مشكلة');
            var errNote = document.createElement('p');
            errNote.className = 'note';
            errNote.textContent = state.error;
            var retry = document.createElement('button');
            retry.type = 'button';
            retry.className = 'btn btn-primary';
            retry.textContent = t('جرّب تاني');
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
            loading.textContent = t('بنحمّل الإعلانات…');
            results.appendChild(loading);
            return;
        }

        if (rows.length === 0 && state.listings.length === 0 && sampleRows().length) {
            var qs = state.query.trim().toLowerCase();
            var shown = sampleRows().filter(function (listing) {
                if (state.cat !== 'all' && listing.category !== state.cat) return false;
                if (state.country !== 'all') {
                    var cn = listing.country && (listing.country[LANG] || listing.country.ar);
                    if (String(cn).toLowerCase() !== String(state.country).toLowerCase()) return false;
                }
                if (qs) {
                    var hay = [listing.title && (listing.title[LANG] || listing.title.ar),
                               listing.desc && (listing.desc[LANG] || listing.desc.ar),
                               listing.city && (listing.city[LANG] || listing.city.ar),
                               listing.country && (listing.country[LANG] || listing.country.ar),
                               categoryLabel(listing.category)].join(' ').toLowerCase();
                    if (hay.indexOf(qs) === -1) return false;
                }
                return true;
            });
            if (shown.length) {
                var intro = document.createElement('p');
                intro.className = 'sample-note';
                intro.textContent = t('دي إعلانات تجريبية عشان تشوف شكل الموقع، مش عروض حقيقية ومفيش بايع وراها.');
                results.appendChild(intro);
                shown.forEach(function (listing) { results.appendChild(cardNode(listing)); });
                return;
            }
        }

        if (rows.length === 0) {
            var box = document.createElement('div');
            box.className = 'empty';
            var heading = document.createElement('p');
            heading.className = 'empty-title';
            var noWanted = state.kind === 'wanted';
            heading.textContent = noWanted ? t('مفيش طلبات في القسم ده لسه')
                : (state.listings.length === 0 ? t('مفيش إعلانات لسه') : t('مفيش نتايج للفلتر ده'));
            var note = document.createElement('p');
            note.className = 'note';
            note.textContent = noWanted
                ? t('انشر إعلان مطلوب وخلّي اللي عنده الحاجة يوصلك على واتساب.')
                : (state.listings.length === 0
                    ? t('كن أول واحد ينشر. إعلانك بيظهر لكل اللي يفتح اللينك.')
                    : t('جرّب فئة تانية، أو امسح الفلاتر.'));
            var actions = document.createElement('div');
            actions.className = 'actions';
            var add = document.createElement('button');
            add.type = 'button';
            add.className = 'btn btn-primary';
            add.textContent = t('انشر إعلان');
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
        var pool = state.listings.concat(sampleRows());
        for (var i = 0; i < pool.length; i++) if (pool[i].id === state.detailId) listing = pool[i];
        if (!listing) { setView('browse'); return; }

        var wrap = document.createElement('div');
        wrap.className = 'detail';

        var back = document.createElement('button');
        back.type = 'button';
        back.className = 'back';
        back.textContent = t('رجوع للتصفح');
        back.addEventListener('click', function () { setView('browse'); });
        wrap.appendChild(back);

        if (listing.photo) {
            var img = document.createElement('img');
            img.className = 'detail-photo';
            img.src = listing.photo;
            img.alt = listing.title;
            wrap.appendChild(img);
        }

        if ((listing.kind || 'offer') === 'wanted') {
            var wDetail = document.createElement('p');
            wDetail.className = 'detail-badge detail-wanted';
            wDetail.textContent = t('مطلوب — حد بيدوّر على الحاجة دي');
            wrap.appendChild(wDetail);
        } else if (listing.sample) {
            var detailBadge = document.createElement('p');
            detailBadge.className = 'detail-badge';
            detailBadge.textContent = t('إعلان تجريبي');
            wrap.appendChild(detailBadge);
        } else if (listing.owner_listing) {
            var oDetailBadge = document.createElement('p');
            oDetailBadge.className = 'detail-badge detail-owner';
            oDetailBadge.textContent = t('من أعمال المنصة');
            wrap.appendChild(oDetailBadge);
        } else if (isFeatured(listing)) {
            var fDetailBadge = document.createElement('p');
            fDetailBadge.className = 'detail-badge detail-featured';
            fDetailBadge.textContent = t('مميز');
            wrap.appendChild(fDetailBadge);
        }

        var title = document.createElement('h2');
        title.className = 'detail-title';
        title.textContent = pick(listing.title);
        wrap.appendChild(title);

        var price = document.createElement('p');
        price.className = 'detail-price';
        price.textContent = priceText(listing);
        wrap.appendChild(price);

        var meta = document.createElement('p');
        meta.className = 'detail-meta';
        var dParts = [categoryLabel(listing.category)];
        if (pick(listing.city)) dParts.push(pick(listing.city));
        if (pick(listing.country)) dParts.push(pick(listing.country));
        if (!listing.sample) dParts.push(timeAgo(listing.createdAt));
        meta.textContent = dParts.join(' · ');
        wrap.appendChild(meta);

        var dAttrs = listing.attrs || {};
        var dDefs = attrDefs(listing.category);
        var dRows = [];
        for (var di = 0; di < dDefs.length; di++) {
            var dValue = dAttrs[dDefs[di][0]];
            if (dValue) dRows.push([al(dDefs[di][1], dDefs[di][2]), attrOptionLabel(dDefs[di], dValue)]);
        }
        if (dRows.length) {
            var dList = document.createElement('dl');
            dList.className = 'detail-attrs';
            dRows.forEach(function (pair) {
                var dt = document.createElement('dt');
                dt.textContent = pair[0];
                var dd = document.createElement('dd');
                dd.textContent = pair[1];
                dList.appendChild(dt);
                dList.appendChild(dd);
            });
            wrap.appendChild(dList);
        }

        if (listing.desc) {
            var desc = document.createElement('p');
            desc.className = 'detail-desc';
            desc.textContent = pick(listing.desc);
            wrap.appendChild(desc);
        }

        var actionsRow = document.createElement('div');
        actionsRow.className = 'actions';
        var shareBtn = document.createElement('button');
        shareBtn.type = 'button';
        shareBtn.className = 'btn btn-ghost';
        shareBtn.textContent = t('شارك الإعلان');
        shareBtn.addEventListener('click', function () {
            var base = (document.body.getAttribute('data-gm-ar') || location.href).replace(/[^/]*$/, '');
            var url = listing.owner_listing
                ? base + 'l-' + String(listing.id).replace(/-/g, '').slice(0, 10) + '.html'
                : base;
            var done = function () { shareBtn.textContent = t('اتنسخ اللينك'); };
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, done);
                else done();
            } catch (e) { done(); }
        });
        actionsRow.appendChild(shareBtn);
        if (!listing.sample && normalizePhone(listing.phone)) {
            var sellerBtn = document.createElement('button');
            sellerBtn.type = 'button';
            sellerBtn.className = 'btn btn-ghost';
            sellerBtn.textContent = t('كل إعلانات البايع');
            sellerBtn.addEventListener('click', function () {
                state.seller = normalizePhone(listing.phone);
                state.cat = 'all';
                state.query = '';
                try { el('search').value = ''; } catch (e) {}
                state.view = 'browse';
                renderCats();
                renderBrowse();
                window.scrollTo(0, 0);
            });
            actionsRow.appendChild(sellerBtn);
        }
        wrap.appendChild(actionsRow);

        if (listing.sample) {
            var demoBox = document.createElement('div');
            demoBox.className = 'contact';
            var demoNote = document.createElement('p');
            demoNote.className = 'note';
            demoNote.textContent = t('الإعلان ده تجريبي للعرض بس. مفيش بايع حقيقي ومفيش رقم للتواصل.');
            demoBox.appendChild(demoNote);
            wrap.appendChild(demoBox);
            host.appendChild(wrap);
            return;
        }

        var sameCat = state.listings.filter(function (l) {
            return l.id !== listing.id && l.category === listing.category;
        }).slice(0, 3);
        if (sameCat.length) {
            var simWrap = document.createElement('div');
            simWrap.className = 'seo-cats';
            var simHead = document.createElement('h2');
            simHead.textContent = t('إعلانات مشابهة');
            simWrap.appendChild(simHead);
            var simList = document.createElement('ul');
            sameCat.forEach(function (l) {
                var li = document.createElement('li');
                var a2 = document.createElement('a');
                a2.href = '#';
                a2.textContent = pick(l.title);
                a2.addEventListener('click', function (ev) {
                    ev.preventDefault();
                    state.detailId = l.id;
                    state.view = 'detail';
                    renderDetail();
                    window.scrollTo(0, 0);
                });
                li.appendChild(a2);
                simList.appendChild(li);
            });
            simWrap.appendChild(simList);
            wrap.appendChild(simWrap);
        }

        var contact = document.createElement('div');
        contact.className = 'contact';
        var dial = normalizePhone(listing.phone);

        if (!dial) {
            var note = document.createElement('p');
            note.className = 'note';
            note.textContent = t('البايع مسابش رقم صالح.');
            contact.appendChild(note);
        } else if (!listing.showPhone) {
            var hiddenNote = document.createElement('p');
            hiddenNote.className = 'note';
            hiddenNote.textContent = t('البايع مبيّنش رقمه هنا. راسله على واتساب.');
            contact.appendChild(hiddenNote);
            var waOnly = document.createElement('div');
            waOnly.className = 'actions';
            var wa = document.createElement('a');
            wa.className = 'btn btn-primary';
            wa.href = 'https://wa.me/' + dial + '?text=' + encodeURIComponent('Hello, I saw your listing on Global Market: ' + listing.title);
            wa.target = '_blank';
            wa.rel = 'noreferrer';
            wa.textContent = t('راسل على واتساب');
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
            call.textContent = t('اتصل');
            actions.appendChild(call);

            var whatsapp = document.createElement('a');
            whatsapp.className = 'btn btn-ghost';
            whatsapp.href = 'https://wa.me/' + dial + '?text=' + encodeURIComponent('Hello, I saw your listing on Global Market: ' + listing.title);
            whatsapp.target = '_blank';
            whatsapp.rel = 'noreferrer';
            whatsapp.textContent = t('واتساب');
            actions.appendChild(whatsapp);

            contact.appendChild(actions);
        }

        if (isMine(listing)) {
            var removeBox = document.createElement('div');
            removeBox.className = 'delete-box';
            var removeLabel = document.createElement('span');
            removeLabel.className = 'label';
            removeLabel.textContent = t('ده إعلانك.');
            var removeRow = document.createElement('div');
            removeRow.className = 'actions';
            var remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'btn btn-ghost';
            remove.textContent = t('احذف الإعلان');
            var removeMsg = document.createElement('p');
            removeMsg.className = 'note';
            remove.addEventListener('click', function () {
                remove.disabled = true;
                removeMsg.textContent = t('بنحذف…');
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
                    removeMsg.textContent = t('معرفناش نحذف دلوقتي. جرّب تاني.');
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
            reportBtn.textContent = t('بلّغ عن الإعلان');
            var reportMsg = document.createElement('p');
            reportMsg.className = 'note';
            reportBtn.addEventListener('click', function () {
                reportBtn.disabled = true;
                reportMsg.textContent = t('بنبعت…');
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
                    reportMsg.textContent = t('شكرًا، الإعلان اتبلّغ عنه للمراجعة.');
                }).catch(function () {
                    reportBtn.disabled = false;
                    reportMsg.textContent = t('معرفناش نبعت البلاغ. جرّب تاني.');
                });
            });
            reportBox.appendChild(reportBtn);
            reportBox.appendChild(reportMsg);
            contact.appendChild(reportBox);
        }

        wrap.appendChild(contact);

        var line = document.createElement('p');
        line.className = 'note';
        line.textContent = t('الاتفاق والدفع بين البايع والمشتري على طول. مفيش عمولة على حد.');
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
            note.textContent = state.session ? t('لسه منشرتش حاجة.') : t('سجّل دخول عشان تشوف إعلاناتك وتديرها.');
            host.appendChild(note);
            return;
        }
        mine.forEach(function (listing) { host.appendChild(cardNode(listing)); });
    }

    function postAttrsHost() {
        var host = el('post-attrs');
        if (host) return host;
        var cats = el('post-cats');
        if (!cats) return null;
        var field = document.createElement('div');
        field.className = 'field';
        var label = document.createElement('span');
        label.className = 'label';
        label.textContent = t('تفاصيل القسم');
        var inner = document.createElement('div');
        inner.id = 'post-attrs';
        inner.className = 'post-attrs';
        field.appendChild(label);
        field.appendChild(inner);
        var anchorField = cats.parentNode;
        anchorField.parentNode.insertBefore(field, anchorField.nextSibling);
        return inner;
    }
    function renderPostKind() {
        var host = el('post-kind');
        if (host) { host.value = state.form.kind || 'offer'; return; }
        var cats = el('post-cats');
        if (!cats) return;
        var field = document.createElement('div');
        field.className = 'field';
        var label = document.createElement('span');
        label.className = 'label';
        label.textContent = t('نوع الإعلان');
        var sel = document.createElement('select');
        sel.className = 'select';
        sel.id = 'post-kind';
        [['offer', 'عندي حاجة أعرضها للبيع'], ['wanted', 'بدوّر على حاجة — مطلوب']].forEach(function (pair) {
            var opt = document.createElement('option');
            opt.value = pair[0];
            opt.textContent = t(pair[1]);
            if ((state.form.kind || 'offer') === pair[0]) opt.selected = true;
            sel.appendChild(opt);
        });
        sel.addEventListener('change', function () { state.form.kind = sel.value; });
        field.appendChild(label);
        field.appendChild(sel);
        var anchorField = cats.parentNode;
        anchorField.parentNode.insertBefore(field, anchorField);
    }
    function renderPostAttrs() {
        var host = postAttrsHost();
        if (!host) return;
        host.textContent = '';
        var defs = attrDefs(state.form.category);
        if (!defs.length) return;
        defs.forEach(function (def) {
            var wrap = document.createElement('label');
            wrap.className = 'post-attr';
            var lab = document.createElement('span');
            lab.className = 'filter-label';
            lab.textContent = al(def[1], def[2]);
            var sel = document.createElement('select');
            sel.className = 'select';
            sel.setAttribute('data-attr', def[0]);
            var blank = document.createElement('option');
            blank.value = '';
            blank.textContent = al('اختار', 'Choose');
            sel.appendChild(blank);
            (def[3] || []).forEach(function (opt) {
                var o = document.createElement('option');
                o.value = opt[0];
                o.textContent = al(opt[1], opt[2]);
                sel.appendChild(o);
            });
            wrap.appendChild(lab);
            wrap.appendChild(sel);
            host.appendChild(wrap);
        });
    }
    function collectPostAttrs() {
        var host = el('post-attrs');
        var out = {};
        if (!host) return out;
        Array.prototype.forEach.call(host.querySelectorAll('select[data-attr]'), function (sel) {
            if (sel.value) out[sel.getAttribute('data-attr')] = sel.value;
        });
        return out;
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
                renderPostAttrs();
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
            pick.textContent = t('اختار صورة');
            pick.addEventListener('click', function () { el('photo-input').click(); });
            slot.appendChild(pick);
            return;
        }
        var wrap = document.createElement('div');
        wrap.className = 'photo-preview';
        var img = document.createElement('img');
        img.src = state.form.photo;
        img.alt = t('الصورة اللي اخترتها');
        wrap.appendChild(img);
        var remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'delete';
        remove.textContent = t('شيل الصورة');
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
        if (title.length < 3) { setError('title', t('اكتب اللي بتبيعه.')); bad = true; }
        if (city.length < 2) { setError('city', t('اكتب المدينة.')); bad = true; }
        if (digits.length < 8) { setError('phone', t('اكتب رقم موبايل مع كود الدولة.')); bad = true; }
        if (!state.form.category) { setStatus(t('اختار الفئة.')); bad = true; }
        if (!state.form.country) { setStatus(t('اختار الدولة.')); bad = true; }
        if (bad) { if (digits.length >= 8) setStatus(state.form.category ? t('اختار الدولة.') : t('اختار الفئة.')); return; }

        if (!state.session) {
            setStatus(t('سجّل دخول عشان تنشر إعلان.'));
            setView('account');
            return;
        }

        var publish = el('publish');
        publish.disabled = true;
        setStatus(t('بننشر…'));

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
                    attrs: collectPostAttrs(),
                    kind: state.form.kind || 'offer',
                    photo_url: photoUrl
                })
            });
        }).then(function (response) {
            if (!response.ok) {
                return response.json().catch(function () { return {}; }).then(function (body) {
                    var message = body.message || body.hint || 'publish failed';
                    if (message.indexOf('daily limit') !== -1) throw new Error(t('وصلت لحد ١٠ إعلانات في اليوم. جرّب بكرة.'));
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
            state.form.kind = 'offer';
            el('post-country').value = '';
            renderPostCats();
            renderPostAttrs();
            renderPostKind();
            renderPhotoSlot();
            setStatus('');
            publish.disabled = false;
            state.detailId = row.id;
            return refresh().then(function () { setView('detail'); });
        }).catch(function (error) {
            publish.disabled = false;
            setStatus(error && error.message && error.message.indexOf('limit') !== -1
                ? error.message
                : t('معرفناش ننشر. اتأكد من الاتصال وجرّب تاني.'));
        });
    }

    function friendlyAuthError(error, mode) {
        var raw = (error && error.message) || '';
        var low = raw.toLowerCase();
        if (low.indexOf('invalid login credentials') !== -1) {
            return t('الإيميل أو كلمة السر غير صحيحة، أو الحساب لسه مش موجود. لو معندكش حساب اضغط «اعمل حساب جديد».');
        }
        if (low.indexOf('email not confirmed') !== -1) {
            return t('لازم تأكد بريدك الأول من الرسالة اللي وصلك، وبعدين سجّل دخول.');
        }
        if (low.indexOf('already registered') !== -1 || low.indexOf('already exists') !== -1) {
            return t('البريد ده معمول بيه حساب بالفعل. سجّل دخول بدل ما تعمل حساب جديد.');
        }
        if (low.indexOf('failed to fetch') !== -1 || low.indexOf('network') !== -1) {
            return t('في مشكلة في الاتصال. جرّب تاني.');
        }
        if (low.indexOf('for security purposes') !== -1 || low.indexOf('only request this after') !== -1) {
            return t('استنى دقيقة كده وبعدين اضغط تاني.');
        }
        if (low.indexOf('rate limit') !== -1 || low.indexOf('too many') !== -1) {
            return t('بعتنالك رسايل كتير في وقت قصير. استنى شوية (ساعة تقريبًا) وجرّب تاني.');
        }
        if (low.indexOf('password') !== -1 && (low.indexOf('weak') !== -1 || low.indexOf('short') !== -1 || low.indexOf('least') !== -1)) {
            return t('كلمة السر ضعيفة. اكتب ٦ حروف على الأقل، ويستحسن حروف وأرقام.');
        }
        if (low.indexOf('token has expired') !== -1 || low.indexOf('invalid') !== -1 && low.indexOf('token') !== -1) {
            return t('الكود مش صح أو انتهت صلاحيته. اضغط «ادخل بلينك على الإيميل» تاني وخد الكود الجديد.');
        }
        if (low.indexOf('user not found') !== -1) {
            return t('مفيش حساب بالبريد ده. اضغط «اعمل حساب جديد» الأول.');
        }
        return raw || t('معرفناش نسجّل دخولك.');
    }

    /* ---------- navigation ---------- */

    /* Any "post an ad about this" button on a static idea card opens the form
       already set to that category. */
    document.addEventListener('click', function (ev) {
        var target = ev.target && ev.target.closest ? ev.target.closest('[data-gm-post]') : null;
        if (!target) return;
        ev.preventDefault();
        var cat = target.getAttribute('data-gm-post');
        if (cat && cat !== 'all') {
            state.form.category = cat;
            state.cat = cat;
            renderPostCats();
            renderPostAttrs();
        }
        setView('post');
        window.scrollTo(0, 0);
    });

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
        if (view === 'post') { renderPostKind(); renderPostAttrs(); }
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
            who.textContent = state.session.email || t('مسجّل دخول');
            button.textContent = t('تسجيل خروج');
            button.setAttribute('data-action', 'signout');
        } else {
            who.textContent = t('التصفح مفتوح للكل. سجّل دخول عشان تنشر.');
            button.textContent = t('تسجيل الدخول');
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
            title.textContent = t('انت مسجّل دخول');
            var line = document.createElement('p');
            line.className = 'note';
            line.textContent = t('مسجّل دخول بـ ') + (state.session.email || t('حسابك')) + t('. إعلاناتك في تاب إعلاناتي، وانت الوحيد اللي تقدر تحذفها.');
            var actions = document.createElement('div');
            actions.className = 'actions';
            var out = document.createElement('button');
            out.type = 'button';
            out.className = 'btn btn-ghost';
            out.textContent = t('تسجيل خروج');
            out.addEventListener('click', function () { saveSession(null); renderAuthBar(); renderMine(); renderAccount(); setView('browse'); });
            var mine = document.createElement('button');
            mine.type = 'button';
            mine.className = 'btn btn-primary';
            mine.textContent = t('إعلاناتي');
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
        heading.textContent = state.accountMode === 'signup' ? t('إنشاء حساب') : t('تسجيل الدخول');
        var intro = document.createElement('p');
        intro.className = 'note';
        intro.textContent = t('الحساب محتاجينه بس عشان تنشر إعلان أو تحذفه. التصفح والتواصل مع البايع شغالين من غير حساب.');

        var email = document.createElement('input');
        email.className = 'input';
        email.type = 'email';
        email.placeholder = t('بريدك الإلكتروني');
        email.autocomplete = 'email';

        var password = document.createElement('input');
        password.className = 'input';
        password.type = 'password';
        password.placeholder = t('كلمة السر، ٦ حروف على الأقل');
        password.autocomplete = state.accountMode === 'signup' ? 'new-password' : 'current-password';

        var submit = document.createElement('button');
        submit.type = 'button';
        submit.className = 'btn btn-primary';
        submit.textContent = state.accountMode === 'signup' ? t('إنشاء حساب') : t('تسجيل الدخول');

        var switchLink = document.createElement('button');
        switchLink.type = 'button';
        switchLink.className = 'link-btn';
        switchLink.textContent = state.accountMode === 'signup' ? t('عندي حساب بالفعل') : t('اعمل حساب جديد');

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
            if (address.indexOf('@') === -1) { show(t('اكتب بريدك الإلكتروني الأول.'), true); return; }
            if (secret.length < 6) { show(t('كلمة السر لازم ٦ حروف على الأقل.'), true); return; }
            submit.disabled = true;
            show(state.accountMode === 'signup' ? t('بنعمل الحساب…') : t('بنسجّل الدخول…'), false);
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
        codeLabel.textContent = t('لو الرسالة فيها كود ٦ أرقام، اكتبه هنا وهتدخل على طول من غير ما تسيب الصفحة:');
        var codeInput = document.createElement('input');
        codeInput.className = 'input';
        codeInput.type = 'text';
        codeInput.setAttribute('inputmode', 'numeric');
        codeInput.setAttribute('autocomplete', 'one-time-code');
        codeInput.setAttribute('maxlength', '6');
        codeInput.placeholder = t('الكود: ٦ أرقام');
        var codeBtn = document.createElement('button');
        codeBtn.type = 'button';
        codeBtn.className = 'btn btn-primary';
        codeBtn.textContent = t('ادخل بالكود');
        codeWrap.appendChild(codeLabel);
        codeWrap.appendChild(codeInput);
        codeWrap.appendChild(codeBtn);

        var magic = document.createElement('button');
        magic.type = 'button';
        magic.className = 'btn btn-ghost';
        magic.textContent = t('ادخل بلينك على الإيميل');
        magic.addEventListener('click', function () {
            var address = email.value.trim();
            if (address.indexOf('@') === -1) { show(t('اكتب بريدك الإلكتروني فوق الأول، وبعدين اضغط «ادخل بلينك على الإيميل».'), true); return; }
            magic.disabled = true;
            show(t('بنبعت اللينك…'), false);
            requestMagicLink(address).then(function () {
                codeEmail = address;
                codeWrap.hidden = false;
                show(t('بعتنالك لينك دخول على ') + address + t('. افتح البريد (وكمان مجلد السبام): اضغط اللينك، أو اكتب الكود اللي في الرسالة تحت.'), false);
            }).catch(function (error) {
                magic.disabled = false;
                show(friendlyAuthError(error, 'magic'), true);
            });
        });

        codeBtn.addEventListener('click', function () {
            var token = codeInput.value.replace(/[^0-9]/g, '');
            if (!codeEmail) { show(t('اضغط «ادخل بلينك على الإيميل» الأول عشان نبعتلك الكود.'), true); return; }
            if (token.length < 6) { show(t('اكتب الكود اللي في الرسالة (٦ أرقام).'), true); return; }
            codeBtn.disabled = true;
            show(t('بنتحقق من الكود…'), false);
            authCall('/auth/v1/verify', { type: 'email', email: codeEmail, token: token })
                .then(function (payload) {
                    var session = sessionFrom(payload);
                    if (!session) throw new Error(t('الكود مش صح أو انتهت صلاحيته.'));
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
        forgot.textContent = t('نسيت كلمة السر؟');
        forgot.addEventListener('click', function () {
            var address = email.value.trim();
            if (address.indexOf('@') === -1) { show(t('اكتب بريدك الإلكتروني فوق الأول، وبعدين اضغط «نسيت كلمة السر؟».'), true); return; }
            forgot.disabled = true;
            show(t('بنبعت لينك تغيير كلمة السر…'), false);
            requestRecovery(address).then(function () {
                show(t('بعتنالك لينك على ') + address + t(' تغيّر منه كلمة السر. بص في البريد (وكمان مجلد السبام) واضغط اللينك.'), false);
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
        title.textContent = t('افتح بريدك واكّد الحساب');
        var line = document.createElement('p');
        line.className = 'note';
        line.textContent = t('حسابك اتعمل. بعتنالك رسالة تأكيد على ') + state.pendingEmail + t(' — اضغط اللينك اللي جواها وانت هتلاقي نفسك مسجّل دخول على طول. لو مش لاقيها، بص في مجلد السبام.');
        var msg = document.createElement('p');
        msg.className = 'note';
        var resend = document.createElement('button');
        resend.type = 'button';
        resend.className = 'btn btn-primary';
        resend.textContent = t('ابعت الرسالة تاني');
        resend.addEventListener('click', function () {
            resend.disabled = true;
            msg.textContent = t('بنبعت…');
            resendConfirmation(state.pendingEmail).then(function () {
                msg.textContent = t('بعتناها تاني على ') + state.pendingEmail + '.';
            }).catch(function (error) {
                resend.disabled = false;
                msg.textContent = friendlyAuthError(error, 'resend');
            });
        });
        var back = document.createElement('button');
        back.type = 'button';
        back.className = 'btn btn-ghost';
        back.textContent = t('أنا أكّدت، سجّل دخول');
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
        title.textContent = t('كلمة سر جديدة');
        var line = document.createElement('p');
        line.className = 'note';
        line.textContent = t('اكتب كلمة السر الجديدة مرتين، وبعد كده تقدر تسجّل دخول بيها على طول.');
        var first = document.createElement('input');
        first.className = 'input';
        first.type = 'password';
        first.placeholder = t('كلمة السر الجديدة، ٦ حروف على الأقل');
        first.autocomplete = 'new-password';
        var second = document.createElement('input');
        second.className = 'input';
        second.type = 'password';
        second.placeholder = t('اكتبها تاني');
        second.autocomplete = 'new-password';
        var submit = document.createElement('button');
        submit.type = 'button';
        submit.className = 'btn btn-primary';
        submit.textContent = t('احفظ كلمة السر');
        var msg = document.createElement('p');
        msg.className = 'note';
        var show = function (text, bad) {
            msg.textContent = text;
            msg.className = bad ? 'note warn-note' : 'note';
            try { msg.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
        };
        submit.addEventListener('click', function () {
            if (first.value.length < 6) { show(t('كلمة السر لازم ٦ حروف على الأقل.'), true); return; }
            if (first.value !== second.value) { show(t('الكلمتين مش زي بعض. اكتبهم تاني.'), true); return; }
            submit.disabled = true;
            show(t('بنحفظ…'), false);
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
    fillCountrySelect(el('post-country'), false, 'Egypt');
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
            state.authError = t('اللينك مش شغال. جرّب تاني، أو اطلب لينك جديد من تحت.');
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
    applyLang();
    ensureSession().then(function () { renderAuthBar(); refresh(); }, function () { refresh(); });
})();
