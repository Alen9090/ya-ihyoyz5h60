/* Davalar 2: yalıdan sonraki yıllar (dönem 4-6) */
(function(){
const {cast,dava}=YA;
const C=(id,n,skin,hair,hc,eye,cloth,acc,p,r)=>cast(id,n,{skin,hair,hc,eye,cloth,acc:acc||{}},p,r);
C('hakan','Hakan Bilgin',1,'erkek','#2a2a2a',0,'#1b1b2b',{stubble:1},.8,1.12);
C('kemal','Veteriner Kemal',2,'kasket','#5a3a22',0,'#4e6b3a',{beard:1},.66,.98);
C('gonul','Gönül Hanım',1,'topuz','#3b2418',2,'#8a2d3c',{earrings:'#c9a063',lips:'#9a3a3a'},1.1,1.0);
C('ferhat','"Dr." Ferhat',1,'dalga','#1b1412',1,'#e9efe8',{},.85,1.08);
C('aziz','Aziz Bey',3,'erkek','#555',0,'#5a3a22',{mustache:1,old:1},.58,.92);
C('irem','İrem',1,'kisa','#ff7a5c',2,'#1b1b1b',{earrings:'#e9efe8',lashes:1},1.22,1.15);
C('cenk','Cenk',1,'erkek','#7a5a3a',2,'#2c4f7c',{stubble:1},.8,1.05);
C('nil','Nil',0,'uzun','#e0c080',4,'#ff9fb2',{lashes:1,lips:'#e05a7a',blush:1},1.4,1.15);
C('sevket','Şevket Bey',2,'kel','#888',0,'#6b6b52',{mustache:'#aaa',old:1,glasses:'#1b1412'},.6,.95);
C('melahat','Melahat Hanım',0,'topuz','#e8e4dc',4,'#5a3a5a',{old:1,earrings:'#c9a063'},1.02,.82);
C('nevzat','Nevzat',2,'kel','#555',0,'#3a3a3a',{stubble:1,old:1,thick:1},.5,.9);
C('pervin','Suflör Pervin',1,'kivircik','#5a3a5a',3,'#2b2b3b',{glasses:'#c9a063',old:1},1.0,1.0);
C('necmi','Necmi Reis',4,'kasket','#3a3a3a',0,'#2c4f7c',{beard:'#888',old:1},.5,.88);
C('haluk','Prof. Haluk Er',1,'kel','#ccc',1,'#4a4f52',{glasses:'#1b1412',old:1,beard:'#ccc'},.66,.96);

/* ---------- DÖNEM 4 ---------- */
dava('keman',{per:4,at:'yenikoy',t:'Yalıda Konser',tease:'Ünlü bir kemancının iki yüz yıllık kemanı konserden bir saat önce kayboldu.',bg:'yali',who:'hakan',
 intro:[['n','Yeniköy\'de bir yalı, bahçede sandalyeler dizili. Konser iptal. Kemancı Lea Varol hıçkırıyor.'],
  ['murat','Keman kutusu açık, içi boş. Piyanist Ayla, menajer Hakan ve öğrenci Mert sahne arkasındaymış.'],
  ['hakan','Kutuyu kendi ellerimle buraya getirdim. Kemanın sigortası dün yenilendi neyse ki; poliçe 4471-Ç. Ama para değil mesele, ruhu!']],
 obs:{x:'Kutunun kadifesi kemanın şeklini taşıyor. {recine|Kutunun dibi reçine tozuyla kaplı, ama çenelik yuvası tertemiz; keman bu kutuya bugün hiç girmemiş.} {ayla|Piyanist Ayla, Lea\'nın onu yıllardır gölgede bıraktığını saklamıyor.}\n\n{police|Hakan poliçe numarasını ezbere ve iki kez söylüyor.} {mert|Öğrenci Mert\'in kendi kemanı çatlak, yenisini alacak parası yok.}',
  it:{recine:[1,'Kutu boş geldi. Keman yalıya hiç getirilmedi; kaybolma burada olmadı.'],police:[1,'Dün yenilenen poliçeyi ezbere bilen bir menajer. Yeni teminat tutarı iki katı.'],ayla:[0,'Kıskançlık var; ama kutu boş geldiyse Ayla\'nın dokunacağı bir keman yoktu.'],mert:[0,'Fakir öğrenci, her kayıp kemanın ilk şüphelisi. Burada sadece üzgün.']}},
 sus:['Piyanist Ayla','Menajer Hakan','Öğrenci Mert'],ans:['hakan'],
 ok:[['me','Hakan Bey, keman bu kutuya bugün hiç girmedi. Çenelik yuvası tozsuz.'],['hakan','İsviçre\'de bir koleksiyoncu… sigortadan da… İkisi birden. Kimse zarar görmeyecekti.'],['n','Lea kemanını iki hafta sonra Zürih\'te bir kasada buluyor. Sana bir konser bileti gönderiyor: ön sıra.']],
 no:[['murat','Kutunun içine bak. Bir keman bırakır mı orada izini?'],['n','Hakan\'ın arabasının bagajında ikinci bir kutu var.']]});

dava('at',{per:4,at:'beykoz',t:'Beykoz\'da Bir At',tease:'Yarış favorisi bir at ahırında ölü bulundu. Sahibi cinayet diyor.',bg:'garden',who:'kemal',
 intro:[['n','Beykoz\'da bir çiftlik. Ahırın kapısında saman, sinekler, bir sessizlik.'],
  ['murat','"Rüzgârgülü" adında bir yarış atı. Pazar günü koşacaktı. Seyis Rasim, rakip at sahibi Oya Hanım ve veteriner Kemal sorgulandı.'],
  ['kemal','Ben ahıra cuma akşamından beri girmedim. Kolik olabilir, atlarda çok olur. Kimse kimseyi öldürmedi.']],
 obs:{x:'Kemal ahırın dışında duruyor. {bot|Botlarının kenarında ahırın kırmızı, killi toprağı yeni ve nemli.} {oya|Oya Hanım\'ın atı, Rüzgârgülü yokken pazar günü favori olacak.}\n\n{kapak|Samanın arasında mavi bir şırınga kapağı; veterinerin çantasındakilerle aynı renk.} {rasim|Seyis Rasim\'in nefesi rakı kokuyor.}',
  it:{bot:[1,'Ahırın toprağı dün geceki yağmurla ıslandı; bu çamur yeni.'],kapak:[1,'Bu tip kapak sadece veteriner reçeteli ilaçlarda var.'],oya:[0,'Kazanacak olan rakip en kolay şüpheli; Oya o gece İzmir\'deymiş.'],rasim:[0,'İçki yüzünden kapıyı açık unutmuş olabilir; ama iğne yapmayı bilmez.']}},
 sus:['Seyis Rasim','Oya Hanım','Veteriner Kemal'],ans:['kemal'],
 ok:[['me','Kemal Bey, ahıra cumadan beri girmediyseniz botlarınızdaki çamur nereden?'],['kemal','Bahis borcu. Biri bana atın koşmamasını söyledi. Sadece hasta olacaktı. Doz… yanlış.'],['n','Ahırda kimse konuşmuyor. Bir taya bakıyorsun; annesinin yerini kokluyor.']],
 no:[['murat','Kapağın rengine bak. Kimin çantası mavi?'],['n','Kemal\'in çantasındaki boş flakon her şeyi söylüyor.']]});

dava('secim',{per:4,at:'sisli',t:'Seçim Gecesi',tease:'Bir belediye başkan adayının gizli konuşması rakip kanala sızdı.',bg:'office',who:'gonul',
 intro:[['n','Şişli\'de bir seçim bürosu. Duvarlarda afişler, masada soğumuş pideler.'],
  ['murat','Adayın kapanış konuşması yayından iki gün önce rakip kanalda. Metni kampanya müdürü Tuba, şoför Hasan ve adayın eşi Gönül Hanım görebilirmiş.'],
  ['gonul','Ben o metni hiç görmedim ki. Siyaset benim işim değil; ben sadece kocamın yanında dururum.']],
 obs:{x:'Sızan metnin çıktısı masada. {herkez|Metinde iki kez "herkez" diye yazılmış. Gönül Hanım\'ın telefonda gelen mesajında da aynı yazım hatası var.} {tuba|Tuba rakip kanalda çalışan biriyle eskiden evliymiş.}\n\n{fikra|Gönül Hanım konuşurken metnin ilk paragrafındaki fıkrayı neredeyse kelimesi kelimesine kendisi anlatıyor.} {hasan|Şoför Hasan\'ın arabasında rakip partinin bir broşürü var.}',
  it:{herkez:[1,'İnsan yazım hatasını bir parmak izi gibi taşır.'],fikra:[1,'Görmediği bir metnin fıkrasını aynı kelimelerle anlatıyor.'],tuba:[0,'Eski eş rakip kanalda; bağ var, kanıt yok. Tuba metni kendisi yazmış, kendine zarar vermez.'],hasan:[0,'Broşürü yolda biri vermiş; yarısı okunmamış.']}},
 sus:['Tuba','Şoför Hasan','Gönül Hanım'],ans:['gonul'],
 ok:[['me','Gönül Hanım, "herkez".'],['gonul','Kazansaydı onu bir daha hiç göremeyecektim. Belki kaybederse… eve dönerdi.'],['n','Aday karısına uzun uzun bakıyor. Sonra herkesi odadan çıkarıyor. Sen de çıkıyorsun.']],
 no:[['murat','Yazım hatalarına bak. İnsanlar hatalarını taşır.'],['n','Gönül Hanım\'ın telefonundaki taslak klasörü her şeyi anlatıyor.']]});

dava('doktor',{per:4,at:'levent',t:'Beyaz Önlük',tease:'Lüks bir klinikte ameliyat sonrası bir hasta öldü. Biri doktor değil.',bg:'hospital',who:'ferhat',
 intro:[['n','Levent\'te cam bir bina. Bekleme salonunda orkideler, duvarda diplomalar.'],
  ['murat','Hasta, burun ameliyatından sonra ölmüş. Kliniğin üç hekimi var: Ferhat, Nalan ve anestezist Okan. Sağlık bakanlığı birinin diplomasının sahte olduğundan şüpheleniyor.'],
  ['ferhat','On iki yıldır cerrahım hanımefendi. Diplomam şurada, Latince. Ad multos annos!']],
 obs:{x:'Ferhat duvardaki diplomayı gösteriyor ve okumaya başlıyor. {latince|"Doktor medicinae" yerine "doktor medisine" diyor ve fakültenin adını yanlış söylüyor.} {nalan|Dr. Nalan ameliyattan sonra hiç konuşmamış.}\n\n{nasir|Ferhat\'ın sağ elinin başparmak ve yüzük parmağında kalın, kuaför makasının bıraktığı tipik bir nasır var.} {okan|Anestezist Okan\'ın dosyasında eski bir uyarı cezası.}',
  it:{latince:[1,'Altı yıl tıp okuyan biri kendi diplomasını yanlış okumaz.'],nasir:[1,'Bu nasır cerrahi aletlerden değil, yıllarca kuaför makası tutmaktan.'],nalan:[0,'Sessizlik korkudur; Nalan ne gördüğünü söylemekten çekiniyor.'],okan:[0,'Eski bir uyarı, bugünün sahteciliği değil.']}},
 sus:['Ferhat','Nalan','Okan'],ans:['ferhat'],
 ok:[['me','Ferhat Bey, elleriniz makas tutmuş. Ama ameliyat makası değil.'],['ferhat','On yıl kuaförlük yaptım. Burunları, yüzleri benden iyi kimse görmez. Sadece… kâğıdım yoktu.'],['n','Dr. Nalan sonunda konuşuyor. "Ben her ameliyatta yanındaydım. Korktum."']],
 no:[['murat','Ellerine bak. Eller meslek söyler.'],['n','Bakanlığın kayıtlarında Ferhat adında bir mezun yok.']]});

dava('hali',{per:4,at:'sultanahmet',t:'Halıcı',tease:'Sultanahmet\'te bir halıcı dükkânında, halıların arasında ölü bulundu.',bg:'cafe',who:'aziz',fx:'dust',
 intro:[['n','Sultanahmet\'te dar bir dükkân. Duvarlar boyunca üst üste halılar, havada yün ve kök boya kokusu.'],
  ['murat','Selahattin Bey, altmış yedi. Kafasına ağır bir cisimle vurulmuş. Oğlu Yusuf, ortağı Aziz ve sabah gelen Alman müşteri Greta.'],
  ['aziz','Üç gündür dükkâna uğramadım. Bursa\'daydım. Selahattin kardeşim gibiydi.']],
 obs:{x:'Aziz Bey\'in ayakkabıları boyalı, temiz. {toz|Sadece kenarlarında, dükkânın kapısındaki kök boya tozunun kırmızısı var.} {yusuf|Yusuf babasıyla dükkânı satmak konusunda kavga ettiğini anlatıyor.}\n\n{defter|Kayıp hesap defteri soruluyor. Aziz "o defter yıllardır kayıp" diyor; ama defterin son sayfası dün tarihli bir satış.} {greta|Greta\'nın elinde rulo bir halı; parasını sabah ödemiş.}',
  it:{toz:[1,'Bu kırmızı toz sadece bu kapının eşiğinde. Üç gündür gelmeyen ayakkabıda olmaz.'],defter:[1,'"Yıllardır kayıp" denen defterde dünün satışı yazılı. Aziz defteri biliyor, çünkü almış.'],yusuf:[0,'Kavga eden oğul ilk akla gelendir; o gece Yusuf\'un nöbeti varmış.'],greta:[0,'Sabah gelen turist cesedi bulan kişi; parası kayıtlı.']}},
 sus:['Yusuf','Aziz','Greta'],ans:['aziz'],
 ok:[['me','Aziz Bey, Bursa\'da bu kırmızı toz yok.'],['aziz','Defteri görmüştü. Beş yıldır çaldığımı. Bağırdı, ben de… o yağdanlık elimdeydi.'],['n','Yusuf babasının sevdiği, en eski halıyı bir kenara ayırıyor. "Bunu satmayacağım," diyor.']],
 no:[['murat','Ayakkabılarına bir daha bak. Bu dükkânın eşiği bir imzadır.'],['n','Defter, Aziz\'in arabasının torpidosundan çıkıyor.']]});

/* ---------- DÖNEM 5 ---------- */
dava('podcast',{per:5,at:'kadikoy',t:'Tehdit Edilen Ses',tease:'Ünlü bir suç podcast\'çisi tehdit mesajları alıyor.',bg:'office',who:'irem',
 intro:[['n','Kadıköy\'de bir stüdyo. Duvarlarda ses yalıtım süngerleri, masada iki mikrofon.'],
  ['murat','"Karanlık Dosyalar" podcast\'inin sunucusu Ece Tümer tehdit mesajları alıyor. Yapımcısı İrem, eski kocası Serkan ve "Kuzgun" adlı bir dinleyici şüpheli.'],
  ['irem','Ece çok korkuyor. Biz de. Ama dinlenme rakamları… yani, insanlar ona sahip çıkıyor.']],
 obs:{x:'Tehdit kayıtlarından birini dinliyorsun. Sentetik bir ses. {klima|Arka planda belirli bir uğultu var; bu stüdyonun eski kliması da tam o tonda vızıldıyor.} {kuzgun|"Kuzgun" yorumlarda Ece\'ye takıntılı.}\n\n{saat|İrem\'in tablosuna göre tehditler hep yeni bölüm yayından tam bir saat önce geliyor.} {serkan|Serkan\'ın velayet davası sürüyor.}',
  it:{klima:[1,'Tehdit bu odada kaydedilmiş.'],saat:[1,'Tehditler yayın takvimiyle eşzamanlı; takvimi bilen tek kişi yapımcı.'],kuzgun:[0,'Takıntılı dinleyici gerçek bir sorun; ama stüdyonun kliması onun evinde değil.'],serkan:[0,'Eski koca öfkeli; ama tehdit onun davasına zarar verir.']}},
 sus:['Yapımcı İrem','Serkan','Kuzgun'],ans:['irem'],
 ok:[['me','İrem, bu kayıt bu odada yapılmış. Arkadaki uğultu sizin klimanız.'],['irem','Program bitiyordu. Reklamcılar gidiyordu. Bir korku hikâyesi… insanlar korku hikâyesini sever.'],['n','Ece mikrofonunu kapatıyor. "Gerçek bir hikâye anlatmanın zamanı geldi," diyor.']],
 no:[['murat','Kaydın arkasını dinle. Odalar da konuşur.'],['n','İrem\'in bilgisayarında sentetik ses programı ve kayıtların taslakları.']]});

dava('kosk',{per:5,at:'buyukada',t:'Köşkte Bir Merdiven',tease:'Büyükada\'da yaşlı bir hanımefendi merdivenden düştü. Mirasçıları kapıda.',bg:'yali',who:'cenk',fx:'sepia',
 intro:[{sfx:'horn'},['n','Büyükada\'da beyaz ahşap bir köşk. Fayton sesleri, çam kokusu.'],
  ['murat','Mübeccel Hanım, seksen dokuz. Merdivenden düşmüş. Hizmetlisi Nuriye, yeğeni Cenk ve komşusu emekli albay Talat Bey.'],
  ['cenk','Teyzem bu merdivenlerden altmış yıldır iniyor. Yaşlıydı. Ne yazık ki kaza.']],
 obs:{x:'Ahşap merdiven. {cila|Üçüncü basamakta yeni sürülmüş, parlak, kaygan bir cila tabakası var; diğerleri mat.} {nuriye|Nuriye Hanım\'a vasiyette küçük bir daire bırakılmış.}\n\n{fatura|Cenk\'in arabasının ön koltuğunda bir hırdavat fişi: parke cilası, ölümden bir gün önce.} {talat|Albay Talat\'ın Mübeccel Hanım\'la eski bir arazi davası varmış.}',
  it:{cila:[1,'Yalnızca bir basamak cilalı: tam düşülecek yer.'],fatura:[1,'Ölümden bir gün önce alınan cila. Cenk adaya gelmediğini söylemişti.'],nuriye:[0,'Küçük bir daire için kimse altmış yıllık bir sevgiyi öldürmez.'],talat:[0,'Arazi davası eski; Talat Bey o sabah kızının düğünündeymiş.']}},
 sus:['Nuriye Hanım','Cenk','Albay Talat'],ans:['cenk'],
 ok:[['me','Cenk Bey, cila faturası. Üçüncü basamak.'],['cenk','Köşkü satacaktım. Borçlarım vardı. O ise "ölmeden satılmaz" diyordu.'],['n','Nuriye Hanım merdivenin başında oturmuş, mat basamakları okşuyor.']],
 no:[['murat','Basamaklar aynı mı? Elinle dokun.'],['n','Murat\'ın parmağı üçüncü basamakta kayıyor.']]});

dava('fenomen',{per:5,at:'bebek',t:'Kaçırılan Fenomen',tease:'Milyonlarca takipçisi olan genç bir kadın iki gün kaçırıldığını söylüyor.',bg:'cafe',who:'nil',
 intro:[['n','Bebek\'te bir kafe. Kameralar, flaşlar. Nil battaniyeye sarılmış, gözleri dolu.'],
  ['murat','Nil Ateş, yirmi üç. İki gün bir bodrumda tutulduğunu söylüyor. Menajeri Batu ve eski sevgilisi Arda şüpheli. Takipçi sayısı iki günde ikiye katlanmış.'],
  ['nil','Karanlıktı… çok karanlıktı. Kimsenin yüzünü görmedim. Sadece bir ses.']],
 obs:{x:'Nil ellerini battaniyeden çıkarıyor. {kirpik|Kirpikleri taze takılmış, yapıştırıcısı daha parlak.} {arda|Arda, Nil\'i sosyal medyada engellemiş.}\n\n{sarj|Bodrumda bulunduğu söylenen telefonu yüzde yüz şarjlı.} {batu|Menajer Batu iki gündür hiç uyumamış görünüyor.}',
  it:{kirpik:[1,'İki gün karanlık bir bodrumda kalan biri kirpik takmaz.'],sarj:[1,'İki günlük esarette şarj aleti yok, ama telefon dolu.'],arda:[0,'Engellemek ayrılığın dilidir; kaçırmanın değil.'],batu:[0,'Uykusuz menajer gerçekten aramış; panik sahte değil.']}},
 q:'Bu kaçırılmayı kim kurguladı?',sus:['Nil','Menajer Batu','Arda'],ans:['nil'],
 ok:[['me','Nil, kimse seni kaçırmadı. Kirpiklerin yeni, telefonun dolu.'],['nil','Herkes beni seviyor gibiydi ama kimse beni görmüyordu. İki gün… herkes beni aradı.'],['n','Kameraları kapattırıyorsun. Nil\'in yüzündeki makyaj gözyaşıyla akıyor; ilk kez gerçek görünüyor.']],
 no:[['murat','Hiç düşündün mü, belki kimse onu kaçırmadı?'],['n','Nil\'in arkadaşının evindeki güvenlik kamerası her şeyi gösteriyor.']]});

dava('apartman',{per:5,at:'uskudar',t:'Apartman Toplantısı',tease:'Bir apartmanın bütün yıllık aidatı kasa ile birlikte kayboldu.',bg:'home',who:'sevket',
 intro:[['n','Üsküdar\'da eski bir apartman. Giriş katında katlanır sandalyeler, kızgın komşular.'],
  ['murat','Bu benim işim değil; ama annemin apartmanı. Yönetici Şevket Bey, üç numaradan Hülya Hanım ve kapıcı Mahmut.'],
  ['sevket','Kasa bu sabah kayboldu. Kilit sağlam. Ben kırk yıl memurluk yaptım, bir kuruşa el sürmedim.']],
 obs:{x:'Aidat defteri açık. {defter|Son satır dün akşam Şevket Bey\'in el yazısıyla kapatılmış: "Kasa: 0 TL."} {hulya|Hülya Hanım, Şevket\'in yöneticiliğine itiraz eden dilekçeler yazmış.}\n\n{anahtar|Kasanın kilidi hiç zorlanmamış; tek anahtar Şevket Bey\'in boynundaki zincirde.} {mahmut|Kapıcı Mahmut\'un oğlu üniversiteye başlamış, masrafı çok.}',
  it:{defter:[1,'Kasa bu sabah kaybolduysa dün akşam neden sıfırlanmış?'],anahtar:[1,'Zorlanmamış kilit, tek bir anahtar.'],hulya:[0,'Muhalefet etmek suç değil; Hülya Hanım\'ın tek suçu haklı olmak.'],mahmut:[0,'Masraf var, ama Mahmut\'un o kasayı açacak anahtarı yok.']}},
 sus:['Şevket Bey','Hülya Hanım','Kapıcı Mahmut'],ans:['sevket'],
 ok:[['me','Şevket Bey, kasa dün akşam sıfırlanmış. Sizin el yazınızla.'],['sevket','Torunumun ameliyatı… Sigorta ödemedi. Geri koyacaktım. Ay sonu geri koyacaktım.'],['n','Hülya Hanım bir süre susuyor. Sonra apartmana bir yardım kumbarası koymayı öneriyor.']],
 no:[['murat','Defterin son satırına bak. Dünü oku.'],['n','Şevket Bey defteri görünce oturuyor. Konuşması gerekmiyor.']]});

dava('hayalet',{per:5,at:'rumeli',t:'Perili Ev',tease:'Rumeli Hisarı\'nda satılık bir evde geceleri sesler duyuluyor. Alıcılar kaçıyor.',bg:'room',who:'melahat',fx:['dark','dust'],
 intro:[{sfx:'bell'},['n','Rumeli Hisarı\'nda yıkık dökük bir ahşap ev. Gece. Üst kattan bir kadının şarkı söylediği duyuluyor.'],
  ['murat','Ben hayaletlere inanmıyorum, sen de inanma. Mirasçı Kaya evi satmak istiyor, emlakçı Ufuk müşteri getirdikçe "hayalet" çıkıyor. Bir de bodrum katta kiracı yaşlı bir kadın var: Melahat Hanım.'],
  ['melahat','Bu evde gençliğim var kızım. Şarkı söyleyen benim annem. Ölülerin sesi kalır.']],
 obs:{x:'Merdivenlerde tozun içinde ayak izleri. {iz|İzler küçük, yumuşak tabanlı: terlik izleri.} {kaya|Kaya evi bir otel zincirine satarsa büyük para kazanacak.}\n\n{teyp|Üst kattaki dolabın içinde eski bir kasetçalar ve bir kaset: Melahat Hanım\'ın gençliğinde okuduğu şarkılar.} {ufuk|Emlakçı Ufuk\'un komisyonu satış gecikince düşüyor.}',
  it:{iz:[1,'Hayaletler iz bırakmaz; terlikle gezen biri bırakır.'],teyp:[1,'Şarkı söyleyen ses, bir kasetteki Melahat Hanım.'],kaya:[0,'Satış Kaya\'nın işine gelir; satışı engelleyen o değil.'],ufuk:[0,'Ufuk satış ister; hayalet onun işine gelmez.']}},
 q:'Hayalet kim?',sus:['Kaya','Emlakçı Ufuk','Melahat Hanım'],ans:['melahat'],
 ok:[{fx:'dark:0'},['me','Melahat Hanım. Şarkı sizin. Terlikler de.'],['melahat','Altmış yıldır bu evdeyim. Beni bir huzurevine koyacaklar. Bir hayalet olabilirsem… kalabilirim sanmıştım.'],['n','Kaya bir süre düşünüyor. Sonra Melahat Hanım\'ın bodrum katta ölene kadar kalabileceği bir madde yazdırıyor.']],
 no:[{fx:'dark:0'},['murat','Merdivendeki izlere bak. Hayaletler terlik giymez.'],['n','Dolaptaki kasetçalar hâlâ sıcak.']]});

/* ---------- DÖNEM 6 ---------- */
dava('eskidava',{per:6,at:'fatih',t:'On Beş Yıl',tease:'Murat\'ın yıllar önce çözdüğü bir davanın hükümlüsü masum olduğunu söylüyor.',bg:'court',who:'nevzat',
 intro:[['n','Silivri\'den gelen bir mektup. Tamer Öztürk, on beş yıldır kardeşinin karısını öldürmekten içeride.'],
  ['murat','Benim davamdı. İtiraf etti. Ama bir şey hep içimde kaldı. Bir bak bana. Lütfen.'],
  ['n','Kardeşi Nevzat, eski bekçi Hamdi ve Tamer\'in kendisi. Nevzat\'ı evinde ziyaret ediyorsun.'],
  ['nevzat','O gece eve geldiğimde karım yerdeydi. Tamer başında duruyordu. Elinde bıçak. Allah ondan razı olmasın.']],
 obs:{x:'Nevzat\'ın ifadesini dosyadan okuyorsun, sonra onu dinliyorsun. {ezber|On beş yıl sonra ifadesini kelimesi kelimesine, aynı sırayla, aynı duraklamayla tekrarlıyor. İnsanlar gerçek anıları böyle hatırlamaz; ezberledikleri cümleleri böyle hatırlar.} {hamdi|Bekçi Hamdi o gece bir adamın koştuğunu görmüş ama yüzünü görmemiş.}\n\n{yara|Nevzat\'ın sağ avucunda eski, düz, yarım ay şeklinde bir kesik izi var; kırık bir bıçağın sapı bırakır öyle bir iz.} {tamer|Tamer\'in içkili kavga sicili var.}',
  it:{ezber:[1,'Ezberlenmiş bir hikâye, yaşanmış bir anı gibi değişmez.'],yara:[1,'Kayan bir bıçağın sahibinin avucuna bıraktığı iz. Tamer\'in ellerinde yok.'],hamdi:[0,'Koşan bir adam her şey olabilir; yüzü olmadan bir şey değil.'],tamer:[0,'Kavga sicili bir şiddet geçmişi; o geceyi anlatmıyor. Ve Murat\'ı ilk yanıltan şey de buydu.']}},
 q:'O gece karısını kim öldürdü?',sus:['Tamer','Nevzat','Bekçi Hamdi'],ans:['nevzat'],okD:{sezgi:1,kariyer:2},
 ok:[['me','Nevzat Bey, avucunuzdaki iz. Bıçak kaydı, değil mi?'],['nevzat','Kardeşim itiraf etti. Beni korumak için. Ben de… on beş yıl sustum.'],['murat','On beş yıl. On beş yıl.'],['n','Murat\'ı ilk kez ağlarken görüyorsun. Silivri\'nin kapısında bir adam güneşe çıkarken onu kucaklıyor.']],
 no:[['murat','Hayır… dosyaya bir daha bakalım. Elleri. Ellerine bak.'],['n','Nevzat\'ın avucundaki iz. Murat yıllar önce görmemişti. Sen de ilk bakışta görmedin.']]});

dava('tiyatro',{per:6,at:'taksim',t:'Son Perde',tease:'Bir oyuncu sahnede, oyundaki zehirli kadehi içip gerçekten öldü.',bg:'court',who:'pervin',fx:'red',
 intro:[{sfx:'bell'},['n','Taksim\'de eski bir tiyatro. Kadife koltuklar, tozlu kulis. Perde yarıda inmiş.'],
  ['murat','Haldun Taş, Hamlet\'teki zehirli kadeh sahnesinde gerçekten zehirlenmiş. Aksesuar sorumlusu sahnedeydi. Rakibi Ertan, yönetmen Ziya ve suflör Pervin Hanım kulisteydi.'],
  ['pervin','Otuz yıldır her repliği ben fısıldarım. Haldun\'un da. Aksesuar odasına hiç girmem, orası benim yerim değil.']],
 obs:{x:'Pervin Hanım\'ın suflör kutusu. {eldiven|Çantasından bir çift lateks eldiven görünüyor.} {ertan|Ertan, Haldun\'un rolünü yıllardır istiyordu.}\n\n{replik|Kayıtta, Haldun kadehi kaldırırken Pervin\'in fısıltısı duyuluyor: repliği bir satır önce, sanki acele ediyormuş gibi veriyor.} {ziya|Yönetmen Ziya, Haldun\'la para yüzünden kavgalıymış.}',
  it:{eldiven:[1,'Aksesuar odasına girmeyen birinin çantasında aksesuar sorumlusunun eldiveni.'],replik:[1,'Otuz yıllık suflör hiç acele etmez. O gece kadehin içilmesini bekleyemedi.'],ertan:[0,'Rol için öldürmek bir tiyatro kurgusu; Ertan o gece sahne arkasında kameradaydı.'],ziya:[0,'Para kavgası var, ama Ziya oyunun prömiyerini kendi eliyle mahvetmez.']}},
 sus:['Ertan','Yönetmen Ziya','Suflör Pervin'],ans:['pervin'],
 ok:[['me','Pervin Hanım, o gece replikten bir satır önce davrandınız.'],['pervin','Otuz yıl önce o rol benimdi. Ofelya. Haldun yönetmene beni kötüledi. Otuz yıl her gece onun repliklerini fısıldadım.'],['n','Perde kapanıyor. Pervin\'in sesi boş salonda yankılanıyor.']],
 no:[['murat','Suflörün sesi kayıtta. Dinle, zamanlamaya bak.'],['n','Pervin\'in çantasındaki eldivende zehrin kalıntısı.']]});

dava('balikci',{per:6,at:'sariyer',t:'Dönmeyen Tekne',tease:'Sarıyer\'de bir balıkçı üç gündür denizden dönmedi. Teknesi boş bulundu.',bg:'ferry',who:'necmi',fx:'rain',
 intro:[{sfx:'gull'},['n','Sarıyer\'de bir balıkçı barınağı. Teknelerin arasında soğuk bir rüzgâr.'],
  ['murat','İsmail Reis üç gündür yok. Teknesi Rumelifeneri açıklarında boş. Kardeşi Rıdvan, kooperatif başkanı Necmi Reis ve eşi Hatice.'],
  ['necmi','O gece ben denize çıkmadım. Fırtına vardı. İsmail inatçıydı, deli. Allah rahmet eylesin.']],
 obs:{x:'Necmi\'nin teknesi. {ag|Ağın bir köşesi yeni yamanmış; yamanın içinde kırmızı, İsmail\'in teknesinde kullandığı türden bir ip.} {ridvan|Rıdvan ağabeyinin teknesini miras alacak.}\n\n{yakit|Necmi o gece çıkmadığını söylüyor, ama deposu yarıya inmiş; barınak defterine göre sabah dolu teslim almış.} {hatice|Hatice Hanım kocasının son zamanlarda borç aldığını söylüyor.}',
  it:{ag:[1,'İsmail\'in ipi Necmi\'nin ağında. İki tekne o gece yan yana gelmiş.'],yakit:[1,'Çıkmayan teknenin yarım deposu.'],ridvan:[0,'Miras bir sebep, ama Rıdvan o gece hastanede kızının başındaymış.'],hatice:[0,'Borç bir derttir; kimin aldığını söyler, kimin öldürdüğünü değil.']}},
 sus:['Rıdvan','Necmi Reis','Hatice Hanım'],ans:['necmi'],
 ok:[['me','Necmi Reis, deponuz yarım. Ağınızda İsmail\'in ipi.'],['necmi','Kooperatifin parasını aldığımı biliyordu. Denizde konuşalım dedim. Fırtına… bir dalga… ben itmedim, tutmadım.'],['n','Tutmamak da bir seçimdir. Rüzgâr dinmiyor.']],
 no:[['murat','Deposuna bak. Deniz yakıt yer.'],['n','Barınak defteri Necmi\'nin yalanını açıyor.']]});

dava('elyazma',{per:6,at:'besiktas',t:'Çalınan El Yazması',tease:'Emekli bir profesörün kırk yıllık el yazması çalındı. Üniversitede herkes şüpheli.',bg:'office',who:'haluk',
 intro:[['n','Beşiktaş\'ta üniversite. Senin de ders verdiğin koridorlar. Prof. Nurettin Kalkan\'ın odası dağınık.'],
  ['murat','Bu sefer senin evindeyiz. Asistan Pınar, rakip Prof. Haluk Er ve doktora öğrencisi Kerim.'],
  ['haluk','Nurettin\'in kitabı mı? Ben o hafta binada bile değildim. Kendi çalışmam yeterince önemli zaten.']],
 obs:{x:'Haluk\'un bu ay yayımlanan makalesi. {dipnot|Dipnotlarda Nurettin\'in el yazmasındaki inatçı bir yazım hatası aynen tekrar ediyor: "Wittgenştayn".} {pinar|Asistan Pınar\'ın sözleşmesi uzatılmamış.}\n\n{kart|Kartlı giriş kayıtları Haluk\'u perşembe 21:08\'de bu binada gösteriyor.} {kerim|Kerim\'in tezi aynı konuda.}',
  it:{dipnot:[1,'Hatalar parmak izi gibidir. Bu hata başka kimsenin metninde yok.'],kart:[1,'"Binada değildim" dediği gece, binada.'],pinar:[0,'Kızgın bir asistan; ama el yazmasını kendi bilgisayarında bile tutmamış.'],kerim:[0,'Aynı konu, ama Kerim\'in tezi bir yıl önce teslim edilmiş.']}},
 sus:['Asistan Pınar','Prof. Haluk','Kerim'],ans:['haluk'],
 ok:[['me','Haluk Bey, "Wittgenştayn". Nurettin Hoca kırk yıldır öyle yazar.'],['haluk','Ben de kırk yıldır onun gölgesinde yazıyorum.'],['n','El yazması Haluk\'un dolabında, bir kitap ceketinin içinde. Nurettin Hoca onu sana uzatıyor: "Önsözü sen yaz."']],
 no:[['murat','Hatalar kimseye ait değildir derler. Yanlış. Hata bir imzadır.'],['n','Kart kayıtları Haluk\'u o gece binada gösteriyor.']]});
})();
