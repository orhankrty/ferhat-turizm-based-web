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
