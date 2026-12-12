// Ferhat Turizm — Gerçek Çalışan 4 Dilli (TR / EN / AZ / AR + RTL) Çeviri Motoru
// Tüm 21 HTML sayfasında anlık DOM çevirisi, Arapça RTL düzeni ve localStorage kalıcılığı sağlar.

(function () {
  "use strict";

  const SOZLUK = {
    // --- NAVBAR & MEGA MENÜ ---
    "Anasayfa": { en: "Home", az: "Ana Səhifə", ar: "الرئيسية" },
    "Seferler & Keşif": { en: "Flights & Explore", az: "Səfərlər və Kəşf", ar: "الرحلات والاستكشاف" },
    "Kurumsal & Destek": { en: "Corporate & Support", az: "Korporativ və Dəstək", ar: "الشركة والدعم" },
    "Ulaşım & Rezervasyon": { en: "Transport & Booking", az: "Nəqliyyat və Rezervasiya", ar: "النقل والحجز" },
    "Keşif & Güvence": { en: "Explore & Protection", az: "Kəşf və Təminat", ar: "الاستكشاف والحماية" },
    "Kurumsal & Ekip": { en: "Corporate & Crew", az: "Korporativ və Komanda", ar: "الشركة والطاقم" },
    "Destek & Yasal": { en: "Support & Legal", az: "Dəstək və Hüquqi", ar: "الدعم والقانوني" },
    "Bilet Al & Rezervasyon": { en: "Book Tickets", az: "Bilet Al və Rezervasiya", ar: "حجز التذاكر" },
    "4 başkent arası tarifeli seferler": { en: "Scheduled routes across 4 capitals", az: "4 paytaxt arası cədvəlli səfərlər", ar: "رحلات مجدولة بين 4 عواصم" },
    "Turlar & Kategoriler": { en: "Tours & Categories", az: "Turlar və Kateqoriyalar", ar: "الجولات والفئات" },
    "Kültür, ekspres ve VIP turlar": { en: "Culture, express & VIP tours", az: "Mədəniyyət, ekspres və VIP turlar", ar: "جولات ثقافية وسريعة وفاخرة" },
    "Hava & Kara Filomuz": { en: "Air & Ground Fleet", az: "Hava və Quru Donanmamız", ar: "أسطولنا الجوي والبري" },
    "3 modern uçak ve 80 VIP araç": { en: "3 modern jets & 80 VIP coaches", az: "3 müasir təyyarə və 80 VIP nəqliyyat", ar: "3 طائرات حديثة و80 مركبة فاخرة" },
    "Canlı Radar & Hatlar": { en: "Live Radar & Routes", az: "Canlı Radar və Xətlər", ar: "الرادار المباشر والمسارات" },
    "Anlık telemetri ve sefer saatleri": { en: "Live telemetry & timetables", az: "Anlıq telemetriya və səfər saatları", ar: "التتبع المباشر ومواعيد الرحلات" },
    "Şehir Tanıtım Rehberi": { en: "City Travel Guide", az: "Şəhər Tanıtım Bələdçisi", ar: "دليل المدن السياحي" },
    "Bakü, Dubai, Riyad ve Kahire": { en: "Baku, Dubai, Riyadh & Cairo", az: "Bakı, Dubay, Riyad və Qahirə", ar: "باكو ودبي والرياض والقاهرة" },
    "Şube Tanıtımı & VIP": { en: "Branches & VIP Lounges", az: "Filiallar və VIP Salonlar", ar: "الفروع وصالات كبار الشخصيات" },
    "Temsilcilikler ve bekleme salonları": { en: "Offices & CIP waiting lounges", az: "Nümayəndəliklər və gözləmə salonları", ar: "المكاتب وصالات الانتظار الفاخرة" },
    "Seyahat Blogu": { en: "Travel Blog", az: "Səyahət Bloqu", ar: "مدونة السفر" },
    "Rota notları, gastronomi ve vize": { en: "Route notes, dining & visas", az: "Marşrut qeydləri, mətbəx və viza", ar: "مسارات ومطاعم ونصائح التأشيرات" },
    "Seyahat Sigortası": { en: "Travel Insurance", az: "Səyahət Sığortası", ar: "تأمين السفر" },
    "50.000€ teminat ve prim hesapla": { en: "€50,000 cover & calculator", az: "50.000€ təminat və hesablayıcı", ar: "تغطية 50,000 يورو وحاسبة القسط" },
    "Hakkımızda": { en: "About Us", az: "Haqqımızda", ar: "من نحن" },
    "Vizyon, misyon ve tarihimiz": { en: "Vision, mission & heritage", az: "Vizyon, missiya və tariximiz", ar: "الرؤية والرسالة وتاريخنا" },
    "Personel & Kabin Hizmetleri": { en: "Crew & Cabin Services", az: "Heyət və Kabin Xidmətləri", ar: "الطاقم وخدمات المقصورة" },
    "Kaptanlar, ekip ve gurme ikram": { en: "Captains, crew & gourmet dining", az: "Kapitanlar, heyət və gurme ikram", ar: "الطيارون والضيافة الفاخرة" },
    "Referanslar & Ortaklar": { en: "References & Partners", az: "Referanslar və Tərəfdaşlar", ar: "الشركاء والاعتمادات" },
    "Kurumsal iş birlikleri ve ödüller": { en: "Corporate partners & awards", az: "Korporativ əməkdaşlıq və mükafatlar", ar: "الشراكات المؤسسية والجوائز" },
    "Kariyer & İş Başvurusu": { en: "Careers & Jobs", az: "Karyera və İş Müraciəti", ar: "الوظائف والتقديم" },
    "Açık pozisyonlar ve online CV": { en: "Open roles & online CV", az: "Açıq vakansiyalar və onlayn CV", ar: "الوظائف الشاغرة والسيرة الذاتية" },
    "İletişim & Çağrı Merkezi": { en: "Contact & 24/7 Desk", az: "Əlaqə və Çağrı Mərkəzi", ar: "التواصل ومركز الاتصال" },
    "7/24 destek ve sosyal medya": { en: "24/7 support & social channels", az: "7/24 dəstək və sosial media", ar: "دعم على مدار الساعة والتواصل" },
    "Memnuniyet Anketi": { en: "Satisfaction Survey", az: "Məmnuniyyət Sorğusu", ar: "استبيان الرضا" },
    "Deneyiminizi puanlayın, %5 kazanın": { en: "Rate your trip, earn 5% off", az: "Təcrübənizi qiymətləndirin, 5% qazanın", ar: "قيّم رحلتك واحصل على خصم 5%" },
    "Sıkça Sorulan Sorular": { en: "Frequently Asked Questions", az: "Tez-tez Verilən Suallar", ar: "الأسئلة الشائعة" },
    "Bagaj hakları, kurallar ve vize": { en: "Baggage, policies & visas", az: "Baqaj haqqı, qaydalar və viza", ar: "الأمتعة والسياسات والتأشيرات" },
    "KVKK & Gizlilik": { en: "Privacy & Data Policy", az: "Məxfilik və Məlumat Siyasəti", ar: "الخصوصية وحماية البيانات" },
    "Aydınlatma, çerezler ve haklarınız": { en: "Notices, cookies & your rights", az: "Məlumatlandırma, kukilər və hüquqlar", ar: "الإفصاح وملفات الارتباط وحقوقك" },
    "Hızlı ara...": { en: "Quick search...", az: "Sürətli axtar...", ar: "بحث سريع..." },
    "Sepet": { en: "Cart", az: "Səbət", ar: "السلة" },
    "Kayıt Ol": { en: "Sign Up", az: "Qeydiyyat", ar: "إنشاء حساب" },
    "Giriş Yap": { en: "Sign In", az: "Daxil Ol", ar: "تسجيل الدخول" },
    "Profilim": { en: "My Profile", az: "Profilim", ar: "ملفي الشخصي" },
    "Biletlerim": { en: "My Tickets", az: "Biletlərim", ar: "تذاكري" },
    "Favorilerim": { en: "My Favorites", az: "Sevimlilərim", ar: "المفضلة" },
    "Çıkış Yap": { en: "Sign Out", az: "Çıxış", ar: "تسجيل الخروج" },
    "Para Birimi (Canlı Kur)": { en: "Currency (Live Rate)", az: "Valyuta (Canlı Məzənnə)", ar: "العملة (سعر مباشر)" },

    // --- ANASAYFA HERO & ÇOK-MODLU ARAMA ---
    "Ortadoğu'nun En Prestijli Karşılıklı Tur Markası": { en: "The Middle East's Premier Two-Way Travel Brand", az: "Yaxın Şərqin Ən Prestijli Qarşılıqlı Tur Brendi", ar: "العلامة الأرقى للرحلات المتبادلة في الشرق الأوسط" },
    "Bakü, Dubai, Riyad ve Kahire Arasında Seçkin Seyahat": { en: "Distinguished Travel Across Baku, Dubai, Riyadh & Cairo", az: "Bakı, Dubay, Riyad və Qahirə Arasında Seçkin Səyahət", ar: "سفر فاخر بين باكو ودبي والرياض والقاهرة" },
    "3 modern yolcu uçağımız ve 80 araçlık lüks karayolu filomuz ile Ortadoğu metropolleri arasında kesintisiz, konforlu ve çift yönlü tur deneyimi sizi bekliyor.": {
      en: "Seamless, comfortable two-way journeys across Middle East capitals with our 3 private aircraft and 80 luxury VIP coaches.",
      az: "3 müasir sərnişin təyyarəmiz və 80 nəqliyyatlıq lüks quru donanmamızla Yaxın Şərq paytaxtları arasında fasiləsiz və komfortlu səyahət sizi gözləyir.",
      ar: "رحلات متبادلة مريحة وسلسة بين عواصم الشرق الأوسط عبر 3 طائرات حديثة وأسطول بري فاخر من 80 مركبة."
    },
    "Bakü Şubesi": { en: "Baku Branch", az: "Bakı Filialı", ar: "فرع باكو" },
    "Dubai Şubesi": { en: "Dubai Branch", az: "Dubay Filialı", ar: "فرع دبي" },
    "Riyad Şubesi": { en: "Riyadh Branch", az: "Riyad Filialı", ar: "فرع الرياض" },
    "Kahire Şubesi": { en: "Cairo Branch", az: "Qahirə Filialı", ar: "فرع القاهرة" },
    "Hemen Sefer & Bilet Ara": { en: "Search Flights & Tickets", az: "Səfər və Bilet Axtar", ar: "ابحث عن الرحلات والتذاكر" },
    "Popüler Turları Keşfet": { en: "Explore Popular Tours", az: "Populyar Turları Kəşf Et", ar: "استكشف الجولات المميزة" },
    "Özel Kampanyalar & Fırsatlar": { en: "Special Offers & Deals", az: "Xüsusi Kampaniyalar və Fürsətlər", ar: "العروض والخصومات الخاصة" },
    "Tanıtım Filmini İzle (03:00)": { en: "Watch Brand Film (03:00)", az: "Tanıtım Filminə Bax (03:00)", ar: "شاهد الفيلم التعريفي (03:00)" },
    "Tüm Seferler": { en: "All Routes", az: "Bütün Səfərlər", ar: "جميع الرحلات" },
    "Hava Yolu (3 Uçak)": { en: "Airlines (3 Jets)", az: "Hava Yolu (3 Təyyarə)", ar: "الطيران (3 طائرات)" },
    "Kara Filosu (80 Araç)": { en: "Coach Fleet (80 VIP)", az: "Quru Donanması (80 VIP)", ar: "الأسطول البري (80 مركبة)" },
    "Karşılıklı Tur": { en: "Round-Trip Tour", az: "Qarşılıqlı Tur", ar: "جولة متبادلة" },
    "PNR & Check-In": { en: "PNR & Check-In", az: "PNR və Check-In", ar: "رمز الحجز وإنهاء الإجراءات" },
    "Uçuş Durumu": { en: "Flight Status", az: "Uçuş Statusu", ar: "حالة الرحلة" },
    "Kalkış Şubesi": { en: "Departure Hub", az: "Çıxış Filialı", ar: "مدينة المغادرة" },
    "Varış Şubesi": { en: "Arrival Hub", az: "Gəliş Filialı", ar: "مدينة الوصول" },
    "Gidiş Tarihi": { en: "Departure Date", az: "Gediş Tarixi", ar: "تاريخ المغادرة" },
    "Dönüş Tarihi": { en: "Return Date", az: "Qayıdış Tarixi", ar: "تاريخ العودة" },
    "Ulaşım Türü": { en: "Transport Type", az: "Nəqliyyat Növü", ar: "نوع النقل" },
    "Yolcu Sayısı": { en: "Passengers", az: "Sərnişin Sayı", ar: "عدد المسافرين" },
    "Sefer Ara": { en: "Search", az: "Səfər Axtar", ar: "بحث" },
    "Check-In Sorgula": { en: "Check-In Now", az: "Check-In Yoxla", ar: "استعلام وإنهاء الإجراءات" },
    "Canlı Durumu Göster": { en: "Track Flight", az: "Canlı Statusa Bax", ar: "عرض الحالة المباشرة" },

    // --- ANASAYFA BÖLÜMLER ---
    "Karşılıklı Sefer Ağımız": { en: "Two-Way Route Network", az: "Qarşılıqlı Səfər Şəbəkəmiz", ar: "شبكة الرحلات المتبادلة" },
    "Öne Çıkan Ortadoğu Turlarımız": { en: "Featured Middle East Tours", az: "Seçilmiş Yaxın Şərq Turlarımız", ar: "أبرز جولات الشرق الأوسط" },
    "Kişi Başı": { en: "Per Person", az: "Nəfər Başı", ar: "للشخص الواحد" },
    "g": { en: "d", az: "g", ar: "ي" },
    "s": { en: "h", az: "s", ar: "س" },
    "dk": { en: "min", az: "dəq", ar: "د" },
    "koltuğunu kaldır": { en: "remove seat", az: "oturacağını sil", ar: "إزالة المقعد" },
    "bebek kucakta seyahat eder · beşik sırası önerilir": { en: "infant(s) travel on a lap · bassinet row recommended", az: "körpə qucaqda səyahət edir · beşik sırası tövsiyə olunur", ar: "رضيع يسافر في الحضن · يُنصح بصف السرير" },
    "boş": { en: "free", az: "boş", ar: "شاغر" },
    "acil çıkış": { en: "exit row", az: "təcili çıxış", ar: "مخرج طوارئ" },
    "bebek beşiği": { en: "bassinet", az: "körpə beşiyi", ar: "سرير رضيع" },
    "dolu": { en: "taken", az: "dolu", ar: "محجوز" },
    "seçili": { en: "selected", az: "seçilmiş", ar: "محدد" },
    "ÇIKIŞ": { en: "EXIT", az: "ÇIXIŞ", ar: "مخرج" },
    "Koltuk ayrıntısı için haritada bir koltuğun üzerine gelin ya da ok tuşlarıyla gezinin.": { en: "Hover a seat on the map or use the arrow keys to see its details.", az: "Təfərrüat üçün xəritədə oturacağın üzərinə gəlin və ya ox düymələrindən istifadə edin.", ar: "مرّر فوق مقعد على المخطط أو استخدم مفاتيح الأسهم لرؤية تفاصيله." },
    "Bu koltuk dolu": { en: "This seat is taken", az: "Bu oturacaq doludur", ar: "هذا المقعد محجوز" },
    "için seçildi": { en: "— seat assigned", az: "üçün seçildi", ar: "— تم تعيين المقعد" },
    "Boş": { en: "Free", az: "Boş", ar: "شاغر" },
    "dokunarak atayın": { en: "tap to assign", az: "toxunaraq təyin edin", ar: "المس للتعيين" },
    "Sıra": { en: "Row", az: "Sıra", ar: "الصف" },
    "Acil çıkış sırasında 15 yaş altı yolcular ve bebekli yolcular oturamaz.": { en: "Passengers under 15 and those travelling with infants cannot sit in exit rows.", az: "15 yaşdan kiçik və körpəli sərnişinlər təcili çıxış sırasında otura bilməz.", ar: "لا يمكن للمسافرين دون 15 عامًا أو المرافقين لرضّع الجلوس في صف الطوارئ." },
    "Üye": { en: "Member", az: "Üzv", ar: "عضو" },
    "iletişim kişisi": { en: "contact person", az: "əlaqə şəxsi", ar: "جهة الاتصال" },
    "Ad Soyad (pasaporttaki gibi)": { en: "Full name (as in passport)", az: "Ad Soyad (pasportdakı kimi)", ar: "الاسم الكامل (كما في الجواز)" },
    "T.C. / Pasaport No": { en: "ID / Passport No", az: "Şəxsiyyət / Pasport No", ar: "رقم الهوية / الجواز" },
    "yolcu": { en: "passenger", az: "sərnişin", ar: "مسافر" },
    "Seçilmedi": { en: "Not selected", az: "Seçilməyib", ar: "لم يُحدد" },
    "Ekstra hizmet seçilmedi": { en: "No extra services", az: "Əlavə xidmət seçilməyib", ar: "لا خدمات إضافية" },
    "koltuk": { en: "seat", az: "oturacaq", ar: "مقعد" },
    "saat": { en: "hours", az: "saat", ar: "ساعة" },
    "Fiyat gidiş-dönüş içindir.": { en: "Price is for a round trip.", az: "Qiymət gediş-dönüş üçündür.", ar: "السعر لرحلة ذهاب وعودة." },
    "koltuk seçildi": { en: "seats chosen", az: "oturacaq seçildi", ar: "مقاعد محددة" },
    "hizmet seçildi": { en: "services chosen", az: "xidmət seçildi", ar: "خدمات محددة" },
    "Kalkış ve varış şehri aynı olamaz.": { en: "Departure and arrival cities cannot be the same.", az: "Gediş və çatış şəhəri eyni ola bilməz.", ar: "لا يمكن أن تكون مدينتا المغادرة والوصول متطابقتين." },
    "Gidiş tarihi bugünden önce olamaz.": { en: "Departure date cannot be in the past.", az: "Gediş tarixi keçmişdə ola bilməz.", ar: "لا يمكن أن يكون تاريخ المغادرة في الماضي." },
    "Dönüş tarihi gidiş tarihinden önce olamaz.": { en: "Return date cannot be before departure.", az: "Dönüş tarixi gedişdən əvvəl ola bilməz.", ar: "لا يمكن أن يسبق تاريخ العودة تاريخ المغادرة." },
    "Bu seferde yeterli boş koltuk yok, başka bir saat seçin.": { en: "Not enough free seats on this departure; choose another time.", az: "Bu səfərdə kifayət qədər boş yer yoxdur, başqa saat seçin.", ar: "لا توجد مقاعد كافية في هذه الرحلة، اختر موعدًا آخر." },
    "yolcu için": { en: "passengers: choose", az: "sərnişin üçün", ar: "مسافرين: اختر" },
    "koltuk daha seçin.": { en: "more seat(s).", az: "oturacaq daha seçin.", ar: "مقعدًا إضافيًا." },
    "Acil çıkış sırasında çocuklar ve bebekli yolcular oturamaz": { en: "Children and passengers with infants cannot sit in exit rows", az: "Uşaqlar və körpəli sərnişinlər təcili çıxış sırasında otura bilməz", ar: "لا يمكن للأطفال والمرافقين لرضّع الجلوس في صف الطوارئ" },
    "ad ve soyadı girin.": { en: "enter first and last name.", az: "ad və soyad daxil edin.", ar: "أدخل الاسم الأول واسم العائلة." },
    "geçerli bir kimlik/pasaport numarası girin.": { en: "enter a valid ID/passport number.", az: "etibarlı şəxsiyyət/pasport nömrəsi daxil edin.", ar: "أدخل رقم هوية/جواز صالحًا." },
    "doğum tarihini girin.": { en: "enter the date of birth.", az: "doğum tarixini daxil edin.", ar: "أدخل تاريخ الميلاد." },
    "doğum tarihi yolcu türüyle uyuşmuyor.": { en: "date of birth does not match the passenger type.", az: "doğum tarixi sərnişin növünə uyğun deyil.", ar: "تاريخ الميلاد لا يطابق فئة المسافر." },
    "Geçerli bir telefon numarası girin.": { en: "Enter a valid phone number.", az: "Etibarlı telefon nömrəsi daxil edin.", ar: "أدخل رقم هاتف صالحًا." },
    "Geçerli bir e-posta adresi girin.": { en: "Enter a valid email address.", az: "Etibarlı e-poçt ünvanı daxil edin.", ar: "أدخل بريدًا إلكترونيًا صالحًا." },
    "Devam etmek için KVKK onayını işaretleyin.": { en: "Tick the data-privacy consent to continue.", az: "Davam etmək üçün məlumat razılığını işarələyin.", ar: "حدد الموافقة على حماية البيانات للمتابعة." },
    "dolu, başka bir koltuk seçin.": { en: "is taken, choose another seat.", az: "doludur, başqa oturacaq seçin.", ar: "محجوز، اختر مقعدًا آخر." },
    "Acil çıkış sırasında 15 yaş altı yolcular oturamaz.": { en: "Passengers under 15 cannot sit in exit rows.", az: "15 yaşdan kiçik sərnişinlər təcili çıxışda otura bilməz.", ar: "لا يمكن لمن هم دون 15 عامًا الجلوس في صف الطوارئ." },
    "Tüm yolcuların koltuğu zaten seçili.": { en: "All passengers already have seats.", az: "Bütün sərnişinlərin oturacağı artıq seçilib.", ar: "لجميع المسافرين مقاعد بالفعل." },
    "Koltuklar ücretsiz olarak atandı": { en: "Seats assigned free of charge", az: "Oturacaqlar pulsuz təyin edildi", ar: "تم تعيين المقاعد مجانًا" },
    "Bu araçta yan yana yeterli boş koltuk yok; başka bir araç ya da sefer deneyin.": { en: "Not enough adjacent free seats; try another vehicle or departure.", az: "Yan-yana kifayət qədər boş yer yoxdur; başqa nəqliyyat və ya səfər seçin.", ar: "لا توجد مقاعد متجاورة كافية؛ جرّب مركبة أو رحلة أخرى." },
    "Yan yana koltuklar ayrıldı": { en: "Adjacent seats reserved", az: "Yan-yana oturacaqlar ayrıldı", ar: "تم حجز مقاعد متجاورة" },
    "Araç değiştiği için koltuk seçimleriniz sıfırlandı.": { en: "Seat choices were reset because the vehicle changed.", az: "Nəqliyyat dəyişdiyi üçün oturacaq seçimləri sıfırlandı.", ar: "أُعيد ضبط المقاعد لتغيّر المركبة." },
    "Yeni tarihte dolu olan koltuklar seçimden çıkarıldı.": { en: "Seats taken on the new date were removed.", az: "Yeni tarixdə dolu olan oturacaqlar çıxarıldı.", ar: "أُزيلت المقاعد المحجوزة في التاريخ الجديد." },
    "Sefer değiştiği için bazı koltuk seçimleri kaldırıldı.": { en: "Some seats were removed because the departure changed.", az: "Səfər dəyişdiyi üçün bəzi oturacaqlar çıxarıldı.", ar: "أُزيلت بعض المقاعد لتغيّر الرحلة." },
    "uyumsuz koltuklar kaldırıldı": { en: "incompatible seats removed", az: "uyğunsuz oturacaqlar çıxarıldı", ar: "أُزيلت المقاعد غير المتوافقة" },
    "Yolcu bilgileri dolduruldu": { en: "Passenger details filled", az: "Sərnişin məlumatları dolduruldu", ar: "تمت تعبئة بيانات المسافر" },
    "Lütfen bir kupon kodu girin.": { en: "Please enter a coupon code.", az: "Zəhmət olmasa kupon kodu daxil edin.", ar: "يرجى إدخال رمز القسيمة." },
    "Tebrikler!": { en: "Congratulations!", az: "Təbriklər!", ar: "تهانينا!" },
    "Geçersiz veya süresi dolmuş kupon kodu. İpucu: FERHAT2026": { en: "Invalid or expired code. Tip: FERHAT2026", az: "Etibarsız və ya vaxtı keçmiş kod. İpucu: FERHAT2026", ar: "رمز غير صالح أو منتهي. تلميح: FERHAT2026" },
    "Kaptan · ön kapı": { en: "Driver · front door", az: "Sürücü · ön qapı", ar: "السائق · الباب الأمامي" },
    "Arka mutfak · 2 WC": { en: "Rear galley · 2 WC", az: "Arxa mətbəx · 2 WC", ar: "المطبخ الخلفي · دورتا مياه" },
    "Arka mutfak · WC": { en: "Rear galley · WC", az: "Arxa mətbəx · WC", ar: "المطبخ الخلفي · دورة مياه" },
    "WC · bagaj bölümü": { en: "WC · luggage hold", az: "WC · baqaj bölməsi", ar: "دورة مياه · مخزن الأمتعة" },
    "Bagaj bölümü": { en: "Luggage hold", az: "Baqaj bölməsi", ar: "مخزن الأمتعة" },
    "İkram istasyonu": { en: "Refreshment station", az: "İkram stansiyası", ar: "محطة الضيافة" },
    "Orta kapı": { en: "Middle door", az: "Orta qapı", ar: "الباب الأوسط" },
    "Kaptan Arkası Ön Sıra": { en: "Front Row Behind Driver", az: "Sürücü arxası ön sıra", ar: "الصف الأمامي خلف السائق" },
    "VIP Tekli Koltuk": { en: "VIP Single Seat", az: "VIP təkli oturacaq", ar: "مقعد VIP فردي" },
    "Business 2+2 · Ekonomi 3+3": { en: "Business 2+2 · Economy 3+3", az: "Business 2+2 · Ekonom 3+3", ar: "أعمال 2+2 · اقتصادية 3+3" },
    "Business 1+2 · Ekonomi 2+2": { en: "Business 1+2 · Economy 2+2", az: "Business 1+2 · Ekonom 2+2", ar: "أعمال 1+2 · اقتصادية 2+2" },
    "Panoramik ön sıra · 2+1 VIP": { en: "Panoramic front row · 2+1 VIP", az: "Panoramik ön sıra · 2+1 VIP", ar: "صف أمامي بانورامي · 2+1 VIP" },
    "8 sıra tekli VIP koltuk": { en: "8 rows of single VIP seats", az: "8 sıra təkli VIP oturacaq", ar: "8 صفوف من مقاعد VIP فردية" },
    "Sabah Konvoyu": { en: "Morning Coach", az: "Səhər konvoyu", ar: "قافلة الصباح" },
    "Öğleden Sonra": { en: "Afternoon", az: "Günortadan sonra", ar: "بعد الظهر" },
    "Gece Konvoyu": { en: "Night Coach", az: "Gecə konvoyu", ar: "قافلة الليل" },
    "Sabah Paketi": { en: "Morning Package", az: "Səhər paketi", ar: "باقة الصباح" },
    "Öğle Paketi": { en: "Midday Package", az: "Günorta paketi", ar: "باقة الظهيرة" },
    "Akşam Paketi": { en: "Evening Package", az: "Axşam paketi", ar: "باقة المساء" },
    "cam kenarı": { en: "window", az: "pəncərə kənarı", ar: "بجانب النافذة" },
    "koridor": { en: "aisle", az: "dəhliz", ar: "الممر" },
    "orta": { en: "middle", az: "orta", ar: "وسط" },
    "tekli koltuk": { en: "single seat", az: "təkli oturacaq", ar: "مقعد فردي" },
    "Orta koltuk": { en: "Middle seat", az: "Orta oturacaq", ar: "مقعد أوسط" },
    "Tekli koltuk": { en: "Single seat", az: "Təkli oturacaq", ar: "مقعد فردي" },
    "2–11 yaş": { en: "2–11 years", az: "2–11 yaş", ar: "2–11 سنة" },
    "0–2 yaş · kucakta": { en: "0–2 years · on lap", az: "0–2 yaş · qucaqda", ar: "0–2 سنة · في الحضن" },
    "Türkiye (TR)": { en: "Türkiye (TR)", az: "Türkiyə (TR)", ar: "تركيا (TR)" },
    "Azerbaycan (AZ)": { en: "Azerbaijan (AZ)", az: "Azərbaycan (AZ)", ar: "أذربيجان (AZ)" },
    "BAE (AE)": { en: "UAE (AE)", az: "BƏƏ (AE)", ar: "الإمارات (AE)" },
    "Suudi Arabistan (SA)": { en: "Saudi Arabia (SA)", az: "Səudiyyə Ərəbistanı (SA)", ar: "السعودية (SA)" },
    "Mısır (EG)": { en: "Egypt (EG)", az: "Misir (EG)", ar: "مصر (EG)" },
    "Diğer": { en: "Other", az: "Digər", ar: "أخرى" },
    "Tam yatar koltuk · 170°": { en: "Lie-flat seat · 170°", az: "Tam uzanan oturacaq · 170°", ar: "مقعد يتحول إلى سرير · 170°" },
    "114 cm diz mesafesi": { en: "114 cm seat pitch", az: "114 sm ayaq yeri", ar: "مسافة 114 سم للساقين" },
    "Priz + USB-C · kişisel ekran": { en: "Power + USB-C · personal screen", az: "Rozetka + USB-C · şəxsi ekran", ar: "مقبس + USB-C · شاشة شخصية" },
    "Öncelikli biniş ve ikram": { en: "Priority boarding & dining", az: "Prioritet minmə və ikram", ar: "صعود ذو أولوية وضيافة" },
    "86 cm diz mesafesi": { en: "86 cm seat pitch", az: "86 sm ayaq yeri", ar: "مسافة 86 سم للساقين" },
    "Önden iniş ve biniş": { en: "Front boarding & exit", az: "Öndən minmə və düşmə", ar: "صعود ونزول من الأمام" },
    "USB-C şarj": { en: "USB-C charging", az: "USB-C şarj", ar: "شحن USB-C" },
    "79 cm diz mesafesi": { en: "79 cm seat pitch", az: "79 sm ayaq yeri", ar: "مسافة 79 سم للساقين" },
    "Uydu Wi-Fi": { en: "Satellite Wi-Fi", az: "Peyk Wi-Fi", ar: "واي فاي عبر الأقمار" },
    "Panoramik ön cam manzarası": { en: "Panoramic windscreen view", az: "Panoramik ön şüşə mənzərəsi", ar: "إطلالة بانورامية أمامية" },
    "Geniş bacak alanı": { en: "Generous legroom", az: "Geniş ayaq yeri", ar: "مساحة واسعة للساقين" },
    "Priz + USB-C": { en: "Power + USB-C", az: "Rozetka + USB-C", ar: "مقبس + USB-C" },
    "Masaj fonksiyonlu deri koltuk": { en: "Leather massage seat", az: "Masajlı dəri oturacaq", ar: "مقعد جلدي بخاصية التدليك" },
    "10\" kişisel ekran": { en: "10\" personal screen", az: "10\" şəxsi ekran", ar: "شاشة شخصية 10\"" },
    "Uydu Wi-Fi · priz": { en: "Satellite Wi-Fi · power", az: "Peyk Wi-Fi · rozetka", ar: "واي فاي · مقبس" },
    "Kaptan koltuğu konforu": { en: "Captain-seat comfort", az: "Kapitan oturacağı rahatlığı", ar: "راحة مقعد القائد" },
    "Tekli koltuk · her biri cam kenarı": { en: "Single seats · every seat by a window", az: "Təkli oturacaq · hamısı pəncərə kənarı", ar: "مقاعد فردية · جميعها بجانب النافذة" },
    "Mini bar · priz": { en: "Mini bar · power", az: "Mini bar · rozetka", ar: "ميني بار · مقبس" },
    "Acil çıkış sırası · ekstra diz mesafesi": { en: "Exit row · extra legroom", az: "Təcili çıxış sırası · əlavə ayaq yeri", ar: "صف الطوارئ · مساحة إضافية" },
    "Bebek beşiği bağlantısı": { en: "Bassinet attachment", az: "Körpə beşiyi bağlantısı", ar: "نقطة تثبيت سرير الرضيع" },
    "20 kg bagaj · 8 kg kabin": { en: "20 kg baggage · 8 kg cabin", az: "20 kq baqaj · 8 kq kabin", ar: "20 كغ أمتعة · 8 كغ مقصورة" },
    "İçecek ve sandviç ikramı": { en: "Drinks & sandwich", az: "İçki və sendviç ikramı", ar: "مشروبات وشطيرة" },
    "Değişiklik ücretli ($40)": { en: "Changes for a fee ($40)", az: "Dəyişiklik ödənişli ($40)", ar: "التعديل برسوم (40$)" },
    "Koltuk seçimi ücretli ($6)": { en: "Seat selection for a fee ($6)", az: "Oturacaq seçimi ödənişli ($6)", ar: "اختيار المقعد برسوم (6$)" },
    "Lounge erişimi yok": { en: "No lounge access", az: "Lounge girişi yoxdur", ar: "لا دخول إلى الصالة" },
    "30 kg bagaj · 8 kg kabin": { en: "30 kg baggage · 8 kg cabin", az: "30 kq baqaj · 8 kq kabin", ar: "30 كغ أمتعة · 8 كغ مقصورة" },
    "Sıcak gurme yemek": { en: "Hot gourmet meal", az: "İsti gurme yemək", ar: "وجبة ساخنة فاخرة" },
    "Ücretsiz tarih değişikliği": { en: "Free date change", az: "Pulsuz tarix dəyişikliyi", ar: "تغيير التاريخ مجانًا" },
    "Standart koltuk seçimi ücretsiz": { en: "Free standard seat selection", az: "Standart oturacaq seçimi pulsuz", ar: "اختيار المقعد القياسي مجانًا" },
    "45 kg bagaj · 2 parça": { en: "45 kg baggage · 2 pieces", az: "45 kq baqaj · 2 ədəd", ar: "45 كغ أمتعة · قطعتان" },
    "Şef imzalı gurme menü": { en: "Chef's signature menu", az: "Şef imzalı gurme menyu", ar: "قائمة الشيف المميزة" },
    "Ücretsiz değişiklik ve iade": { en: "Free changes & refunds", az: "Pulsuz dəyişiklik və geri qaytarma", ar: "تعديل واسترداد مجاني" },
    "Tüm koltuklar dahil (Business)": { en: "All seats included (Business)", az: "Bütün oturacaqlar daxil (Business)", ar: "جميع المقاعد مشمولة (أعمال)" },
    "CIP lounge & fast track": { en: "CIP lounge & fast track", az: "CIP lounge və fast track", ar: "صالة CIP والمسار السريع" },
    "Varışta isim tabelasıyla karşılama ve otelinize özel araç.": { en: "Name-board meet & greet and a private car to your hotel.", az: "Adlı lövhə ilə qarşılanma və otelinizə xüsusi maşın.", ar: "استقبال بلوحة الاسم وسيارة خاصة إلى فندقك." },
    "Sağlık, bagaj kaybı ve iptal teminatı; 4 ülkede geçerli.": { en: "Health, lost-baggage and cancellation cover in 4 countries.", az: "Sağlıq, baqaj itkisi və ləğv təminatı; 4 ölkədə keçərli.", ar: "تغطية صحية وفقدان أمتعة وإلغاء في 4 دول." },
    "Alışveriş dönüşü için ek bagaj hakkı, kontuarda ödemesiz.": { en: "Extra allowance for shopping, no payment at the desk.", az: "Alış-veriş üçün əlavə baqaj, kassada ödənişsiz.", ar: "وزن إضافي للتسوق دون دفع عند المكتب." },
    "Geleneksel Ortadoğu mezeleri, sıcak ana yemek ve tatlı.": { en: "Traditional Middle Eastern mezze, hot main and dessert.", az: "Ənənəvi Yaxın Şərq mezələri, isti yemək və desert.", ar: "مقبلات شرقية تقليدية وطبق رئيسي ساخن وحلوى." },
    "Sıra beklemeden güvenlik geçişi ve sessiz bekleme salonu.": { en: "Skip-the-queue security and a quiet lounge.", az: "Növbəsiz təhlükəsizlik keçidi və sakit gözləmə salonu.", ar: "عبور أمني دون انتظار وصالة هادئة." },
    "İlk grupla biniş ve bagajınızın ilk teslimi.": { en: "Board first and get your bags first.", az: "İlk qrupla minmə və baqajın ilk təhvili.", ar: "الصعود أولًا واستلام الأمتعة أولًا." },
    "E-posta (e-bilet)": { en: "Email (e-ticket)", az: "E-poçt (e-bilet)", ar: "البريد الإلكتروني (التذكرة)" },
    "Ferhat Miles No (isteğe bağlı)": { en: "Ferhat Miles No (optional)", az: "Ferhat Miles No (istəyə bağlı)", ar: "رقم Ferhat Miles (اختياري)" },
    "Özel talep": { en: "Special request", az: "Xüsusi tələb", ar: "طلب خاص" },
    "Özel talep yok": { en: "No special request", az: "Xüsusi tələb yoxdur", ar: "لا طلبات خاصة" },
    "Vejetaryen gurme menü": { en: "Vegetarian gourmet menu", az: "Vegetarian gurme menyu", ar: "قائمة نباتية فاخرة" },
    "Diyabetik / sağlık menüsü": { en: "Diabetic / health menu", az: "Diabetik / sağlamlıq menyusu", ar: "قائمة السكري / الصحية" },
    "Tekerlekli sandalye ve refakatçi": { en: "Wheelchair & companion", az: "Əlil arabası və müşayiətçi", ar: "كرسي متحرك ومرافق" },
    "Sefer saati güncellemeleri ve kapı numarası SMS & WhatsApp ile bildirilsin.": { en: "Send departure updates and gate numbers via SMS & WhatsApp.", az: "Səfər yenilikləri və qapı nömrəsi SMS və WhatsApp ilə bildirilsin.", ar: "أرسل تحديثات الرحلة ورقم البوابة عبر الرسائل وواتساب." },
    "Sefer": { en: "Trip", az: "Səfər", ar: "الرحلة" },
    "Tarife": { en: "Fare", az: "Tarif", ar: "الأجرة" },
    "Koltuk": { en: "Seat", az: "Oturacaq", ar: "المقعد" },
    "Ekstralar": { en: "Extras", az: "Əlavələr", ar: "الإضافات" },
    "Yolcular": { en: "Passengers", az: "Sərnişinlər", ar: "المسافرون" },
    "Onay": { en: "Confirm", az: "Təsdiq", ar: "التأكيد" },
    "Geri": { en: "Back", az: "Geri", ar: "رجوع" },
    "Devam": { en: "Continue", az: "Davam", ar: "متابعة" },
    "Adım": { en: "Step", az: "Addım", ar: "الخطوة" },
    "Sefer Seçimi": { en: "Trip Selection", az: "Səfər seçimi", ar: "اختيار الرحلة" },
    "Tarife Seçimi": { en: "Fare Selection", az: "Tarif seçimi", ar: "اختيار الأجرة" },
    "Koltuk Seçimi": { en: "Seat Selection", az: "Oturacaq seçimi", ar: "اختيار المقعد" },
    "Ekstra Hizmetler": { en: "Extra Services", az: "Əlavə xidmətlər", ar: "خدمات إضافية" },
    "Yolcu Bilgileri": { en: "Passenger Details", az: "Sərnişin məlumatları", ar: "بيانات المسافرين" },
    "Onay ve Ödeme": { en: "Review & Payment", az: "Təsdiq və ödəniş", ar: "المراجعة والدفع" },
    "Devam: Tarife Seçimi": { en: "Next: Fare Selection", az: "Davam: Tarif seçimi", ar: "التالي: اختيار الأجرة" },
    "Devam: Koltuk Seçimi": { en: "Next: Seat Selection", az: "Davam: Oturacaq seçimi", ar: "التالي: اختيار المقعد" },
    "Devam: Ekstra Hizmetler": { en: "Next: Extra Services", az: "Davam: Əlavə xidmətlər", ar: "التالي: الخدمات الإضافية" },
    "Devam: Yolcu Bilgileri": { en: "Next: Passenger Details", az: "Davam: Sərnişin məlumatları", ar: "التالي: بيانات المسافرين" },
    "Devam: Onay ve Ödeme": { en: "Next: Review & Payment", az: "Davam: Təsdiq və ödəniş", ar: "التالي: المراجعة والدفع" },
    "Son adım": { en: "Final step", az: "Son addım", ar: "الخطوة الأخيرة" },
    "Seferinizi Seçin": { en: "Choose Your Trip", az: "Səfərinizi seçin", ar: "اختر رحلتك" },
    "Ulaşım türünü, rotayı, tarihi ve yolcu sayısını belirleyin; size uygun sefer saatini seçin.": { en: "Set the travel type, route, date and passengers, then pick the departure that suits you.", az: "Nəqliyyat növünü, marşrutu, tarixi və sərnişin sayını seçin, sonra uyğun saatı seçin.", ar: "حدد نوع السفر والمسار والتاريخ وعدد المسافرين، ثم اختر موعد الرحلة المناسب." },
    "Tarifeli Uçuş": { en: "Scheduled Flight", az: "Planlı uçuş", ar: "رحلة جوية مجدولة" },
    "3 uçaklık özel filo": { en: "Private fleet of 3 aircraft", az: "3 təyyarəlik xüsusi donanma", ar: "أسطول خاص من 3 طائرات" },
    "Karayolu VIP": { en: "VIP Coach", az: "VIP avtobus", ar: "حافلة VIP" },
    "80 araçlık kara filosu": { en: "80-vehicle ground fleet", az: "80 maşınlıq quru donanması", ar: "أسطول بري من 80 مركبة" },
    "Kombine VIP Paket": { en: "Combined VIP Package", az: "Kombinə VIP paket", ar: "باقة VIP مدمجة" },
    "Uçuş + transfer + tur": { en: "Flight + transfer + tour", az: "Uçuş + transfer + tur", ar: "رحلة + نقل + جولة" },
    "Rota ve Tarih": { en: "Route & Date", az: "Marşrut və tarix", ar: "المسار والتاريخ" },
    "Nereden": { en: "From", az: "Haradan", ar: "من" },
    "Nereye": { en: "To", az: "Haraya", ar: "إلى" },
    "Seyahat Yönü": { en: "Trip Type", az: "Səfər növü", ar: "نوع الرحلة" },
    "Gidiş-Dönüş": { en: "Round Trip", az: "Gediş-dönüş", ar: "ذهاب وعودة" },
    "Çocuk": { en: "Child", az: "Uşaq", ar: "طفل" },
    "Bebek": { en: "Infant", az: "Körpə", ar: "رضيع" },
    "12 yaş ve üzeri": { en: "12 years and over", az: "12 yaş və yuxarı", ar: "12 سنة فأكثر" },
    "2–11 yaş · %25 indirim": { en: "2–11 years · 25% off", az: "2–11 yaş · 25% endirim", ar: "2–11 سنة · خصم 25%" },
    "0–2 yaş · %80 indirim": { en: "0–2 years · 80% off", az: "0–2 yaş · 80% endirim", ar: "0–2 سنة · خصم 80%" },
    "7 Günlük Fiyat Takvimi": { en: "7-Day Fare Calendar", az: "7 günlük qiymət təqvimi", ar: "تقويم الأسعار لـ 7 أيام" },
    "En avantajlı gün altın rozetle işaretlenir": { en: "The best-value day is marked in gold", az: "Ən sərfəli gün qızılı nişanla göstərilir", ar: "يُميَّز اليوم الأوفر بشارة ذهبية" },
    "Sefer Saatleri": { en: "Departure Times", az: "Səfər saatları", ar: "مواعيد الرحلات" },
    "Önerilen": { en: "Recommended", az: "Tövsiyə olunan", ar: "المقترحة" },
    "En Ucuz": { en: "Cheapest", az: "Ən ucuz", ar: "الأرخص" },
    "En Erken": { en: "Earliest", az: "Ən erkən", ar: "الأبكر" },
    "En ucuz": { en: "Cheapest", az: "Ən ucuz", ar: "الأرخص" },
    "En çok tercih edilen": { en: "Most popular", az: "Ən çox seçilən", ar: "الأكثر طلبًا" },
    "Sabah Seferi": { en: "Morning", az: "Səhər səfəri", ar: "رحلة الصباح" },
    "Öğle Seferi": { en: "Midday", az: "Günorta səfəri", ar: "رحلة الظهيرة" },
    "Akşam Seferi": { en: "Evening", az: "Axşam səfəri", ar: "رحلة المساء" },
    "Direkt": { en: "Direct", az: "Birbaşa", ar: "مباشرة" },
    "Konaklamalı": { en: "With stopover", az: "Gecələməli", ar: "مع توقف" },
    "koltuk boş": { en: "seats free", az: "boş oturacaq", ar: "مقعد شاغر" },
    "Tarife Ailesini Seçin": { en: "Choose Your Fare", az: "Tarif ailəsini seçin", ar: "اختر فئة الأجرة" },
    "Bagaj, ikram, esneklik ve koltuk seçimi haklarını yan yana karşılaştırın.": { en: "Compare baggage, catering, flexibility and seat selection side by side.", az: "Baqaj, ikram, çeviklik və oturacaq seçimini yan-yana müqayisə edin.", ar: "قارن الأمتعة والضيافة والمرونة واختيار المقعد جنبًا إلى جنب." },
    "Sefer fiyatına dahil": { en: "Included in the fare", az: "Qiymətə daxildir", ar: "مشمول في سعر الرحلة" },
    "Bu tarifeyi seç": { en: "Choose this fare", az: "Bu tarifi seç", ar: "اختر هذه الأجرة" },
    "Seçildi": { en: "Selected", az: "Seçildi", ar: "تم الاختيار" },
    "VIP prestij": { en: "VIP prestige", az: "VIP prestij", ar: "فئة VIP" },
    "Kabin ve Koltuk Seçimi": { en: "Cabin & Seat Selection", az: "Salon və oturacaq seçimi", ar: "اختيار المقصورة والمقعد" },
    "Aracı ve kabini seçin, her yolcu için bir koltuk belirleyin. Bebekler kucakta seyahat eder.": { en: "Choose the vehicle and cabin, then pick a seat for each passenger. Infants travel on a lap.", az: "Nəqliyyatı və salonu seçin, hər sərnişin üçün oturacaq təyin edin. Körpələr qucaqda səyahət edir.", ar: "اختر المركبة والمقصورة وحدد مقعدًا لكل مسافر. يسافر الرضّع في الحضن." },
    "Araç": { en: "Vehicle", az: "Nəqliyyat", ar: "المركبة" },
    "Yolcular ve Koltukları": { en: "Passengers & Seats", az: "Sərnişinlər və oturacaqlar", ar: "المسافرون ومقاعدهم" },
    "Önce yolcuyu seçin, sonra haritadan koltuğa dokunun": { en: "Pick a passenger, then tap a seat on the map", az: "Əvvəl sərnişini, sonra xəritədə oturacağı seçin", ar: "اختر المسافر أولًا ثم المس المقعد على المخطط" },
    "Otomatik ata (ücretsiz)": { en: "Auto-assign (free)", az: "Avtomatik təyin (pulsuz)", ar: "تعيين تلقائي (مجاني)" },
    "Yan yana oturalım": { en: "Seat us together", az: "Yan-yana oturaq", ar: "اجلسونا معًا" },
    "Tümü": { en: "All", az: "Hamısı", ar: "الكل" },
    "Cam kenarı": { en: "Window", az: "Pəncərə kənarı", ar: "بجانب النافذة" },
    "Koridor": { en: "Aisle", az: "Dəhliz", ar: "الممر" },
    "Ekstra Diz": { en: "Extra Legroom", az: "Əlavə ayaq yeri", ar: "مساحة إضافية للساقين" },
    "Ekstra Diz Mesafesi": { en: "Extra Legroom", az: "Əlavə ayaq yeri", ar: "مساحة إضافية للساقين" },
    "Ekonomi": { en: "Economy", az: "Ekonom", ar: "الاقتصادية" },
    "Standart": { en: "Standard", az: "Standart", ar: "قياسي" },
    "Acil Çıkış": { en: "Exit Row", az: "Təcili çıxış", ar: "مخرج الطوارئ" },
    "Seçili": { en: "Selected", az: "Seçilmiş", ar: "محدد" },
    "Dolu": { en: "Taken", az: "Dolu", ar: "محجوز" },
    "Bebek Beşiği": { en: "Bassinet", az: "Körpə beşiyi", ar: "سرير الرضيع" },
    "Tekli / Panoramik": { en: "Single / Panoramic", az: "Təkli / Panoramik", ar: "فردي / بانورامي" },
    "Dahil": { en: "Included", az: "Daxil", ar: "مشمول" },
    "Koltuk seçilmedi": { en: "No seat yet", az: "Oturacaq seçilməyib", ar: "لم يُختر مقعد" },
    "Kokpit": { en: "Cockpit", az: "Kokpit", ar: "قمرة القيادة" },
    "Mutfak · WC": { en: "Galley · WC", az: "Mətbəx · WC", ar: "المطبخ · دورة المياه" },
    "Panoramik Ön Sıra": { en: "Panoramic Front Row", az: "Panoramik ön sıra", ar: "الصف الأمامي البانورامي" },
    "VIP Konfor": { en: "VIP Comfort", az: "VIP komfort", ar: "راحة VIP" },
    "Kucakta": { en: "On lap", az: "Qucaqda", ar: "في الحضن" },
    "Sıradaki yolcu": { en: "Next passenger", az: "Növbəti sərnişin", ar: "المسافر التالي" },
    "Yolculuğunuzu kolaylaştıran hizmetleri ekleyin; dilediğiniz zaman çıkarabilirsiniz.": { en: "Add services that make your journey easier; remove them any time.", az: "Səyahətinizi asanlaşdıran xidmətləri əlavə edin; istədiyiniz vaxt çıxara bilərsiniz.", ar: "أضف خدمات تسهّل رحلتك؛ ويمكنك إزالتها في أي وقت." },
    "VIP Havalimanı Transferi": { en: "VIP Airport Transfer", az: "VIP hava limanı transferi", ar: "نقل VIP من المطار" },
    "Kapsamlı Seyahat Sigortası": { en: "Comprehensive Travel Insurance", az: "Geniş səyahət sığortası", ar: "تأمين سفر شامل" },
    "Ekstra +15 kg Bagaj": { en: "Extra +15 kg Baggage", az: "Əlavə +15 kq baqaj", ar: "أمتعة إضافية +15 كغ" },
    "Özel Şef Menüsü": { en: "Chef's Special Menu", az: "Xüsusi şef menyusu", ar: "قائمة الشيف الخاصة" },
    "CIP Lounge & Fast Track": { en: "CIP Lounge & Fast Track", az: "CIP lounge və Fast Track", ar: "صالة CIP والمسار السريع" },
    "Öncelikli Biniş": { en: "Priority Boarding", az: "Prioritet minmə", ar: "صعود ذو أولوية" },
    "rezervasyon başı": { en: "per booking", az: "rezervasiya başına", ar: "لكل حجز" },
    "yolcu başı": { en: "per passenger", az: "sərnişin başına", ar: "لكل مسافر" },
    "Ad ve soyadı pasaportta yazdığı gibi girin. Kayıtlı yolcularınızı tek dokunuşla ekleyebilirsiniz.": { en: "Enter names exactly as in the passport. Add saved passengers with one tap.", az: "Ad və soyadı pasportdakı kimi yazın. Qeydli sərnişinləri bir toxunuşla əlavə edin.", ar: "أدخل الاسم كما في جواز السفر. أضف المسافرين المحفوظين بلمسة واحدة." },
    "İletişim Bilgileri": { en: "Contact Details", az: "Əlaqə məlumatları", ar: "بيانات التواصل" },
    "E-bilet, kapı numarası ve sefer güncellemeleri bu bilgilere gönderilir.": { en: "E-tickets, gate numbers and trip updates are sent here.", az: "E-bilet, qapı nömrəsi və səfər yenilikləri bu məlumatlara göndərilir.", ar: "تُرسل التذاكر الإلكترونية ورقم البوابة وتحديثات الرحلة إلى هذه البيانات." },
    "Telefon": { en: "Phone", az: "Telefon", ar: "الهاتف" },
    "Örnek doldur": { en: "Fill sample", az: "Nümunə doldur", ar: "تعبئة نموذجية" },
    "Cinsiyet": { en: "Gender", az: "Cins", ar: "الجنس" },
    "Uyruk": { en: "Nationality", az: "Vətəndaşlıq", ar: "الجنسية" },
    "Doğum Tarihi": { en: "Date of Birth", az: "Doğum tarixi", ar: "تاريخ الميلاد" },
    "Erkek": { en: "Male", az: "Kişi", ar: "ذكر" },
    "Kadın": { en: "Female", az: "Qadın", ar: "أنثى" },
    "Seçiniz": { en: "Select", az: "Seçin", ar: "اختر" },
    "Gözden Geçirin ve Onaylayın": { en: "Review & Confirm", az: "Yoxlayın və təsdiqləyin", ar: "راجع وأكّد" },
    "Tüm seçimlerinizi kontrol edin; dilerseniz ilgili adıma dönüp düzenleyin.": { en: "Check all your choices; go back to any step to edit.", az: "Bütün seçimlərinizi yoxlayın; istəsəniz uyğun addıma qayıdıb düzəldin.", ar: "راجع جميع اختياراتك؛ ويمكنك العودة إلى أي خطوة لتعديلها." },
    "Düzenle": { en: "Edit", az: "Düzəlt", ar: "تعديل" },
    "Avantajlar": { en: "Benefits", az: "Üstünlüklər", ar: "المزايا" },
    "Promosyon Kodu": { en: "Promo Code", az: "Promo kod", ar: "رمز الترويج" },
    "24 Saat İptal Garantisi": { en: "24-Hour Cancellation Guarantee", az: "24 saat ləğv zəmanəti", ar: "ضمان الإلغاء خلال 24 ساعة" },
    "Anında SMS E-Bilet": { en: "Instant SMS E-Ticket", az: "Ani SMS e-bilet", ar: "تذكرة إلكترونية فورية عبر SMS" },
    "Rezervasyon Özeti": { en: "Booking Summary", az: "Rezervasiya xülasəsi", ar: "ملخص الحجز" },
    "Ödenecek Toplam": { en: "Total to Pay", az: "Ödəniləcək cəmi", ar: "الإجمالي المستحق" },
    "Bilet": { en: "Ticket", az: "Bilet", ar: "التذكرة" },
    "Koltuk seçimi": { en: "Seat selection", az: "Oturacaq seçimi", ar: "اختيار المقعد" },
    "Ekstra hizmetler": { en: "Extra services", az: "Əlavə xidmətlər", ar: "خدمات إضافية" },
    "Vergi ve harçlar": { en: "Taxes & fees", az: "Vergi və rüsumlar", ar: "الضرائب والرسوم" },
    "İndirimler": { en: "Discounts", az: "Endirimlər", ar: "الخصومات" },
    "Fiyat dondurma": { en: "Price freeze", az: "Qiymətin dondurulması", ar: "تجميد السعر" },
    "Vergiler ve harçlar dahildir.": { en: "Taxes and fees included.", az: "Vergi və rüsumlar daxildir.", ar: "شامل الضرائب والرسوم." },
    "Detay ▲": { en: "Details ▲", az: "Ətraflı ▲", ar: "التفاصيل ▲" },
    "Uçuş Kuralları, Bagaj ve Biletleme Bilgilendirmesi": { en: "Flight Rules, Baggage & Ticketing Information", az: "Uçuş qaydaları, baqaj və biletləmə məlumatı", ar: "قواعد الطيران والأمتعة وإصدار التذاكر" },
    "Azerbaycan · Bakü": { en: "Azerbaijan · Baku", az: "Azərbaycan · Bakı", ar: "أذربيجان · باكو" },
    "Bakü Ateşgah & Hazar Rüyası": { en: "Baku Ateshgah & Caspian Dream", az: "Bakı Atəşgah və Xəzər Röyası", ar: "باكو آتشكاه وحلم قزوين" },
    "İçerişehir, Haydar Aliyev Merkezi ve Hazar kıyısında seçkin rehberlik ve 5 yıldızlı konaklama imkanı.": { en: "Expert guiding through the Old City, the Heydar Aliyev Center and the Caspian shore, with 5-star accommodation.", az: "İçərişəhər, Heydər Əliyev Mərkəzi və Xəzər sahilində seçkin bələdçilik və 5 ulduzlu qonaqlama.", ar: "جولات بإرشاد متميز في المدينة القديمة ومركز حيدر علييف وساحل قزوين مع إقامة فندقية 5 نجوم." },
    "4 Gün / 3 Gece": { en: "4 Days / 3 Nights", az: "4 Gün / 3 Gecə", ar: "4 أيام / 3 ليالٍ" },
    "5 Gün / 4 Gece": { en: "5 Days / 4 Nights", az: "5 Gün / 4 Gecə", ar: "5 أيام / 4 ليالٍ" },
    "3 Gün / 2 Gece": { en: "3 Days / 2 Nights", az: "3 Gün / 2 Gecə", ar: "3 أيام / ليلتان" },
    "Uçak Seferi": { en: "Flight", az: "Təyyarə Səfəri", ar: "رحلة طيران" },
    "Uçak + VIP Otobüs": { en: "Flight + VIP Coach", az: "Təyyarə + VIP Avtobus", ar: "طيران + حافلة VIP" },
    "2+1 Lüks Otobüs": { en: "2+1 Luxury Coach", az: "2+1 Lüks Avtobus", ar: "حافلة فاخرة 2+1" },
    "4.9 Puan": { en: "4.9 Rating", az: "4.9 Bal", ar: "تقييم 4.9" },
    "5.0 Puan": { en: "5.0 Rating", az: "5.0 Bal", ar: "تقييم 5.0" },
    "4.8 Puan": { en: "4.8 Rating", az: "4.8 Bal", ar: "تقييم 4.8" },
    "BAE · Dubai": { en: "UAE · Dubai", az: "BƏƏ · Dubay", ar: "الإمارات · دبي" },
    "Dubai Lüks Safarisi & Metropol Turu": { en: "Dubai Luxury Safari & Metropolis Tour", az: "Dubay Lüks Safarisi və Metropol Turu", ar: "سفاري دبي الفاخرة وجولة المدينة" },
    "Burj Khalifa manzaralı akşam yemeği, çöl safarisi ve Sheikh Zayed yolu boyunca VIP transfer hizmeti.": { en: "Dinner with a Burj Khalifa view, a desert safari and VIP transfers along Sheikh Zayed Road.", az: "Bürc Xəlifə mənzərəli şam yeməyi, səhra safarisi və Şeyx Zayed yolu boyunca VIP transfer.", ar: "عشاء بإطلالة على برج خليفة وسفاري صحراوية ونقل VIP على طول شارع الشيخ زايد." },
    "Suudi Arabistan · Riyad": { en: "Saudi Arabia · Riyadh", az: "Səudiyyə Ərəbistanı · Ər-Riyad", ar: "السعودية · الرياض" },
    "Riyad Diriyah & Krallık Kültür Turu": { en: "Riyadh Diriyah & Kingdom Culture Tour", az: "Ər-Riyad Diriyə və Krallıq Mədəniyyət Turu", ar: "جولة الدرعية وثقافة المملكة في الرياض" },
    "Tarihi Diriyah bölgesi, Masmak kalesi ve modern Riyad kulelerine 80 araçlık kara filomuzla lüks yolculuk.": { en: "A luxury journey to historic Diriyah, Masmak Fortress and Riyadh's modern towers with our 80-vehicle ground fleet.", az: "Tarixi Diriyə, Məsmək qalası və müasir Ər-Riyad qüllələrinə 80 maşınlıq quru donanmamızla lüks səyahət.", ar: "رحلة فاخرة إلى الدرعية التاريخية وقصر المصمك وأبراج الرياض الحديثة بأسطولنا البري المكوّن من 80 مركبة." },
    "Mısır · Kahire": { en: "Egypt · Cairo", az: "Misir · Qahirə", ar: "مصر · القاهرة" },
    "Kahire Piramitler & Nil Seyahati": { en: "Cairo Pyramids & Nile Journey", az: "Qahirə Piramidaları və Nil Səyahəti", ar: "رحلة أهرامات القاهرة والنيل" },
    "Gize Piramitleri, Sfenks, Mısır Müzesi ve Nil nehrinde tekne gezisi ile unutulmaz bir medeniyet keşfi.": { en: "An unforgettable discovery of civilisation: the Giza Pyramids, the Sphinx, the Egyptian Museum and a Nile boat trip.", az: "Giza Piramidaları, Sfinks, Misir Muzeyi və Nil çayında qayıq gəzintisi ilə unudulmaz sivilizasiya kəşfi.", ar: "اكتشاف حضاري لا يُنسى: أهرامات الجيزة وأبو الهول والمتحف المصري ورحلة نيلية بالقارب." },
    "3 yolcu uçağımız ve 80 araçlık lüks kara filomuzla Bakü, Dubai, Riyad ve Kahire arasında kesintisiz karşılıklı seyahat hizmeti.": { en: "Seamless reciprocal travel between Baku, Dubai, Riyadh and Cairo with our 3 passenger aircraft and 80-vehicle luxury ground fleet.", az: "3 sərnişin təyyarəmiz və 80 maşınlıq lüks quru donanmamızla Bakı, Dubay, Ər-Riyad və Qahirə arasında fasiləsiz qarşılıqlı səyahət.", ar: "رحلات متبادلة متواصلة بين باكو ودبي والرياض والقاهرة بطائراتنا الثلاث وأسطولنا البري الفاخر المكوّن من 80 مركبة." },
    "7/24 Çağrı:": { en: "24/7 Call:", az: "7/24 Zəng:", ar: "اتصال على مدار الساعة:" },
    "E-Posta:": { en: "E-mail:", az: "E-poçt:", ar: "البريد الإلكتروني:" },
    "IATA Akredite": { en: "IATA Accredited", az: "IATA Akkreditə", ar: "معتمد من IATA" },
    "Çağrı merkezi 7/24 · Şubeler 09:00–19:00 (yerel saat)": { en: "Call center 24/7 · Branches 09:00–19:00 (local time)", az: "Zəng mərkəzi 7/24 · Filiallar 09:00–19:00 (yerli vaxt)", ar: "مركز الاتصال على مدار الساعة · الفروع 09:00–19:00 (بالتوقيت المحلي)" },
    "Nizami Küçesi No: 44, GYD Masası": { en: "Nizami Street No: 44, GYD Desk", az: "Nizami küçəsi 44, GYD masası", ar: "شارع نظامي رقم 44، مكتب GYD" },
    "Sheikh Zayed Rd. Tower 3, Kat 12": { en: "Sheikh Zayed Rd. Tower 3, Floor 12", az: "Şeyx Zayed yolu, Qüllə 3, 12-ci mərtəbə", ar: "شارع الشيخ زايد، البرج 3، الطابق 12" },
    "King Fahd Rd., Al Olaya Merkezi": { en: "King Fahd Rd., Al Olaya Centre", az: "Kral Fəhd yolu, Əl-Olaya Mərkəzi", ar: "طريق الملك فهد، مركز العليا" },
    "Tahrir Meydanı, Nil Kulesi No: 8": { en: "Tahrir Square, Nile Tower No: 8", az: "Təhrir meydanı, Nil Qülləsi 8", ar: "ميدان التحرير، برج النيل رقم 8" },
    "© 2026 Ferhat Turizm A.Ş. — Samsun Üniversitesi İleri CSS Dersi Web Projesi.": { en: "© 2026 Ferhat Turizm Inc. — Samsun University Advanced CSS Course Web Project.", az: "© 2026 Ferhat Turizm A.Ş. — Samsun Universiteti Qabaqcıl CSS Dərsi Veb Layihəsi.", ar: "© 2026 فرحات للسياحة — مشروع ويب لمقرر CSS المتقدم في جامعة سامسون." },
    "7/24 Canlı Destek": { en: "24/7 Live Support", az: "7/24 Canlı Dəstək", ar: "دعم مباشر على مدار الساعة" },
    "VIP Seyahat Danışmanı · Çevrimiçi": { en: "VIP Travel Advisor · Online", az: "VIP Səyahət Məsləhətçisi · Onlayn", ar: "مستشارة سفر VIP · متصلة" },
    "Şimdi": { en: "Now", az: "İndi", ar: "الآن" },
    "Bilet & Fiyat": { en: "Tickets & Prices", az: "Bilet və Qiymət", ar: "التذاكر والأسعار" },
    "Bagaj & Vize": { en: "Baggage & Visa", az: "Baqaj və Viza", ar: "الأمتعة والتأشيرة" },
    "Şubeler": { en: "Branches", az: "Filiallar", ar: "الفروع" },
    "Sigorta": { en: "Insurance", az: "Sığorta", ar: "التأمين" },
    "Kupon Kodu": { en: "Coupon Code", az: "Kupon Kodu", ar: "رمز القسيمة" },
    "Gezin": { en: "Navigate", az: "Gəzin", ar: "تنقّل" },
    "Git": { en: "Go", az: "Keç", ar: "انتقال" },
    "Kapat": { en: "Close", az: "Bağla", ar: "إغلاق" },
    "Kapat ×": { en: "Close ×", az: "Bağla ×", ar: "إغلاق ×" },
    "Ferhat Turizm Hızlı Erişim ·": { en: "Ferhat Turizm Quick Access ·", az: "Ferhat Turizm Sürətli Giriş ·", ar: "الوصول السريع لفرحات للسياحة ·" },
    "♥ Favorilerim & Geçmiş": { en: "♥ My Favourites & History", az: "♥ Sevimlilərim və Tarixçə", ar: "♥ مفضلتي والسجل" },
    "Henüz favori tur eklemediniz. Herhangi bir tur kartındaki": { en: "You have not added any favourite tours yet. Tap the", az: "Hələ sevimli tur əlavə etməmisiniz. İstənilən tur kartındakı", ar: "لم تُضف أي جولة إلى المفضلة بعد. اضغط على" },
    "simgesine dokunarak kaydedebilirsiniz.": { en: "icon on any tour card to save it.", az: "simgəsinə toxunaraq yadda saxlaya bilərsiniz.", ar: "في أي بطاقة جولة لحفظها." },
    "Son Gezdiğiniz Sayfalar": { en: "Recently Viewed Pages", az: "Son Baxdığınız Səhifələr", ar: "الصفحات التي زرتها مؤخرًا" },
    "AKILLI KARAR DESTEĞİ": { en: "SMART DECISION SUPPORT", az: "AĞILLI QƏRAR DƏSTƏYİ", ar: "دعم القرار الذكي" },
    "Yan Yana Tur Karşılaştırma": { en: "Side-by-Side Tour Comparison", az: "Yan-yana Tur Müqayisəsi", ar: "مقارنة الجولات جنبًا إلى جنب" },
    "Listeyi Temizle": { en: "Clear List", az: "Siyahını Təmizlə", ar: "مسح القائمة" },
    "Karşılaştırma Listeniz Henüz Boş": { en: "Your Comparison List Is Empty", az: "Müqayisə Siyahınız Hələ Boşdur", ar: "قائمة المقارنة فارغة" },
    "Anasayfa veya Turlar sayfasındaki kartların sağ üstündeki": { en: "Tap the icon at the top right of the cards on the Home or Tours page", az: "Ana səhifə və ya Turlar səhifəsindəki kartların sağ yuxarısındakı", ar: "اضغط على الأيقونة أعلى البطاقات في الصفحة الرئيسية أو صفحة الجولات" },
    "ikonuna tıklayarak en fazla 3 turu yan yana fiyat, süre ve ulaşım açısından kıyaslayabilirsiniz.": { en: "to compare up to 3 tours side by side by price, duration and transport.", az: "ikonuna klikləyərək ən çox 3 turu qiymət, müddət və nəqliyyat baxımından yan-yana müqayisə edə bilərsiniz.", ar: "لمقارنة ما يصل إلى 3 جولات جنبًا إلى جنب من حيث السعر والمدة ووسيلة النقل." },
    "Turlara Göz At →": { en: "Browse Tours →", az: "Turlara Baxın →", ar: "تصفح الجولات ←" },
    "Kapasite": { en: "Capacity", az: "Tutum", ar: "السعة" },
    "Menzil": { en: "Range", az: "Uçuş məsafəsi", ar: "المدى" },
    "Seyir hızı": { en: "Cruise speed", az: "Kruiz sürəti", ar: "سرعة الطيران" },
    "180 koltuk": { en: "180 seats", az: "180 oturacaq", ar: "180 مقعدًا" },
    "174 koltuk": { en: "174 seats", az: "174 oturacaq", ar: "174 مقعدًا" },
    "132 koltuk": { en: "132 seats", az: "132 oturacaq", ar: "132 مقعدًا" },
    "6.300 km": { en: "6,300 km", az: "6.300 km", ar: "6,300 كم" },
    "5.400 km": { en: "5,400 km", az: "5.400 km", ar: "5,400 كم" },
    "4.800 km": { en: "4,800 km", az: "4.800 km", ar: "4,800 كم" },
    "833 km/s": { en: "833 km/h", az: "833 km/saat", ar: "833 كم/س" },
    "842 km/s": { en: "842 km/h", az: "842 km/saat", ar: "842 كم/س" },
    "✦ 7/24 Seyahat Danışmanlığı": { en: "✦ 24/7 Travel Advisory", az: "✦ 7/24 Səyahət Məsləhəti", ar: "✦ استشارات سفر على مدار الساعة" },
    "Rotanızı Birlikte Planlayalım": { en: "Let's Plan Your Route Together", az: "Marşrutunuzu Birlikdə Planlayaq", ar: "لنخطط مسارك معًا" },
    "Bakü, Dubai, Riyad ve Kahire şubelerimizdeki danışmanlarımız uçuş, otel ve vize adımlarını tek dosyada toplar; size yalnızca yola çıkmak kalır.": { en: "Our advisors at the Baku, Dubai, Riyadh and Cairo branches bring flight, hotel and visa steps together in one file; all that is left for you is to set off.", az: "Bakı, Dubay, Ər-Riyad və Qahirə filiallarımızdakı məsləhətçilərimiz uçuş, otel və viza addımlarını bir faylda toplayır; sizə yalnız yola çıxmaq qalır.", ar: "يجمع مستشارونا في فروع باكو ودبي والرياض والقاهرة خطوات الطيران والفندق والتأشيرة في ملف واحد؛ ولا يبقى عليك سوى الانطلاق." },
    "Turları İncele →": { en: "Explore Tours →", az: "Turlara Baxın →", ar: "استعرض الجولات ←" },
    "7/24 Çağrı Merkezi": { en: "24/7 Call Center", az: "7/24 Zəng Mərkəzi", ar: "مركز الاتصال على مدار الساعة" },
    "✦ Karşılıklı Sefer Modeli": { en: "✦ Reciprocal Travel Model", az: "✦ Qarşılıqlı Səfər Modeli", ar: "✦ نموذج الرحلات المتبادلة" },
    "Karşılıklı Tur Nasıl Çalışır?": { en: "How Does a Reciprocal Tour Work?", az: "Qarşılıqlı Tur Necə İşləyir?", ar: "كيف تعمل الجولة المتبادلة؟" },
    "Bakü, Dubai, Riyad ve Kahire'de yaşayan misafirlerimiz birbirlerinin başkentlerini tek bir firmayla keşfeder. Kalkıştan dönüşe kadar dört adımda planlanan yolculuğun her aşamasında yerel şubemiz yanınızdadır.": { en: "Guests living in Baku, Dubai, Riyadh and Cairo discover each other's capitals with a single company. Our local branch stays with you at every stage of a journey planned in four steps, from departure to return.", az: "Bakı, Dubay, Ər-Riyad və Qahirədə yaşayan qonaqlarımız bir-birinin paytaxtlarını tək şirkətlə kəşf edir. Uçuşdan qayıdışa qədər dörd addımda planlanan səyahətin hər mərhələsində yerli filialımız yanınızdadır.", ar: "يكتشف ضيوفنا المقيمون في باكو ودبي والرياض والقاهرة عواصم بعضهم البعض مع شركة واحدة. يرافقك فرعنا المحلي في كل مرحلة من رحلة مخططة في أربع خطوات، من المغادرة حتى العودة." },
    "Şehrinizi Seçin": { en: "Choose Your City", az: "Şəhərinizi Seçin", ar: "اختر مدينتك" },
    "Yaşadığınız başkent kalkış noktanızdır. Bakü, Dubai, Riyad veya Kahire şubemiz sefer öncesi tüm işlemlerinizi yürütür.": { en: "The capital you live in is your departure point. Our Baku, Dubai, Riyadh or Cairo branch handles everything before your trip.", az: "Yaşadığınız paytaxt sizin uçuş nöqtənizdir. Bakı, Dubay, Ər-Riyad və ya Qahirə filialımız səfərdən əvvəlki bütün işləri həll edir.", ar: "العاصمة التي تعيش فيها هي نقطة انطلاقك. يتولى فرعنا في باكو أو دبي أو الرياض أو القاهرة جميع إجراءاتك قبل الرحلة." },
    "Karşı Başkenti Belirleyin": { en: "Pick the Partner Capital", az: "Qarşı Paytaxtı Seçin", ar: "حدد العاصمة المقابلة" },
    "Diğer üç başkentten birini seçin ya da dördünü tek rotada birleştiren Grand Tur ile tüm koridoru gezin.": { en: "Choose one of the other three capitals, or tour the whole corridor with the Grand Tour that links all four on a single route.", az: "Digər üç paytaxtdan birini seçin və ya dördünü tək marşrutda birləşdirən Grand Tur ilə bütün dəhlizi gəzin.", ar: "اختر إحدى العواصم الثلاث الأخرى، أو تجول في الممر كله مع الجولة الكبرى التي تجمع العواصم الأربع في مسار واحد." },
    "12 karşılıklı rota": { en: "12 reciprocal routes", az: "12 qarşılıqlı marşrut", ar: "12 مسارًا متبادلًا" },
    "Ulaşım ve Paketinizi Kurun": { en: "Build Your Transport & Package", az: "Nəqliyyat və Paketinizi Qurun", ar: "جهّز وسيلة النقل والباقة" },
    "3 uçaklık filomuzla direkt uçuş veya 80 araçlık VIP otobüs filosu; otel, vize desteği ve rehber aynı pakette.": { en: "A direct flight with our 3-aircraft fleet or our 80-vehicle VIP coach fleet; hotel, visa support and guide in the same package.", az: "3 təyyarəlik donanmamızla birbaşa uçuş və ya 80 maşınlıq VIP avtobus donanması; otel, viza dəstəyi və bələdçi eyni paketdə.", ar: "رحلة مباشرة بأسطولنا المكوّن من 3 طائرات أو أسطول الحافلات الفاخرة المكوّن من 80 مركبة؛ الفندق ودعم التأشيرة والمرشد في باقة واحدة." },
    "3 uçak · 80 araç": { en: "3 aircraft · 80 vehicles", az: "3 təyyarə · 80 maşın", ar: "3 طائرات · 80 مركبة" },
    "Şubemiz Sizi Karşılasın": { en: "Our Branch Welcomes You", az: "Filialımız Sizi Qarşılasın", ar: "فرعنا في استقبالك" },
    "Varış şehrindeki Ferhat Turizm ekibi sizi terminalde karşılar, tur boyunca eşlik eder ve dönüşte aynı özenle uğurlar.": { en: "The Ferhat Turizm team in your destination city meets you at the terminal, accompanies you throughout the tour and sees you off with the same care.", az: "Gəldiyiniz şəhərdəki Ferhat Turizm komandası sizi terminalda qarşılayır, tur boyu müşayiət edir və qayıdışda eyni qayğı ilə yola salır.", ar: "يستقبلك فريق فرحات للسياحة في مدينة الوصول عند المحطة، ويرافقك طوال الجولة، ويودعك عند العودة بالعناية نفسها." },
    "7/24 yerel destek": { en: "24/7 local support", az: "7/24 yerli dəstək", ar: "دعم محلي على مدار الساعة" },
    "Karşılıklı Turları İncele →": { en: "Explore Reciprocal Tours →", az: "Qarşılıqlı Turlara Baxın →", ar: "استعرض الجولات المتبادلة ←" },
    "Şube ve Rota Ağını Gör": { en: "See Branches & Route Network", az: "Filial və Marşrut Şəbəkəsinə Baxın", ar: "شاهد شبكة الفروع والمسارات" },
    "Tek Yön": { en: "One Way", az: "Bir istiqamət", ar: "ذهاب فقط" },
    "Koltuk Seç": { en: "Choose Seat", az: "Oturacaq seç", ar: "اختر المقعد" },
    "İncele & Bilet Al": { en: "View & Book", az: "Bax və Bilet Al", ar: "التفاصيل والحجز" },
    "Tüm Turları ve Karşılıklı Seferleri Keşfet": { en: "Explore All Tours & Routes", az: "Bütün Turları və Səfərləri Kəşf Et", ar: "استكشف جميع الجولات والرحلات" },
    "4 Başkent Arasında Canlı Uçuş Sahnesi": { en: "Live 4-Capital Flight Stage", az: "4 Paytaxt Arasında Canlı Uçuş Səhnəsi", ar: "مسرح الرحلات المباشر بين 4 عواصم" },
    "Anlık Kalkış & Karşılıklı Sefer Ekranı": { en: "Live Departures & Schedules Board", az: "Anlıq Uçuş və Qarşılıqlı Səfər Lövhəsi", ar: "لوحة المغادرة والرحلات المباشرة" },
    "Kendi Rotanı Kur, 3D Biniş Kartını Tasarla & Pusulayı Çevir": { en: "Build Your Route, Design 3D Boarding Pass & Spin Compass", az: "Öz Marşrutunu Qur, 3D Minik Kartı Hazırla və Kompası Fırlat", ar: "صمم مسارك وبطاقة الصعود ثلاثية الأبعاد وأدر البوصلة" },
    "Rüya Rota & Bütçe Sihirbazı": { en: "Dream Route & Budget Wizard", az: "Xəyal Marşrutu və Büdcə Sehrkarı", ar: "معالج المسار والميزانية" },
    "3D Holografik Biniş Kartı (+PNG)": { en: "3D Holographic Boarding Pass (+PNG)", az: "3D Holoqrafik Minik Kartı (+PNG)", ar: "بطاقة صعود ثلاثية الأبعاد (+PNG)" },
    "Altın Pusula “Beni Şaşırt”": { en: "Golden Compass “Surprise Me”", az: "Qızıl Kompas “Məni Təəccübləndir”", ar: "البوصلة الذهبية «فاجئني»" },
    "Paketi Sepete Ekle": { en: "Add Package to Cart", az: "Paketi Səbətə Əlavə Et", ar: "أضف الباقة للسلة" },
    "Bilete Aktar": { en: "Go to Tickets", az: "Biletə Keç", ar: "انتقل للحجز" },
    "Gökyüzü Business & 2+1 Kara Filosu Kabinlerini Canlı Kıyaslayın": { en: "Compare Air Business & 2+1 Coach VIP Cabins Live", az: "Hava Business və 2+1 Quru VIP Kabinlərini Canlı Müqayisə Edin", ar: "قارن مباشرة بين مقصورة الطائرة والحافلة الفاخرة 2+1" },
    "Ferhat Turizm Keşif & Güvence Ekosistemi": { en: "Explore & Protection Ecosystem", az: "Ferhat Turizm Kəşf və Təminat Ekosistemi", ar: "منظومة الاستكشاف والحماية الشاملة" },
    "Rakamlarla Ferhat Turizm Gücü": { en: "Ferhat Turizm by the Numbers", az: "Rəqəmlərlə Ferhat Turizm Gücü", ar: "قوة فرحات للسياحة بالأرقام" },
    "Yolcu Uçağı": { en: "Passenger Aircraft", az: "Sərnişin Təyyarəsi", ar: "طائرات ركاب" },
    "Lüks Kara Aracı": { en: "Luxury VIP Coaches", az: "Lüks Quru Nəqliyyatı", ar: "مركبات برية فاخرة" },
    "Başkent Şubesi": { en: "Capital Branches", az: "Paytaxt Filialı", ar: "فروع العواصم" },
    "Mutlu Gezgin": { en: "Happy Travelers", az: "Məmnun Səyahətçi", ar: "مسافر سعيد" },
    "Filomuzun Detaylarını İnceleyin": { en: "Explore Our Full Fleet", az: "Donanmamızın Detallarına Baxın", ar: "استعرض تفاصيل أسطولنا" },
    "4 Başkent Hava Durumu, Anlık Vize & Bagaj Asistanı": { en: "4-Capital Weather, Instant Visa & Baggage Assistant", az: "4 Paytaxt Hava Proqnozu, Anlıq Viza və Baqaj Köməkçisi", ar: "الطقس والتأشيرات وحاسبة الأمتعة للعواصم الأربع" },
    "4 Başkent Hava & İklim": { en: "4-Capital Weather", az: "4 Paytaxt Hava və İqlim", ar: "طقس العواصم الأربع" },
    "Anlık Vize Denetleyici": { en: "Instant Visa Checker", az: "Anlıq Viza Yoxlayıcı", ar: "فاحص التأشيرات الفوري" },
    "Bagaj & Kabin Hesaplayıcı": { en: "Baggage Calculator", az: "Baqaj Hesablayıcı", ar: "حاسبة الأمتعة" },
    "Ortadoğu'da Ferhat Turizm Ayrıcalığı": { en: "The Ferhat Turizm Distinction", az: "Yaxın Şərqdə Ferhat Turizm Üstünlüyü", ar: "تميّز فرحات للسياحة في الشرق الأوسط" },
    "Yolcularımız Bizim İçin Ne Diyor?": { en: "What Our Travelers Say", az: "Sərnişinlərimiz Nə Deyir?", ar: "ماذا يقول مسافرونا عنا؟" },

    // --- BİLET ALMA MOTORU, SEPET, ÜYELİK & PROFİL ---
    "Bilet İnceleme & Rezervasyon Motoru": { en: "Ticket Search & Booking Engine", az: "Bilet Axtarışı və Rezervasiya Mühərriki", ar: "محرك البحث وحجز التذاكر" },
    "Bilet & Koltuk Seçimi": { en: "Ticket & Seat Selection", az: "Bilet və Oturacaq Seçimi", ar: "اختيار التذكرة والمقعد" },
    "Kabin Koltuk Seçimi": { en: "Cabin Seat Selection", az: "Kabin Oturacaq Seçimi", ar: "اختيار مقعد المقصورة" },
    "Fiyat ve Rezervasyon Özeti": { en: "Fare & Booking Summary", az: "Qiymət və Rezervasiya Xülasəsi", ar: "ملخص السعر والحجز" },
    "Sepete Ekle & Ödemeye Geç": { en: "Add to Cart & Checkout", az: "Səbətə At və Ödənişə Keç", ar: "أضف للسلة وتابع الدفع" },
    "Üye Giriş Portalı": { en: "Member Sign-In Portal", az: "Üzv Giriş Portalı", ar: "بوابة تسجيل دخول الأعضاء" },
    "Yeni Üyelik Oluşturun": { en: "Create Your Member Account", az: "Yeni Üzvlük Yaradın", ar: "إنشاء حساب عضو جديد" },
    "Kullanıcı Paneli & Biletlerim": { en: "Member Dashboard & Tickets", az: "İstifadəçi Paneli və Biletlərim", ar: "لوحة المسافر وتذاكري" },
    "Sepet & Ödeme": { en: "Cart & Checkout", az: "Səbət və Ödəniş", ar: "السلة والدفع الآمن" },
    "Sepetinizdeki Rezervasyonlar": { en: "Your Cart Reservations", az: "Səbətinizdəki Rezervasiyalar", ar: "حجوزاتك في السلة" },
    "Güvenli Ödeme Yöntemi Seçiniz": { en: "Select Secure Payment Method", az: "Təhlükəsiz Ödəniş Üsulunu Seçin", ar: "اختر وسيلة الدفع الآمنة" },

    // --- FOOTER & ORTAK ---
    "Keşfet & Seferler": { en: "Explore & Routes", az: "Kəşf Et və Səfərlər", ar: "الاستكشاف والرحلات" },
    "Ortadoğu Temsilciliklerimiz & Şubeler": { en: "Regional Offices & Branches", az: "Regional Nümayəndəliklər və Filiallar", ar: "مكاتبنا وفروعنا الإقليمية" },
    "Tüm Turlar": { en: "All Tours", az: "Bütün Turlar", ar: "جميع الجولات" },
    "Bilet Satın Al": { en: "Buy Tickets", az: "Bilet Al", ar: "شراء التذاكر" },
    "Şehir Rehberi": { en: "City Guide", az: "Şəhər Bələdçisi", ar: "دليل المدن" },
    "Şube Tanıtımı": { en: "Branch Lounges", az: "Filiallar", ar: "الفروع والصالات" },
    "Personel & Kabin": { en: "Crew & Cabin", az: "Heyət və Kabin", ar: "الطاقم والمقصورة" },
    "Referanslarımız": { en: "References", az: "Referanslarımız", ar: "شركاؤنا" },
    "Kariyer & Başvuru": { en: "Careers", az: "Karyera", ar: "الوظائف" },
    "İletişim": { en: "Contact", az: "Əlaqə", ar: "اتصل بنا" },
    "Çerez Politikası": { en: "Cookie Policy", az: "Kuki Siyasəti", ar: "سياسة ملفات الارتباط" },
    "Başa Dön": { en: "Back to Top", az: "Yuxarı Qayıt", ar: "العودة للأعلى" },
    "Şube Canlı Konumları": { en: "Live Branch Locations", az: "Filialların Canlı Ünvanları", ar: "مواقع الفروع المباشرة" },
    "Favori": { en: "Saved", az: "Sevimli", ar: "المفضلة" },
    "Kıyasla": { en: "Compare", az: "Müqayisə", ar: "مقارنة" },
    "Canlı": { en: "Motion", az: "Canlı", ar: "حيوي" },
    "Sakin": { en: "Calm", az: "Sakit", ar: "هادئ" },
    "Bakü": { en: "Baku", az: "Bakı", ar: "باكو" },
    "Dubai": { en: "Dubai", az: "Dubay", ar: "دبي" },
    "Riyad": { en: "Riyadh", az: "Riyad", ar: "الرياض" },
    "Kahire": { en: "Cairo", az: "Qahirə", ar: "القاهرة" },
    // --- SERGİ REVİZYONU: TUR DETAY & ORTAK BİLEŞENLER ---
    "Turu İncele": { en: "View Tour", az: "Tura bax", ar: "عرض الجولة" },
    "Tur Detayı": { en: "Tour Details", az: "Tur təfərrüatı", ar: "تفاصيل الجولة" },
    "Günlük Program": { en: "Itinerary", az: "Gündəlik proqram", ar: "البرنامج اليومي" },
    "Dahil & Hariç": { en: "Included & Excluded", az: "Daxil və xaric", ar: "المشمول وغير المشمول" },
    "Konaklama": { en: "Accommodation", az: "Yerləşmə", ar: "الإقامة" },
    "Vize & Pratik Bilgi": { en: "Visa & Practical Info", az: "Viza və praktik məlumat", ar: "التأشيرة ومعلومات عملية" },
    "İptal & İade": { en: "Cancellation & Refund", az: "Ləğv və geri qaytarma", ar: "الإلغاء والاسترداد" },
    "Yorumlar": { en: "Reviews", az: "Rəylər", ar: "التقييمات" },
    "Gün Gün Tur Programı": { en: "Day-by-Day Itinerary", az: "Gün-gün tur proqramı", ar: "برنامج الجولة يوماً بيوم" },
    "Fiyata Dahil": { en: "Included", az: "Qiymətə daxildir", ar: "مشمول في السعر" },
    "Fiyata Dahil Değil": { en: "Not Included", az: "Qiymətə daxil deyil", ar: "غير مشمول في السعر" },
    "Kişi başı başlayan fiyat": { en: "Starting price per person", az: "Nəfər başına başlanğıc qiymət", ar: "السعر يبدأ للشخص" },
    "Kalkış Tarihi": { en: "Departure Date", az: "Uçuş tarixi", ar: "تاريخ المغادرة" },
    "Yetişkin": { en: "Adults", az: "Böyüklər", ar: "البالغون" },
    "Çocuk (2–11)": { en: "Children (2–11)", az: "Uşaq (2–11)", ar: "الأطفال (2–11)" },
    "Oda Tipi": { en: "Room Type", az: "Otaq növü", ar: "نوع الغرفة" },
    "Ek Hizmetler": { en: "Extras", az: "Əlavə xidmətlər", ar: "خدمات إضافية" },
    "Seyahat sigortası": { en: "Travel insurance", az: "Səyahət sığortası", ar: "تأمين السفر" },
    "VIP havalimanı transferi": { en: "VIP airport transfer", az: "VIP hava limanı transferi", ar: "نقل VIP من المطار" },
    "Toplam": { en: "Total", az: "Cəmi", ar: "الإجمالي" },
    "Hemen Rezervasyon Yap": { en: "Book Now", az: "İndi rezerv et", ar: "احجز الآن" },
    "Sepete Ekle": { en: "Add to Cart", az: "Səbətə əlavə et", ar: "أضف إلى السلة" },
    "24 saat içinde ücretsiz iptal": { en: "Free cancellation within 24 hours", az: "24 saat ərzində pulsuz ləğv", ar: "إلغاء مجاني خلال 24 ساعة" },
    "3D Secure güvenli ödeme": { en: "3D Secure payment", az: "3D Secure təhlükəsiz ödəniş", ar: "دفع آمن 3D Secure" },
    "7/24 Türkçe destek": { en: "24/7 support", az: "7/24 dəstək", ar: "دعم على مدار الساعة" },
    "WhatsApp ile danışın": { en: "Ask on WhatsApp", az: "WhatsApp ilə soruşun", ar: "تواصل عبر واتساب" },
    "Bunları da Beğenebilirsiniz": { en: "You May Also Like", az: "Bunlar da xoşunuza gələ bilər", ar: "قد يعجبك أيضاً" },
    "Rotanızı Genişletin": { en: "Extend Your Route", az: "Marşrutunuzu genişləndirin", ar: "وسّع رحلتك" },
    "Rezervasyon": { en: "Booking", az: "Rezervasiya", ar: "الحجز" },
    "İçeriğe atla": { en: "Skip to content", az: "Məzmuna keç", ar: "انتقل إلى المحتوى" },
    "Misafir Değerlendirmeleri": { en: "Guest Reviews", az: "Qonaq rəyləri", ar: "تقييمات الضيوف" },
    "Konaklama & Oda Seçenekleri": { en: "Accommodation & Rooms", az: "Yerləşmə və otaqlar", ar: "الإقامة والغرف" },
    "Vize, Belgeler & Pratik Bilgiler": { en: "Visa, Documents & Practical Info", az: "Viza, sənədlər və praktik məlumat", ar: "التأشيرة والوثائق ومعلومات عملية" },
    "Esnek İptal & İade Koşulları": { en: "Flexible Cancellation Policy", az: "Çevik ləğv şərtləri", ar: "سياسة إلغاء مرنة" },
    "Fiyata Dahil Olan & Olmayan Hizmetler": { en: "What's Included & Not Included", az: "Daxil olan və olmayan xidmətlər", ar: "الخدمات المشمولة وغير المشمولة" },
    "Süre": { en: "Duration", az: "Müddət", ar: "المدة" },
    "Ulaşım": { en: "Transport", az: "Nəqliyyat", ar: "النقل" },
    "Grup": { en: "Group", az: "Qrup", ar: "المجموعة" },
    "Misafir Puanı": { en: "Guest Rating", az: "Qonaq reytinqi", ar: "تقييم الضيوف" },
    "Vize": { en: "Visa", az: "Viza", ar: "التأشيرة" },
    "Para Birimi": { en: "Currency", az: "Valyuta", ar: "العملة" },
    "Saat Dilimi": { en: "Time Zone", az: "Saat qurşağı", ar: "المنطقة الزمنية" },
    "Priz & Voltaj": { en: "Plugs & Voltage", az: "Rozetka və gərginlik", ar: "المقابس والجهد" },
    "Dil": { en: "Language", az: "Dil", ar: "اللغة" },
    "En İyi Dönem": { en: "Best Season", az: "Ən yaxşı mövsüm", ar: "أفضل موسم" },
    "Kıyafet": { en: "Dress Code", az: "Geyim", ar: "اللباس" },
    "Acil Numara": { en: "Emergency", az: "Təcili nömrə", ar: "رقم الطوارئ" },
    "Lisanslı A Grubu acente": { en: "Licensed Group A agency", az: "Lisenziyalı A qrupu agentlik", ar: "وكالة مرخصة فئة أ" },
    "Uluslararası bilet yetkisi": { en: "International ticketing", az: "Beynəlxalq bilet səlahiyyəti", ar: "صلاحية إصدار تذاكر دولية" },
    "İlk 24 saat tam iade": { en: "Full refund in first 24h", az: "İlk 24 saat tam geri qaytarma", ar: "استرداد كامل خلال 24 ساعة" },
    "4 başkentte yerel ekip": { en: "Local teams in 4 capitals", az: "4 paytaxtda yerli komanda", ar: "فرق محلية في 4 عواصم" },
    "Çok Satan": { en: "Best Seller", az: "Ən çox satılan", ar: "الأكثر مبيعاً" },
    "Uçak + VIP Tur": { en: "Flight + VIP Tour", az: "Təyyarə + VIP tur", ar: "طيران + جولة VIP" },
    "Kara Filosu": { en: "Ground Fleet", az: "Quru donanması", ar: "الأسطول البري" },
    "Tarih & Nil": { en: "History & Nile", az: "Tarix və Nil", ar: "التاريخ والنيل" },
    "+ Tüm fotoğraflar": { en: "+ All photos", az: "+ Bütün fotolar", ar: "+ كل الصور" },
    "/ kişi": { en: "/ person", az: "/ nəfər", ar: "/ للشخص" },
    "Rotadan çıktınız": { en: "You're off route", az: "Marşrutdan çıxdınız", ar: "لقد خرجت عن المسار" },
    "Anasayfaya Dön": { en: "Back to Home", az: "Ana səhifəyə qayıt", ar: "العودة للرئيسية" },
    "Seyahat Öncesi Bilmeniz Gerekenler": { en: "Before You Travel", az: "Səyahətdən əvvəl bilməli olduqlarınız", ar: "ما يجب معرفته قبل السفر" }
  };

  // Arama/normalizasyon anahtarlı hızlı harita
  const HARITA = {};
  Object.keys(SOZLUK).forEach(function (tr) {
    HARITA[tr.replace(/\s+/g, " ").trim()] = SOZLUK[tr];
  });

  let aktifDil = "tr";
  try {
    const kayit = localStorage.getItem("ferhat_turizm_secili_dil");
    if (kayit) {
      let kod = kayit;
      if (kayit.trim().startsWith("{")) {
        const obj = JSON.parse(kayit);
        kod = obj && obj.kod ? String(obj.kod) : "tr";
      }
      kod = kod.toLowerCase();
      if (kod === "tr" || kod === "en" || kod === "az" || kod === "ar") {
        aktifDil = kod;
      }
    }
  } catch (e) {}

  function metinCevir(hamTr, hedefDil) {
    const dil = hedefDil || aktifDil;
    if (dil === "tr" || !hamTr) return hamTr;
    const temiz = hamTr.replace(/\s+/g, " ").trim();
    if (!temiz) return hamTr;

    // 1. Tam eşleşme
    if (HARITA[temiz] && HARITA[temiz][dil]) {
      return hamTr.replace(temiz, HARITA[temiz][dil]);
    }

    // 2. Sonunda ok veya işaret varsa ayrıştırıp eşle (örn. "Tüm Turları Keşfet →")
    const m = temiz.match(/^(.+?)(\s*[→←↑↗▾✓&]+)$/);
    if (m) {
      const govde = m[1].trim();
      const son = m[2];
      if (HARITA[govde] && HARITA[govde][dil]) {
        return hamTr.replace(temiz, HARITA[govde][dil] + son);
      }
    }

    return hamTr;
  }

  const ATLA = { SCRIPT: 1, STYLE: 1, SVG: 1, CODE: 1, PRE: 1, TEXTAREA: 1 };

  function domCevir(dil) {
    aktifDil = (dil === "en" || dil === "az" || dil === "ar") ? dil : "tr";
    document.documentElement.setAttribute("lang", aktifDil);
    document.documentElement.setAttribute("dir", aktifDil === "ar" ? "rtl" : "ltr");

    if (!document.body || !document.createTreeWalker) return;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const p = node.parentElement;
      if (!p || ATLA[p.tagName]) continue;
      if (p.closest && p.closest("script, style, svg, .nav-dil-secenek, .nav-kur-secenek, .ft-ulke-kod-rozet")) continue;

      if (node._ftOrigTr === undefined) {
        const v = node.nodeValue || "";
        const temiz = v.replace(/\s+/g, " ").trim();
        if (!temiz) continue;
        // Sadece sözlükte karşılığı olan veya sonu okla bitenleri kaydet
        const okM = temiz.match(/^(.+?)(\s*[→←↑↗▾✓]+)$/);
        const aday = okM ? okM[1].trim() : temiz;
        if (HARITA[temiz] || HARITA[aday]) {
          node._ftOrigTr = v;
        }
      }

      if (node._ftOrigTr !== undefined) {
        node.nodeValue = aktifDil === "tr" ? node._ftOrigTr : metinCevir(node._ftOrigTr, aktifDil);
      }
    }

    // Placeholder çevirileri
    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(function (inp) {
      if (inp._ftOrigPh === undefined) {
        const ph = (inp.getAttribute("placeholder") || "").trim();
        if (HARITA[ph]) inp._ftOrigPh = ph;
      }
      if (inp._ftOrigPh !== undefined) {
        inp.setAttribute("placeholder", aktifDil === "tr" ? inp._ftOrigPh : metinCevir(inp._ftOrigPh, aktifDil));
      }
    });

    // Canlı Destek açılış mesajını aktif dile uyarla
    const ilkBotMesaj = document.querySelector("#cdMesajlar .cd-bot");
    if (ilkBotMesaj && !ilkBotMesaj.getAttribute("data-ozel")) {
      const selamlar = {
        tr: 'Merhaba! <strong>Ferhat Turizm 7/24 Canlı Destek</strong> masasına hoş geldiniz. Bakü, Dubai, Riyad ve Kahire seferlerimiz hakkında size nasıl yardımcı olabilirim?',
        en: 'Welcome to <strong>Ferhat Turizm 24/7 Live Concierge</strong>! How may I assist you with flights, tours, visas, or VIP services across Baku, Dubai, Riyadh & Cairo?',
        az: 'Xoş gəlmisiniz! <strong>Ferhat Turizm 7/24 Canlı Dəstək</strong> xidmətindəyik. Bakı, Dubay, Riyad və Qahirə səfərlərimiz barədə sizə necə kömək edə bilərəm?',
        ar: 'مرحباً بكم في <strong>خدمة عملاء فرحات للسياحة 24/7</strong>! كيف يمكننا مساعدتكم في رحلات باكو ودبي والرياض والقاهرة؟'
      };
      const saatSpan = ilkBotMesaj.querySelector(".cd-mesaj-saat");
      const saatHtml = saatSpan ? saatSpan.outerHTML : "";
      ilkBotMesaj.innerHTML = (selamlar[aktifDil] || selamlar.tr) + saatHtml;
    }

    window.dispatchEvent(new CustomEvent("ft:dilDegisti", { detail: aktifDil }));
  }

  window.ftDilUygula = domCevir;
  window.ftCevir = metinCevir;
  window.ftAktifDil = function () { return aktifDil; };

  function baslat() {
    if (aktifDil !== "tr") {
      // script.js dinamik öğeleri (seyahat kiti, concierge vb.) oluşturduktan sonra da uygula
      setTimeout(function () { domCevir(aktifDil); }, 40);
      setTimeout(function () { domCevir(aktifDil); }, 280);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", baslat);
  } else {
    baslat();
  }
})();
