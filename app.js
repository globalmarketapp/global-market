/* Global Market — live listings on Supabase. */
(function () {
    'use strict';

    var SUPABASE_URL = 'https://lxbjwgwfywviffbhwvrj.supabase.co';
    var SUPABASE_KEY = 'sb_publishable_4xRKsiiZRhh99CaoyuJJBw_rGWOgi8T';
    var AUTH_KEY = 'global-market.session.v1';
    var PKCE_KEY = 'global-market.pkce.v1';


    /* ---------- languages ---------- */
    var LANG_KEY = 'global-market.lang';
    var LANGS = ['ar', 'en', 'zh'];
    var LANG = 'ar';
    var I18N = {
"إعلان تجريبي": {"en": "Sample listing", "zh": "示例商品"},
"دي إعلانات تجريبية عشان تشوف شكل الموقع، مش عروض حقيقية ومفيش بايع وراها.": {"en": "These are sample listings that show how the site looks. They are not real offers and there is no seller behind them.", "zh": "这些是示例商品，用于展示网站效果，并非真实出售，也没有卖家。"},
"الإعلان ده تجريبي للعرض بس. مفيش بايع حقيقي ومفيش رقم للتواصل.": {"en": "This is a sample listing for display only. There is no real seller and no contact number.", "zh": "这是仅供展示的示例商品，没有真实卖家，也没有联系电话。"},
"أمثلة": {"en": "Examples", "zh": "示例"},

"كل الفئات": {
"en": "All categories",
"zh": "所有分类"
},
"موبايلات وتابلت": {
"en": "Mobiles and tablets",
"zh": "手机和平板"
},
"عربيات ومركبات": {
"en": "Cars and vehicles",
"zh": "汽车和车辆"
},
"إلكترونيات": {
"en": "Electronics",
"zh": "电子产品"
},
"ملابس وموضة": {
"en": "Clothing and fashion",
"zh": "服装时尚"
},
"هدايا": {
"en": "Gifts",
"zh": "礼品"
},
"أثاث ومفروشات": {
"en": "Furniture and home",
"zh": "家具家居"
},
"أجهزة منزلية": {
"en": "Home appliances",
"zh": "家用电器"
},
"عقارات": {
"en": "Property",
"zh": "房产"
},
"عدد ومعدات": {
"en": "Tools and equipment",
"zh": "工具设备"
},
"رياضة ولياقة": {
"en": "Sports and fitness",
"zh": "运动健身"
},
"أطفال ومستلزمات بيبي": {
"en": "Kids and baby",
"zh": "儿童母婴"
},
"كتب": {
"en": "Books",
"zh": "图书"
},
"حيوانات وطيور": {
"en": "Animals and pets",
"zh": "宠物"
},
"خدمات": {
"en": "Services",
"zh": "服务"
},
"أخرى": {
"en": "Other",
"zh": "其他"
},
"اللينك ده انتهت صلاحيته أو اتستخدم قبل كده. اطلب لينك جديد من تحت.": {
"en": "This link has expired or was already used. Request a new one below.",
"zh": "此链接已过期或已被使用。请在下方获取新链接。"
},
"اللينك مش شغال. جرّب تاني، أو اطلب لينك جديد من تحت.": {
"en": "This link is not working. Try again, or request a new one below.",
"zh": "链接无效。请重试，或在下方获取新链接。"
},
"تعذّر تغيير كلمة السر.": {
"en": "Could not change the password.",
"zh": "无法修改密码。"
},
"معرفناش نحمّل الإعلانات. اتأكد من الاتصال وجرّب تاني.": {
"en": "Could not load the listings. Check your connection and try again.",
"zh": "无法加载商品。请检查网络后重试。"
},
"مفيش إعلانات": {
"en": "No listings",
"zh": "暂无商品"
},
"إعلان واحد": {
"en": "1 listing",
"zh": "1 个商品"
},
"إعلانين": {
"en": "2 listings",
"zh": "2 个商品"
},
" إعلانات": {
"en": " listings",
"zh": " 个商品"
},
" إعلان": {
"en": " listing",
"zh": " 个商品"
},
"السعر على السؤال": {
"en": "Price on request",
"zh": "价格面议"
},
"دلوقتي": {
"en": "just now",
"zh": "刚刚"
},
"قبل ": {
"en": "",
"zh": ""
},
" ساعة": {
"en": "h ago",
"zh": "小时前"
},
"امبارح": {
"en": "yesterday",
"zh": "昨天"
},
" يوم": {
"en": "d ago",
"zh": "天前"
},
"كل الدول": {
"en": "All countries",
"zh": "所有国家"
},
"اختار الدولة": {
"en": "Choose a country",
"zh": "选择国家"
},
"بنحمّل…": {
"en": "Loading…",
"zh": "加载中…"
},
"بنحمّل الإعلانات…": {
"en": "Loading listings…",
"zh": "正在加载商品…"
},
" على Global Market": {
"en": " on Global Market",
"zh": "（Global Market）"
},
"حصلت مشكلة": {
"en": "Something went wrong",
"zh": "出错了"
},
"جرّب تاني": {
"en": "Try again",
"zh": "重试"
},
"مفيش إعلانات لسه": {
"en": "No listings yet",
"zh": "还没有商品"
},
"مفيش نتايج للفلتر ده": {
"en": "No results for this filter",
"zh": "没有符合条件的结果"
},
"كن أول واحد ينشر. إعلانك بيظهر لكل اللي يفتح اللينك.": {
"en": "Be the first to post. Your listing is visible to everyone who opens the link.",
"zh": "成为第一个发布的人。打开链接的人都能看到你的商品。"
},
"جرّب فئة تانية، أو امسح الفلاتر.": {
"en": "Try another category, or clear the filters.",
"zh": "试试其他分类，或清除筛选。"
},
"انشر إعلان": {
"en": "Post a listing",
"zh": "发布商品"
},
"رجوع للتصفح": {
"en": "Back to browsing",
"zh": "返回浏览"
},
"البايع مسابش رقم صالح.": {
"en": "The seller did not leave a valid number.",
"zh": "卖家没有留下有效号码。"
},
"البايع مبيّنش رقمه هنا. راسله على واتساب.": {
"en": "The seller did not show their number here. Message them on WhatsApp.",
"zh": "卖家未在此显示号码。请用 WhatsApp 联系。"
},
"راسل على واتساب": {
"en": "Message on WhatsApp",
"zh": "用 WhatsApp 联系"
},
"اتصل": {
"en": "Call",
"zh": "拨打"
},
"واتساب": {
"en": "WhatsApp",
"zh": "WhatsApp"
},
"ده إعلانك.": {
"en": "This is your listing.",
"zh": "这是你的商品。"
},
"احذف الإعلان": {
"en": "Delete listing",
"zh": "删除商品"
},
"بنحذف…": {
"en": "Deleting…",
"zh": "删除中…"
},
"معرفناش نحذف دلوقتي. جرّب تاني.": {
"en": "Could not delete right now. Try again.",
"zh": "现在无法删除。请重试。"
},
"بلّغ عن الإعلان": {
"en": "Report listing",
"zh": "举报商品"
},
"بنبعت…": {
"en": "Sending…",
"zh": "发送中…"
},
"شكرًا، الإعلان اتبلّغ عنه للمراجعة.": {
"en": "Thanks, the listing was reported for review.",
"zh": "谢谢，已举报该商品等待审核。"
},
"معرفناش نبعت البلاغ. جرّب تاني.": {
"en": "Could not send the report. Try again.",
"zh": "无法发送举报。请重试。"
},
"الاتفاق والدفع بين البايع والمشتري على طول. المنصة بتاخد عمولتها بعد ما الصفقة تتم.": {
"en": "The deal and the payment happen directly between buyer and seller. No commission from anyone.",
"zh": "交易和付款由买卖双方直接完成。不向任何人收取佣金。"
},
"لسه منشرتش حاجة.": {
"en": "You have not posted anything yet.",
"zh": "你还没有发布任何商品。"
},
"سجّل دخول عشان تشوف إعلاناتك وتديرها.": {
"en": "Sign in to see and manage your listings.",
"zh": "登录后可查看和管理你的商品。"
},
"اختار صورة": {
"en": "Choose a photo",
"zh": "选择图片"
},
"الصورة اللي اخترتها": {
"en": "Your chosen photo",
"zh": "你选择的图片"
},
"شيل الصورة": {
"en": "Remove photo",
"zh": "移除图片"
},
"اكتب اللي بتبيعه.": {
"en": "Describe what you are selling.",
"zh": "请描述你要卖的东西。"
},
"اكتب المدينة.": {
"en": "Enter the city.",
"zh": "请输入城市。"
},
"اكتب رقم موبايل مع كود الدولة.": {
"en": "Enter a mobile number with the country code.",
"zh": "请输入带国家代码的手机号。"
},
"اختار الفئة.": {
"en": "Choose a category.",
"zh": "请选择分类。"
},
"اختار الدولة.": {
"en": "Choose a country.",
"zh": "请选择国家。"
},
"سجّل دخول عشان تنشر إعلان.": {
"en": "Sign in to post a listing.",
"zh": "登录后发布商品。"
},
"بننشر…": {
"en": "Posting…",
"zh": "发布中…"
},
"وصلت لحد ١٠ إعلانات في اليوم. جرّب بكرة.": {
"en": "You have reached 10 listings today. Try again tomorrow.",
"zh": "你今天已达 10 条上限。明天再试。"
},
"معرفناش ننشر. اتأكد من الاتصال وجرّب تاني.": {
"en": "Could not post. Check your connection and try again.",
"zh": "无法发布。请检查网络后重试。"
},
"الإيميل أو كلمة السر غير صحيحة، أو الحساب لسه مش موجود. لو معندكش حساب اضغط «اعمل حساب جديد».": {
"en": "The email or password is wrong, or the account does not exist yet. If you have no account, tap Create account.",
"zh": "邮箱或密码错误，或账号尚不存在。没有账号请点“创建账号”。"
},
"لازم تأكد بريدك الأول من الرسالة اللي وصلك، وبعدين سجّل دخول.": {
"en": "Confirm your email from the message you received, then sign in.",
"zh": "请先通过邮件确认邮箱，然后登录。"
},
"البريد ده معمول بيه حساب بالفعل. سجّل دخول بدل ما تعمل حساب جديد.": {
"en": "This email already has an account. Sign in instead of creating a new one.",
"zh": "该邮箱已有账号，请直接登录。"
},
"في مشكلة في الاتصال. جرّب تاني.": {
"en": "There is a connection problem. Try again.",
"zh": "网络连接有问题。请重试。"
},
"استنى دقيقة كده وبعدين اضغط تاني.": {
"en": "Wait a minute, then tap again.",
"zh": "请稍等一分钟后再试。"
},
"بعتنالك رسايل كتير في وقت قصير. استنى شوية (ساعة تقريبًا) وجرّب تاني.": {
"en": "Too many messages sent recently. Wait about an hour and try again.",
"zh": "邮件发送过于频繁。请等待约一小时后再试。"
},
"كلمة السر ضعيفة. اكتب ٦ حروف على الأقل، ويستحسن حروف وأرقام.": {
"en": "Weak password. Use at least 6 characters, ideally letters and numbers.",
"zh": "密码太弱。至少 6 个字符，建议字母加数字。"
},
"الكود مش صح أو انتهت صلاحيته. اضغط «ادخل بلينك على الإيميل» تاني وخد الكود الجديد.": {
"en": "The code is wrong or expired. Tap Get a sign-in link by email again for a new one.",
"zh": "验证码错误或已过期。请再次获取新的验证码。"
},
"مفيش حساب بالبريد ده. اضغط «اعمل حساب جديد» الأول.": {
"en": "No account with this email. Tap Create account first.",
"zh": "该邮箱没有账号。请先创建账号。"
},
"معرفناش نسجّل دخولك.": {
"en": "Could not sign you in.",
"zh": "无法登录。"
},
"مسجّل دخول": {
"en": "Signed in",
"zh": "已登录"
},
"تسجيل خروج": {
"en": "Sign out",
"zh": "退出登录"
},
"التصفح مفتوح للكل. سجّل دخول عشان تنشر.": {
"en": "Browsing is open to everyone. Sign in to post.",
"zh": "浏览无需登录，发布请先登录。"
},
"تسجيل الدخول": {
"en": "Sign in",
"zh": "登录"
},
"انت مسجّل دخول": {
"en": "You are signed in",
"zh": "你已登录"
},
"مسجّل دخول بـ ": {
"en": "Signed in as ",
"zh": "已登录："
},
"حسابك": {
"en": "your account",
"zh": "你的账号"
},
". إعلاناتك في تاب إعلاناتي، وانت الوحيد اللي تقدر تحذفها.": {
"en": ". Your listings are under My listings, and only you can delete them.",
"zh": "。你的商品在“我的商品”里，只有你能删除。"
},
"إعلاناتي": {
"en": "My listings",
"zh": "我的商品"
},
"إنشاء حساب": {
"en": "Create account",
"zh": "创建账号"
},
"الحساب محتاجينه بس عشان تنشر إعلان أو تحذفه. التصفح والتواصل مع البايع شغالين من غير حساب.": {
"en": "You only need an account to post or delete a listing. Browsing and contacting sellers work without one.",
"zh": "只有发布或删除商品才需要账号。浏览和联系卖家无需账号。"
},
"بريدك الإلكتروني": {
"en": "Your email",
"zh": "你的邮箱"
},
"كلمة السر، ٦ حروف على الأقل": {
"en": "Password, at least 6 characters",
"zh": "密码，至少 6 个字符"
},
"عندي حساب بالفعل": {
"en": "I already have an account",
"zh": "我已有账号"
},
"اعمل حساب جديد": {
"en": "Create an account",
"zh": "创建新账号"
},
"اكتب بريدك الإلكتروني الأول.": {
"en": "Enter your email first.",
"zh": "请先输入邮箱。"
},
"كلمة السر لازم ٦ حروف على الأقل.": {
"en": "The password must be at least 6 characters.",
"zh": "密码至少 6 个字符。"
},
"بنعمل الحساب…": {
"en": "Creating the account…",
"zh": "正在创建账号…"
},
"بنسجّل الدخول…": {
"en": "Signing in…",
"zh": "正在登录…"
},
"لو الرسالة فيها كود ٦ أرقام، اكتبه هنا وهتدخل على طول من غير ما تسيب الصفحة:": {
"en": "If the message has a 6-digit code, enter it here to sign in without leaving the page:",
"zh": "如果邮件里有 6 位验证码，在此输入即可直接登录："
},
"الكود: ٦ أرقام": {
"en": "Code: 6 digits",
"zh": "验证码：6 位"
},
"ادخل بالكود": {
"en": "Sign in with the code",
"zh": "用验证码登录"
},
"ادخل بلينك على الإيميل": {
"en": "Sign in with an email link",
"zh": "通过邮件链接登录"
},
"اكتب بريدك الإلكتروني فوق الأول، وبعدين اضغط «ادخل بلينك على الإيميل».": {
"en": "Enter your email above first, then tap Sign in with an email link.",
"zh": "请先在上方输入邮箱，然后点“通过邮件链接登录”。"
},
"بنبعت اللينك…": {
"en": "Sending the link…",
"zh": "正在发送链接…"
},
"بعتنالك لينك دخول على ": {
"en": "We sent a sign-in link to ",
"zh": "我们已发送登录链接至 "
},
". افتح البريد (وكمان مجلد السبام): اضغط اللينك، أو اكتب الكود اللي في الرسالة تحت.": {
"en": ". Open your email (and the spam folder): tap the link, or enter the code from the message below.",
"zh": "。请查收邮件（也看看垃圾箱）：点击链接，或在下方输入邮件里的验证码。"
},
"اضغط «ادخل بلينك على الإيميل» الأول عشان نبعتلك الكود.": {
"en": "Tap Sign in with an email link first so we can send you a code.",
"zh": "请先点“通过邮件链接登录”以获取验证码。"
},
"اكتب الكود اللي في الرسالة (٦ أرقام).": {
"en": "Enter the code from the message (6 digits).",
"zh": "请输入邮件里的 6 位验证码。"
},
"بنتحقق من الكود…": {
"en": "Checking the code…",
"zh": "正在验证…"
},
"الكود مش صح أو انتهت صلاحيته.": {
"en": "The code is wrong or expired.",
"zh": "验证码错误或已过期。"
},
"نسيت كلمة السر؟": {
"en": "Forgot password?",
"zh": "忘记密码？"
},
"اكتب بريدك الإلكتروني فوق الأول، وبعدين اضغط «نسيت كلمة السر؟».": {
"en": "Enter your email above first, then tap Forgot password?.",
"zh": "请先在上方输入邮箱，然后点“忘记密码？”。"
},
"بنبعت لينك تغيير كلمة السر…": {
"en": "Sending the password reset link…",
"zh": "正在发送重置密码链接…"
},
"بعتنالك لينك على ": {
"en": "We sent a link to ",
"zh": "我们已发送链接至 "
},
" تغيّر منه كلمة السر. بص في البريد (وكمان مجلد السبام) واضغط اللينك.": {
"en": " to change your password. Check your email (and spam) and tap the link.",
"zh": " 用于修改密码。请查收邮件（含垃圾箱）并点击链接。"
},
"افتح بريدك واكّد الحساب": {
"en": "Open your email and confirm the account",
"zh": "打开邮件确认账号"
},
"حسابك اتعمل. بعتنالك رسالة تأكيد على ": {
"en": "Your account was created. We sent a confirmation message to ",
"zh": "账号已创建，我们已发送确认邮件至 "
},
"— اضغط اللينك اللي جواها وانت هتلاقي نفسك مسجّل دخول على طول. لو مش لاقيها، بص في مجلد السبام.": {
"en": "— tap the link inside and you will be signed in right away. If you cannot find it, check the spam folder.",
"zh": "— 点击其中的链接即可直接登录。找不到请查看垃圾箱。"
},
"ابعت الرسالة تاني": {
"en": "Resend the message",
"zh": "重新发送"
},
"بعتناها تاني على ": {
"en": "Sent again to ",
"zh": "已再次发送至 "
},
"أنا أكّدت، سجّل دخول": {
"en": "I confirmed, sign in",
"zh": "我已确认，去登录"
},
"كلمة سر جديدة": {
"en": "New password",
"zh": "新密码"
},
"اكتب كلمة السر الجديدة مرتين، وبعد كده تقدر تسجّل دخول بيها على طول.": {
"en": "Enter the new password twice, then you can sign in with it right away.",
"zh": "请输入两次新密码，之后即可直接登录。"
},
"كلمة السر الجديدة، ٦ حروف على الأقل": {
"en": "New password, at least 6 characters",
"zh": "新密码，至少 6 个字符"
},
"اكتبها تاني": {
"en": "Type it again",
"zh": "再输入一次"
},
"احفظ كلمة السر": {
"en": "Save the password",
"zh": "保存密码"
},
"الكلمتين مش زي بعض. اكتبهم تاني.": {
"en": "The two do not match. Type them again.",
"zh": "两次输入不一致。请重新输入。"
},
"بنحفظ…": {
"en": "Saving…",
"zh": "保存中…"
},
"Global Market — سوق للبيع والشراء": {
"en": "Global Market — buy and sell",
"zh": "Global Market — 买卖市场"
},
"سوق للبيع والشراء: انشر إعلانك مجانًا، المشتري يلاقي اللي بيدوّر عليه، والاتنين يتكلموا مع بعض مباشرة.": {
"en": "Buy and sell: post your listing free, find what you are looking for, and talk to each other directly.",
"zh": "买卖市场：免费发布商品，买家找到所需，双方直接沟通。"
},
"النشر مجاني للكل، ومفيش أي عمولة ومفيش أي رسوم على حد دلوقتي. ومفيش دفع أونلاين على الموقع: البايع والمشتري بيتفقوا ويتقاضوا مباشرة.": {
"en": "Posting is free for everyone, with no commission and no fees right now. There is no online payment on the site: buyer and seller agree and pay each other directly.",
"zh": "所有人免费发布，目前不收佣金和任何费用。网站不处理在线支付：买卖双方直接商定并付款。"
},
"مفيش أي دفع على الموقع ده.": {
"en": "No payment on this site.",
"zh": "本站不处理任何付款。"
},
"اتفق مع البايع مباشرة، عاين الحاجة قبل ما تدفع أي حاجة، واتقابلوا في مكان عام. التبليغ عن إعلان مش بيرجّع فلوس.": {
"en": "Agree with the seller directly, inspect the item before paying anything, and meet in a public place. Reporting a listing does not get money back.",
"zh": "请直接与卖家商定，付款前先验货，在公共场所见面。举报商品不会退款。"
},
"انشر اللي بتبيعه مجانًا، مع صورة وسعر ورقم تليفونك.": {
"en": "Post what you are selling for free, with a photo, price and phone number.",
"zh": "免费发布你要卖的东西，附上照片、价格和电话。"
},
"المشتري يدوّر، وبعدين يتصل أو يراسلك على واتساب.": {
"en": "The buyer searches, then calls or messages you on WhatsApp.",
"zh": "买家搜索后通过电话或 WhatsApp 联系你。"
},
"تتفقوا وتتقاضوا مباشرة. مفيش أي فلوس بتتحرك على الموقع، ومفيش عمولة على حد.": {
"en": "You agree and pay each other directly. No money moves through the site, and no commission from anyone.",
"zh": "双方直接商定并付款。网站不涉及资金流转，也不向任何人收取佣金。"
},
"لاحقًا، لما السوق يكبر، ممكن نضيف عمولة صغيرة، وهنعلنها بوضوح قبل ما تبدأ. النهارده مفيش أي رسوم على حد.": {
"en": "Later, as the market grows, we may add a small commission and will announce it clearly before it starts. Today there are no fees for anyone.",
"zh": "将来市场扩大后可能加收少量佣金，开始前会明确通知。目前不向任何人收费。"
},
"تصفح": {
"en": "Browse",
"zh": "浏览"
},
"إعلاناتي (": {
"en": "My listings (",
"zh": "我的商品 ("
},
"مسح الفلاتر": {
"en": "Clear filters",
"zh": "清除筛选"
},
"إعلان جديد": {
"en": "New listing",
"zh": "新商品"
},
"بتبيع إيه؟": {
"en": "What are you selling?",
"zh": "你在卖什么？"
},
"السعر (اختياري)": {
"en": "Price (optional)",
"zh": "价格（可选）"
},
"الفئة": {
"en": "Category",
"zh": "分类"
},
"الدولة": {
"en": "Country",
"zh": "国家"
},
"المدينة": {
"en": "City",
"zh": "城市"
},
"رقم الموبايل مع كود الدولة (واتساب)": {
"en": "Mobile number with country code (WhatsApp)",
"zh": "手机号含国家代码（WhatsApp）"
},
"تفاصيل (اختياري)": {
"en": "Details (optional)",
"zh": "详情（可选）"
},
"اعرض رقمي على الإعلان. لو سيبته مقفول، المشتري يوصلك على واتساب برضه.": {
"en": "Show my number on the listing. If you leave it off, buyers can still reach you on WhatsApp.",
"zh": "在商品上显示我的号码。若关闭，买家仍可通过 WhatsApp 联系你。"
},
"صورة (اختياري)": {
"en": "Photo (optional)",
"zh": "照片（可选）"
},
"انشر الإعلان": {
"en": "Post the listing",
"zh": "发布商品"
},
"إلغاء": {
"en": "Cancel",
"zh": "取消"
},
"رقمك بيظهر للمشتري عشان يوصلك مباشرة. متكتبش رقم مش بتاعك.": {
"en": "Your number is shown to buyers so they can reach you directly. Do not use someone else's number.",
"zh": "买家会看到你的号码以便直接联系。请勿使用他人号码。"
},
"إعلاناتك": {
"en": "Your listings",
"zh": "你的商品"
},
"الإعلانات اللي نشرتها من الحساب ده.": {
"en": "The listings you posted from this account.",
"zh": "你用此账号发布的商品。"
},
"كل اللي يفتح اللينك بيشوف نفس الإعلانات.": {
"en": "Everyone who opens the link sees the same listings.",
"zh": "打开链接的人看到的商品都相同。"
},
"سياسة المراجعة والاعتراضات": {
"en": "Moderation and appeals policy",
"zh": "审核与申诉政策"
},
"أقسام الموقع": {
"en": "Site sections",
"zh": "网站栏目"
},
"دوّر: آيفون، كنبة، جاكيت، كهربائي...": {
"en": "Search: iPhone, sofa, jacket, electrician...",
"zh": "搜索：iPhone、沙发、夹克、电工..."
},
"مثال: آيفون ١٣، ١٢٨ جيجا": {
"en": "e.g. iPhone 13, 128GB",
"zh": "例如：iPhone 13，128GB"
},
"مثال: ٣٢٠ دولار، أو سيبها فاضية للسعر على السؤال": {
"en": "e.g. 320 dollars, or leave it empty for price on request",
"zh": "例如：320 美元，或留空表示价格面议"
},
"مثال: بنغازي": {
"en": "e.g. Benghazi",
"zh": "例如：班加西"
},
"الحالة، المقاس، إيه اللي جوه، أي حاجة تفيد المشتري": {
"en": "Condition, size, what is included, anything that helps the buyer",
"zh": "成色、尺寸、包含内容，以及任何对买家有用的信息"
},
"مفيش إعلانات على Global Market": {
"en": "No listings on Global Market",
"zh": "Global Market 暂无商品"
}
};
    var META = {
        ar: {
            title: 'Global Market — سوق للبيع والشراء',
            desc: 'سوق للبيع والشراء: انشر إعلانك مجانًا، المشتري يلاقيه ويتكلم معاك مباشرة. لا دفع على الموقع ولا عمولة.',
            locale: 'ar_AR'
        },
        en: {
            title: 'Global Market — buy and sell, free to post',
            desc: 'Buy and sell: post your listing free, buyers contact you directly. No payment on the site and no commission.',
            locale: 'en_US'
        },
        zh: {
            title: 'Global Market — 免费发布，买卖自由',
            desc: '买卖市场：免费发布商品，买家直接联系你。网站不处理付款，也不收取佣金。',
            locale: 'zh_CN'
        }
    };
    var LANG_LABEL = { ar: 'عربي', en: 'English', zh: '中文' };

    function t(text) {
        if (LANG === 'ar') return text;
        var row = I18N[text];
        return row && row[LANG] ? row[LANG] : text;
    }

    function readLang() {
        try {
            var saved = window.localStorage.getItem(LANG_KEY);
            if (saved && LANGS.indexOf(saved) !== -1) return saved;
        } catch (e) {}
        return 'ar';
    }

    function applyMeta() {
        var meta = META[LANG] || META.ar;
        document.title = meta.title;
        var pairs = [
            ['meta[name="description"]', meta.desc],
            ['meta[property="og:title"]', meta.title],
            ['meta[property="og:description"]', meta.desc],
            ['meta[property="og:locale"]', meta.locale],
            ['meta[name="twitter:title"]', meta.title],
            ['meta[name="twitter:description"]', meta.desc]
        ];
        pairs.forEach(function (pair) {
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
        LANGS.forEach(function (code) {
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'lang-btn' + (code === LANG ? ' is-active' : '');
            button.textContent = LANG_LABEL[code];
            button.setAttribute('lang', code === 'zh' ? 'zh-Hans' : code);
            button.addEventListener('click', function () {
                if (code === LANG) return;
                LANG = code;
                try { window.localStorage.setItem(LANG_KEY, code); } catch (e) {}
                applyLang();
            });
            host.appendChild(button);
        });
    }

    function applyLang() {
        var html = document.documentElement;
        html.setAttribute('lang', LANG === 'zh' ? 'zh-Hans' : LANG);
        html.setAttribute('dir', LANG === 'ar' ? 'rtl' : 'ltr');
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
            price: '3,200 د.ل',
            title: { ar: 'آيفون 13، 128 جيجا، مستعمل', en: 'iPhone 13, 128GB, used', zh: 'iPhone 13，128GB，二手' },
            desc: {
                ar: 'مستعمل سنة، البطارية 89%، مع الكرتونة والشاحن. الشاشة سليمة.',
                en: 'Used for a year, battery at 89%, box and charger included. Screen is clean.',
                zh: '使用一年，电池 89%，含原包装和充电器，屏幕完好。'
            },
            city: { ar: 'بنغازي', en: 'Benghazi', zh: '班加西' },
            country: { ar: 'ليبيا', en: 'Libya', zh: '利比亚' }
        },
        {
            id: 'sample-car', sample: true, category: 'cars', photo: 'samples/car.jpg',
            price: '55,000 د.ل',
            title: { ar: 'تويوتا كورولا 2015، أوتوماتيك', en: 'Toyota Corolla 2015, automatic', zh: '丰田卡罗拉 2015，自动挡' },
            desc: {
                ar: 'ماشية 140 ألف كم، صيانة دورية، تكييف شغال، مفيش حوادث.',
                en: '140,000 km, serviced regularly, working air conditioning, no accidents.',
                zh: '行驶 14 万公里，定期保养，空调正常，无事故。'
            },
            city: { ar: 'بنغازي', en: 'Benghazi', zh: '班加西' },
            country: { ar: 'ليبيا', en: 'Libya', zh: '利比亚' }
        },
        {
            id: 'sample-laptop', sample: true, category: 'electronics', photo: 'samples/laptop.jpg',
            price: '2,400 د.ل',
            title: { ar: 'لابتوب لينوفو 14 بوصة، i5', en: 'Lenovo laptop 14 inch, i5', zh: '联想笔记本 14 英寸，i5' },
            desc: {
                ar: 'رام 8 جيجا، هارد 256 SSD، بطارية بتقعد 5 ساعات، مع الشاحن.',
                en: '8GB RAM, 256GB SSD, battery lasts about 5 hours, charger included.',
                zh: '8GB 内存，256GB 固态硬盘，续航约 5 小时，含充电器。'
            },
            city: { ar: 'طرابلس', en: 'Tripoli', zh: '的黎波里' },
            country: { ar: 'ليبيا', en: 'Libya', zh: '利比亚' }
        },
        {
            id: 'sample-jacket', sample: true, category: 'clothing', photo: 'samples/jacket.jpg',
            price: '120 د.ل',
            title: { ar: 'جاكيت شتوي رجالي، مقاس L', en: "Men's winter jacket, size L", zh: '男士冬季外套，L 码' },
            desc: {
                ar: 'لبس مرة واحدة، لون كحلي، دافي ومقاوم للمية.',
                en: 'Worn once, navy blue, warm and water resistant.',
                zh: '只穿过一次，藏青色，保暖防泼水。'
            },
            city: { ar: 'بنغازي', en: 'Benghazi', zh: '班加西' },
            country: { ar: 'ليبيا', en: 'Libya', zh: '利比亚' }
        },
        {
            id: 'sample-sofa', sample: true, category: 'furniture', photo: 'samples/sofa.jpg',
            price: '1,800 د.ل',
            title: { ar: 'كنبة 3 مقاعد، قماش بيج', en: 'Three seat sofa, beige fabric', zh: '三人布艺沙发，米色' },
            desc: {
                ar: 'حالة ممتازة، مقاس 210 سم، مفيش أي خدوش.',
                en: 'Excellent condition, 210 cm wide, no scratches.',
                zh: '状况良好，宽 210 厘米，无划痕。'
            },
            city: { ar: 'مصراتة', en: 'Misrata', zh: '米苏拉塔' },
            country: { ar: 'ليبيا', en: 'Libya', zh: '利比亚' }
        },
        {
            id: 'sample-gift', sample: true, category: 'gifts', photo: 'samples/gift.jpg',
            price: '150 د.ل',
            title: { ar: 'بوكس هدية مع ورد', en: 'Gift box with flowers', zh: '礼盒配鲜花' },
            desc: {
                ar: 'بوكس شوكولاتة وبطاقة تهنئة مع بوكيه ورد صغير.',
                en: 'Chocolate box and a greeting card with a small bouquet.',
                zh: '巧克力礼盒和贺卡，附小束鲜花。'
            },
            city: { ar: 'طرابلس', en: 'Tripoli', zh: '的黎波里' },
            country: { ar: 'ليبيا', en: 'Libya', zh: '利比亚' }
        },
        {
            id: 'sample-bike', sample: true, category: 'sports', photo: 'samples/bike.jpg',
            price: '900 د.ل',
            title: { ar: 'عجلة جبلية 26 بوصة', en: 'Mountain bike, 26 inch', zh: '26 英寸山地自行车' },
            desc: {
                ar: '21 سرعة، فرامل شغالة، الكاوتش جديد.',
                en: '21 speeds, working brakes, new tyres.',
                zh: '21 速，刹车正常，新轮胎。'
            },
            city: { ar: 'بنغازي', en: 'Benghazi', zh: '班加西' },
            country: { ar: 'ليبيا', en: 'Libya', zh: '利比亚' }
        },
        {
            id: 'sample-books', sample: true, category: 'books', photo: 'samples/books.jpg',
            price: '60 د.ل',
            title: { ar: 'مجموعة كتب مستعملة', en: 'Bundle of used books', zh: '二手图书一套' },
            desc: {
                ar: '6 كتب متنوعة، حالة كويسة، للبيع مع بعض.',
                en: 'Six mixed books in good condition, sold together.',
                zh: '六本不同类型的书，状况良好，一起出售。'
            },
            city: { ar: 'طرابلس', en: 'Tripoli', zh: '的黎波里' },
            country: { ar: 'ليبيا', en: 'Libya', zh: '利比亚' }
        }
    ];

    function pick(value) {
        if (value == null) return '';
        if (typeof value === 'string') return value;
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

    LANG = readLang();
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
                        createdAt: new Date(row.created_at).getTime()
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
        if (n === 1) return t('إعلان واحد');
        if (n === 2) return t('إعلانين');
        if (n <= 10) return n + t(' إعلانات');
        return n + t(' إعلان');
    }

    function priceText(listing) {
        return listing.price ? listing.price : t('السعر على السؤال');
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
        meta.textContent = pick(listing.city) + ', ' + pick(listing.country) + (listing.sample ? '' : ' · ' + timeAgo(listing.createdAt));
        body.appendChild(title);
        body.appendChild(price);
        body.appendChild(meta);

        card.appendChild(photo);
        card.appendChild(body);
        if (listing.sample) {
            var badge = document.createElement('span');
            badge.className = 'card-badge';
            badge.textContent = t('إعلان تجريبي');
            card.appendChild(badge);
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
            var intro = document.createElement('p');
            intro.className = 'sample-note';
            intro.textContent = t('دي إعلانات تجريبية عشان تشوف شكل الموقع، مش عروض حقيقية ومفيش بايع وراها.');
            results.appendChild(intro);
            sampleRows().forEach(function (listing) { results.appendChild(cardNode(listing)); });
            return;
        }

        if (rows.length === 0) {
            var box = document.createElement('div');
            box.className = 'empty';
            var heading = document.createElement('p');
            heading.className = 'empty-title';
            heading.textContent = state.listings.length === 0 ? t('مفيش إعلانات لسه') : t('مفيش نتايج للفلتر ده');
            var note = document.createElement('p');
            note.className = 'note';
            note.textContent = state.listings.length === 0
                ? t('كن أول واحد ينشر. إعلانك بيظهر لكل اللي يفتح اللينك.')
                : t('جرّب فئة تانية، أو امسح الفلاتر.');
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

        if (listing.sample) {
            var detailBadge = document.createElement('p');
            detailBadge.className = 'detail-badge';
            detailBadge.textContent = t('إعلان تجريبي');
            wrap.appendChild(detailBadge);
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
        meta.textContent = categoryLabel(listing.category) + ' · ' + pick(listing.city) + ', ' + pick(listing.country) + (listing.sample ? '' : ' · ' + timeAgo(listing.createdAt));
        wrap.appendChild(meta);

        if (listing.desc) {
            var desc = document.createElement('p');
            desc.className = 'detail-desc';
            desc.textContent = pick(listing.desc);
            wrap.appendChild(desc);
        }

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
