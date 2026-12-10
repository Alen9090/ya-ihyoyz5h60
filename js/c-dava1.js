/* Davalar 1: otuzların başı ve ortası (dönem 1-3) */
(function(){
const {cast,dava}=YA;
const C=(id,n,skin,hair,hc,eye,cloth,acc,p,r)=>cast(id,n,{skin,hair,hc,eye,cloth,acc:acc||{}},p,r);
C('ece','Ece',1,'uzun','#3b2418',2,'#e7c9d3',{lashes:1,earrings:'#e9efe8'},1.3,1.08);
C('tuncay','Tuncay',2,'erkek','#1b1412',0,'#3b3b46',{stubble:1},.85,1.12);
C('sureyya','Madam Süreyya',2,'kivircik','#1b1412',3,'#6b2d6b',{earrings:'#c9a063',lips:'#8a1d3c',lashes:1,old:1},1.0,.9);
C('kerem','Kerem Ateş',1,'erkek','#5a3a22',1,'#2b3a5a',{glasses:'#555'},.78,1.05);
C('celal','Celal Bey',3,'kel','#bbb',0,'#5a4a3a',{mustache:'#ddd',old:1},.55,.86);
C('nazli','Nazlı',1,'at','#7a3a22',2,'#1b1b1b',{lips:'#c0392b',lashes:1},1.2,1.1);
C('seda','Seda Arıkan',0,'dalga','#d9b47a',4,'#e9efe8',{earrings:'#e9efe8',lashes:1},1.18,1.0);
C('rustu','Av. Rüştü Kalkan',1,'erkek','#ccc',0,'#1b1b2b',{old:1,glasses:'#c9a063'},.62,.95);
C('semra','Semra Hanım',1,'topuz','#4a2a1a',1,'#e9efe8',{glasses:'#1b1412'},1.05,1.0);
C('nedim','Kuyumcu Nedim',2,'erkek','#2a2a2a',0,'#3a2a24',{mustache:1,thick:1},.6,1.0);
C('defne','Defne',1,'kisa','#1b1412',0,'#7cc4b4',{earrings:'#c9a063'},1.25,1.05);
C('nesrin','Nesrin Hanım',1,'topuz','#9a6a3a',2,'#2c4f7c',{old:1,earrings:'#e9efe8',lips:'#9a3a3a'},1.05,.95);
C('levent','Dr. Levent',1,'erkek','#3b2418',3,'#e9efe8',{stubble:1},.82,1.12);
C('sinan','Sinan Er',2,'dalga','#3b2418',0,'#6b4d43',{beard:1,glasses:'#1b1412'},.72,1.0);
C('melike','Melike',2,'at','#1b1412',0,'#ffb39f',{blush:1},1.35,1.1);

/* ---------- DÖNEM 1 ---------- */
dava('gelinlik',{per:1,at:'nisantasi',t:'Kesilen Gelinlik',tease:'Düğüne iki gün kala bir gelinlik makasla doğranmış. Atölyede üç kadın var.',bg:'room',who:'ece',
 intro:[['murat','Bu benim işim değil aslında. Ama gelinin babası emniyet müdürünün okul arkadaşı. Bir bak, beş dakika.'],
  ['n','Nişantaşı\'nda bir terzi atölyesi. Askıda, belinden eteğine kadar düz bir makas çizgisiyle ikiye ayrılmış bir gelinlik.'],
  ['n','Terzi Nurten, kayınvalide adayı Saadet Hanım ve gelinin kız kardeşi Ece.'],
  ['ece','Ben buraya hiç gelmedim ki. Ablam provaya hep annemle geldi. Gelinliği görmedim bile.']],
 obs:{x:'Ece pencerenin önünde, kollarını kavuşturmuş. {tirnak|Sağ elinin işaret parmağının tırnağı kırık; kırığa ince, fildişi renkli bir iplik takılmış.} {saadet|Saadet Hanım, gelinliğe baştan beri "fazla açık" dediğini kimseden saklamıyor.}\n\nEce ablasından söz ederken sesi yumuşuyor: "Zaten o {renk|fildişi, inci düğmeli şey} ona hiç yakışmazdı." {borc|Terzi Nurten\'in dükkânı iki aydır kira borçlu; kapıya ihtarname asılmış.}',
  it:{tirnak:[1,'Kırık tırnaktaki fildişi iplik, gelinliğin kumaşından. Makas tutan el, kumaşa da tutunmuş.'],renk:[1,'Hiç görmediği bir gelinliğin rengini ve düğmesini biliyor.'],saadet:[0,'Beğenmemek ile doğramak arasında büyük bir mesafe var.'],borc:[0,'Borçlu bir terzi, müşterisinin gelinliğini kesmez; satar.']}},
 sus:['Terzi Nurten','Saadet Hanım','Ece'],ans:['ece'],
 ok:[['me','Ece. Gelinliği hiç görmediğini söylüyorsun ama düğmelerini sayabiliyorsun.'],['ece','…'],['ece','Damat önce benim sevgilimdi. Üç yıl. Sonra bir bayram, ablamı gördü.'],['n','Kimse bir şey söylemiyor. Makas masanın üstünde, sessiz.']],
 no:[['murat','Hmm. Kız kardeşin tırnağına bak bir de.'],['n','Ece\'nin kırık tırnağında fildişi bir iplik. Murat poşete koyuyor; yarım saat sonra Ece ağlayarak her şeyi anlatıyor.']],
 c:()=>[{t:'Gelinin babasına "bir kaza" de.',d:{bag:1},go:'_world',r:[['n','Gelinlik yeniden dikiliyor. Ece düğüne gelmiyor. Sana bir çiçek gönderiyor, kartsız.']]},{t:'Gerçeği aileye anlat.',d:{sezgi:1,huzur:-1},go:'_world',r:[['n','Düğün bir ay ertelenip sessizce yapılıyor. Doğru olanı yaptın; kimse sana teşekkür etmiyor.']]}]});

dava('fal',{per:1,at:'kadikoy',t:'Kahve Falı',tease:'Bir falcı müşterisinin pırlantasını "görmüş". Sonra pırlanta kaybolmuş.',bg:'cafe',who:'sureyya',fx:'dust',
 intro:[['n','Kadıköy\'de bir arka sokak, kadife perdeli bir oda. Madam Süreyya fincanı ters çeviriyor.'],
  ['sureyya','Sen de mi inanmıyorsun kızım? Gel otur. Fincanında bir yol var, bir de seni bekleyen bir erkek.'],
  ['murat','Müşterisi Pınar Hanım yüzüğünü fal sırasında tabağın kenarına bırakmış. Kalkarken yokmuş. Yardımcısı Tuncay mutfakta, müşterinin kocası Haldun Bey kapıda.'],
  ['sureyya','Ben bilirim, ruhlar alır bazen.']],
 obs:{x:'Süreyya konuşurken bir anlığına durup başını hafifçe eğiyor, sonra bilmesi imkânsız bir şey söylüyor: Pınar Hanım\'ın annesinin adını. {kulak|Mutfak kapısında Tuncay\'ın sol kulağında ten rengi, küçük bir kulaklık var.}\n\n{yuzuk|Süreyya\'nın on parmağının sekizinde yüzük var.} {haldun|Haldun Bey yüzüğün sigortalı olduğunu iki kez hatırlatıyor.} Mutfak tezgâhında bir tornavida; {lavabo|lavabonun süzgecindeki vidalar yeni çizilmiş, parlak}.',
  it:{kulak:[1,'Fal bir gösteri; Tuncay mutfaktan dinleyip falcıya fısıldıyor. Yüzük de onun gözünün önündeydi.'],lavabo:[1,'Süzgeç bugün sökülmüş. Küçük şeyleri saklamanın en eski yolu: gidere.'],yuzuk:[0,'Yüzük seven biri, yüzük çalmak zorunda değil.'],haldun:[0,'Sigortayı hatırlatmak paraya düşkünlüktür; hırsızlık değil.']}},
 sus:['Madam Süreyya','Tuncay','Haldun Bey'],ans:['tuncay'],
 ok:[['me','Ruhların kulaklığı olmaz, Süreyya Hanım. Tuncay, süzgeci açar mısın?'],{sfx:'glass'},['n','Pırlanta, ıslak ve parlak, gider borusunun dirseğinden çıkıyor.'],['sureyya','Yirmi yıllık dükkânımı bir gecede yıktın kızım. Ama… gerçekten görüyorsun sen.']],
 no:[['n','Murat mutfağa geçerken Tuncay\'ın kulaklığı yere düşüyor. Lavabonun altından yüzük çıkıyor.'],['murat','Bazen insanlar sadece göründükleri kadar.']]});

dava('vapur',{per:1,at:'eminonu',t:'Vapurda Bir Bardak Çay',tease:'Karaköy-Kadıköy vapurunda bir muhasebeci çayını içip yere yığıldı.',bg:'ferry',who:'kerem',fx:'dust',
 intro:[{sfx:'horn'},['n','Vapur iskeleye bağlanmış, yolcular indirilmiş. Arka salonda bir masa, iki çay bardağı.'],
  ['murat','Orhan Demir, kırk dört yaşında, muhasebeci. Siyanür, adli tıp sabaha kesin söyler ama koku belli. Ortağı Kerem karşısında oturuyormuş.'],
  ['murat','Eşi Filiz onu iskelede uğurlamış. Çaycı Muharrem iki bardağı da kendi getirdiğini söylüyor.'],
  ['kerem','Çayımı içiyordum, Orhan birden… Ben şekerli içerim, o şekersiz. Hep öyleydi.']],
 obs:{x:'Masada iki ince belli bardak. {kulp|Orhan\'ın önündeki bardağın kaşığı sol tarafa bırakılmış; Orhan sağ elini kullanıyordu, Kerem solak.} {ruj|Bardaklardan birinin kenarında silik bir ruj izi var.}\n\nKerem\'in tabağında {seker|ambalajı açılmamış iki küp şeker duruyor}. {cayci|Çaycı Muharrem\'in elleri titriyor.}',
  it:{kulp:[1,'Bardaklar yer değiştirmiş: zehirli olan Kerem\'in önündeydi, sonra Orhan\'a geçti.'],seker:[1,'"Şekerli içerim" diyen adam şekerine dokunmamış. Kendi bardağından hiç içmemiş.'],ruj:[0,'Filiz iskelede kocasını öptü, bardağını değil; ruj başka bir yolcudan.'],cayci:[0,'Yetmiş yaşında, kırk yıldır tepsi taşıyan eller titrer.']}},
 sus:['Kerem','Filiz','Çaycı Muharrem'],ans:['kerem'],
 ok:[['me','Kerem Bey, şekerinizi açmamışsınız. Bardağınızı da Orhan\'a kendi elinizle uzattınız, değil mi?'],['kerem','Şirketi o batırdı. Ben düzeltecektim. O ise beni ihbar edecekti.'],{fx:'shake'},['n','Vapur düdüğünü çalıyor. Kimse kımıldamıyor.']],
 no:[['murat','Hayır. Kaşığın yerine bak; bardaklar yer değiştirmiş.'],['n','Kerem\'in ceketinin iç cebinden küçük, kahverengi bir şişe çıkıyor.']]});

dava('satranc',{per:1,at:'besiktas',t:'Parktaki Satranççı',tease:'Seksen yaşındaki satranç ustasının yastık altındaki birikimi kaybolmuş.',bg:'garden',who:'celal',
 intro:[['n','Beşiktaş\'ta bir park. Taş masalarda satranç, simit, kâğıt bardakta çay.'],
  ['murat','Hikmet Usta, seksen bir yaşında. Yastığının altında altmış bin lira varmış. Yok. Kapı zorlanmamış.'],
  ['murat','Torunu Barış\'ın kumar borcu var. Komşu Ferda\'da yedek anahtar var. Bir de parktaki rakibi Celal Bey.'],
  ['celal','Ben Hikmet\'in evine kırk yıldır adım atmadım hanımefendi. Biz burada oynarız, burada kavga ederiz.']],
 obs:{x:'Celal Bey taşları diziyor, bir piyon eksik. {piyon|Cebinden yere fildişi, saplı, eski bir piyon düşüyor; taş masadaki plastik takımdan değil.} {koku|Ceketinden keskin bir naftalin kokusu geliyor; Hikmet\'in evi de öyle kokuyormuş.}\n\n{baris|Barış bankta, telefonunda bir bahis sitesi açık.} {ferda|Ferda Hanım her sabah Hikmet\'in ekmeğini götürdüğünü anlatıyor; anahtar çantasında.}',
  it:{piyon:[1,'Hikmet\'in evindeki fildişi takımın kayıp piyonu. Celal o eve girmiş.'],koku:[1,'Naftalin kokusu bir kez girdi mi çıkmaz; Celal o dolabın önündeydi.'],baris:[0,'Borçlu bir torun çalabilir; ama dedesinin piyonunu cebinde taşımaz.'],ferda:[0,'Anahtarı olmak fırsattır, kanıt değil.']}},
 sus:['Barış','Ferda Hanım','Celal Bey'],ans:['celal'],
 ok:[['me','Celal Bey, kırk yıldır girmediğiniz evin piyonu cebinizde ne arıyor?'],['celal','Bir kez yenmek istedim onu. Bir kez. Parayı değil, takımını aldım önce… sonra para da gözüme çarptı.'],['n','Hikmet Usta parayı geri alıyor, piyonu Celal\'e veriyor. "Yarın gel," diyor. "Oyunu bitirelim."']],
 no:[['n','Celal\'in cebinden düşen fildişi piyonu Murat yerden alıyor ve sessizce Hikmet Usta\'ya uzatıyor.'],['murat','Bazen kanıt yere düşer. Eğilmek gerekir.']]});

dava('otel',{per:1,at:'taksim',t:'Oda 304',tease:'Bir iş insanının dizüstü bilgisayarı otel odasından buharlaşmış.',bg:'office',who:'nazli',
 intro:[['n','Taksim\'de bir otel. 304 numaralı oda, kapı kartla açılıyor, kayıtta gece hiç giriş yok.'],
  ['murat','Bilgisayarda bir şirket birleşmesinin bütün rakamları var. Kat görevlisi Gül, resepsiyondaki Erkan ve adamın asistanı Nazlı.'],
  ['nazli','Ben bütün gece odamdaydım, 306\'da. Yorgundum. Sabah haberi alınca dünyam yıkıldı.']],
 obs:{x:'Nazlı\'nın telefonu masada, ekranı açık. {adim|Sağlık uygulaması gece 02:14\'te 340 adım gösteriyor; "bütün gece odamdaydım" diyen birinden fazla.} {gul|Kat görevlisi Gül koridorda ağlıyor.}\n\n{kart|Nazlı\'nın cüzdanında iki oda kartı var; biri 304\'ün renginde.} {erkan|Erkan\'ın kamera kayıtlarını izlediği ekran gece bir saat kapalı kalmış; "elektrik gitti" diyor.}',
  it:{adim:[1,'Gece yarısı bir koridor boyu yürüyüş: 306\'dan 304\'e ve geri.'],kart:[1,'Asistan olarak patronunun yedek kartı onda. Kayıt yok, çünkü kart "sahibinin".'],gul:[0,'Ağlamak suçluluk değil; Gül işini kaybetmekten korkuyor.'],erkan:[0,'Kapalı ekran şüphelidir; ama elektrik o saatte bütün katta gitmiş.']}},
 sus:['Gül','Erkan','Nazlı'],ans:['nazli'],
 ok:[['me','Üç yüz kırk adım, Nazlı Hanım. Uykuda yürümüyorsanız.'],['nazli','Rakip firma bana patronumun maaşının iki katını teklif etti. Ben sadece… kendime bir gelecek aldım.'],['n','Bilgisayar, otelin çamaşırhanesindeki bir torbadan çıkıyor.']],
 no:[['murat','Adım sayar. Telefon yalan söylemez; insanlar söyler.'],['n','Nazlı\'nın cüzdanındaki ikinci kart her şeyi açıklıyor.']]});

/* ---------- DÖNEM 2 ---------- */
dava('tekne',{per:2,at:'bebek',t:'Bebek\'te Bir Tekne',tease:'Bir tekne sahibi gece denize düşmüş. Eşi "uyuyordum" diyor.',bg:'ferry',who:'seda',fx:'rain',
 intro:[{sfx:'gull'},['n','Bebek koyunda beyaz bir tekne. Güvertede su birikintileri, sabahın yağmuru.'],
  ['murat','Tarık Arıkan, elli bir yaşında. Gece denize düşmüş, sabah kıyıya vurmuş. Kaptan Ayhan izinliymiş. Teknede eşi Seda ve ortağı Burak varmış.'],
  ['seda','Uyuyordum. Uyandığımda yoktu. Hep gece güverteye çıkıp sigara içerdi. Ben yelkenden bile anlamam.']],
 obs:{x:'Seda kamaranın kapısında, ince bir hırkayla. {sac|"Hiç dışarı çıkmadım" diyor ama saçlarının uçları tuzlu, dalga dalga kurumuş.} {burak|Ortağı Burak\'ın şirketle ilgili bir davası var.}\n\nKıçta, korkuluğa {dugum|sağlam bir kazık bağı atılmış; acemi işi değil, yelkenci işi}. Kamaradaki rafta {rozet|Seda\'nın adının yazdığı, 2009 tarihli bir yelken kulübü madalyası duruyor}. {sise|Masada yarım bir viski şişesi}.',
  it:{sac:[1,'Gece rüzgârında, denizin üstünde durmuş saç böyle kurur. Seda güverteye çıkmış.'],rozet:[1,'"Yelkenden anlamam" diyen kadının yarış madalyası var. Kazık bağını o atmış.'],dugum:[0,'Düğüm önemli, ama kimin attığını söyleyen madalya.'],burak:[0,'Davası olan ortak öfkelidir; ama o gece teknede uyuyakaldığını kamera gösteriyor.'],sise:[0,'Tarık içmiş; bu düşmeyi kolaylaştırır, kimin ittiğini söylemez.']}},
 sus:['Kaptan Ayhan','Seda','Burak'],ans:['seda'],
 ok:[['me','Yelkenden anlamayan biri kazık bağı atamaz Seda Hanım. Ve saçınız rüzgârda kurumuş.'],['seda','On yedi yıl. On yedi yıl her gece o güverteden bana bağırdı. O gece ben bağırdım.'],{fx:'flash'},{sfx:'thunder'},['n','Yağmur yeniden başlıyor.']],
 no:[['murat','Kulüp madalyasına bak. Ve saçına.'],['n','Murat madalyayı Seda\'nın önüne koyuyor. Seda uzun süre ona bakıyor, sonra başını sallıyor.']]});

dava('vasiyet',{per:2,at:'nisantasi',t:'Medyum ve Vasiyet',tease:'Zengin bir dul servetini medyumuna bırakmış. Herkes medyumdan şüpheleniyor.',bg:'room',who:'rustu',fx:'sepia',
 intro:[['n','Nişantaşı\'nda tavanı yüksek bir daire. Merhume Necla Hanım\'ın vasiyeti masada.'],
  ['murat','Bütün servet "ruhsal rehberi" Kenan\'a. Yeğeni Pelin itiraz etmiş. Vasiyeti avukat Rüştü Bey saklıyormuş.'],
  ['rustu','Necla Hanım kendi elleriyle imzaladı. 2019\'du. Kenan denen adam onu büyüledi, ben uyardım ama dinlemedi.']],
 obs:{x:'Vasiyet kalın, krem rengi bir kâğıtta. {filigran|Işığa tutunca filigranda kâğıt fabrikasının yılı okunuyor: 2021.} {kenan|Kenan kapıda tespih çekiyor, gözleri kapalı.}\n\nRüştü Bey konuşurken {mor|mor mürekkepli dolma kalemini çevirip duruyor; imzadaki mürekkep de aynı mor}. {pelin|Pelin\'in kredi kartı borcu altı haneli.}',
  it:{filigran:[1,'2019\'da imzalanan bir vasiyet, 2021\'de üretilmiş bir kâğıda yazılamaz.'],mor:[1,'Necla Hanım\'ın kalemleri siyah. Bu mor mürekkep avukatın masasından.'],kenan:[0,'Kenan bir şarlatan olabilir; ama bu kâğıdı o basmadı.'],pelin:[0,'Borçlu yeğen mirası ister; sahte vasiyet onu dışarıda bırakıyor.']}},
 sus:['Medyum Kenan','Yeğen Pelin','Avukat Rüştü'],ans:['rustu'],
 ok:[['me','Rüştü Bey, Necla Hanım iki yıl sonra üretilecek bir kâğıda imza atmış. Ve sizin kaleminizle.'],['rustu','Kenan\'la anlaşmıştık. Yarı yarıya. Herkes ona bakacaktı, kimse bana değil.'],['n','Kenan tespihi bırakıyor. "Ruhlar bunu bana söylemedi," diyor. Kimse gülmüyor.']],
 no:[['murat','Kâğıdı ışığa tut.'],['n','Filigran 2021 diyor. Rüştü Bey\'in morardığını herkes görüyor.']]});

dava('sinav',{per:2,at:'fatih',t:'Sızan Sorular',tease:'Bir lisede bütün dönem sınavının soruları sınavdan bir gün önce sosyal medyada.',bg:'office',who:'semra',
 intro:[['n','Fatih\'te eski bir lise. Koridorlarda tebeşir ve çamaşır suyu kokusu.'],
  ['murat','Bu benim değil, müdürün ricası. Yeğenim o okulda. Fotokopi odasının anahtarı üç kişide: müdür yardımcısı Semra Hanım, hademe Yaşar Efendi, bir de… nedense öğrenci temsilcisi Doruk\'ta.'],
  ['semra','Cuma beşte çıktım. Fotokopi odasına haftalardır girmedim; benim işim disiplin.']],
 obs:{x:'Fotokopi makinesinin kayıt ekranı: "Cuma 18:42, kullanıcı kodu 1974, 46 sayfa." {kod|Semra Hanım\'ın masasındaki çerçevede "1974 mezunları" yazıyor; doğum yılı da öyle.}\n\n{toner|Semra Hanım\'ın beyaz bluzunun sağ manşetinde siyah bir toner lekesi var.} {doruk|Doruk\'un notları bu dönem birden yükselmiş.} {yasar|Yaşar Efendi bütün kapıların anahtarını belinde taşıyor.}',
  it:{kod:[1,'Kullanıcı kodu bir doğum yılı. Çoğu insan şifresini kendinden seçer.'],toner:[1,'Kâğıt sıkışınca toner manşete bulaşır. Haftalardır girmediği odanın izi kolunda.'],doruk:[0,'Yükselen notlar çalışmaktan da olabilir.'],yasar:[0,'Her kapının anahtarı her şeyin suçlusu yapmaz.']}},
 sus:['Semra Hanım','Yaşar Efendi','Doruk'],ans:['semra'],
 ok:[['me','Cuma 18:42, kod 1974, Semra Hanım. Ve manşetiniz.'],['semra','Oğlum bu sınavdan kalırsa üniversiteye giremeyecekti. Herkese verdim ki kimse onu fark etmesin.'],['n','Kötülüğün en çok "kimse fark etmesin" diye büyüdüğünü bir kez daha görüyorsun.']],
 no:[['murat','Kodu kimin seçtiğine bak. İnsanlar kendinden kaçamaz.'],['n','Semra Hanım\'ın masasındaki çerçeve her şeyi söylüyor.']]});

dava('kuyumcu',{per:2,at:'eminonu',t:'Kapalıçarşı\'da Soygun',tease:'Bir kuyumcu dükkânı soyulmuş. Sigorta şirketi şüpheli.',bg:'city',who:'nedim',fx:'red',
 intro:[{sfx:'siren'},['n','Kapalıçarşı\'nın dar bir sokağı. Kırık bir vitrin, boşalmış tepsiler.'],
  ['murat','Gece iki gibi. Alarm çalmamış. Kuyumcu Nedim, çırağı Emir ve kasayı kuran usta Şükrü.'],
  ['nedim','Otuz yılın emeği gitti abla. Babamın dükkânı bu. Kim yapar böyle bir şey?']],
 obs:{x:'Vitrin camı kırık. {cam|Cam parçalarının çoğu dükkânın dışına, koridora saçılmış.} {emir|Çırak Emir\'in elinde yepyeni bir telefon.}\n\n{saat|Nedim, babasından kalan cep saatinin "neyse ki" dün akşam eve götürüldüğünü söylüyor; dükkânda tek önemli şey oymuş.} {sukru|Kasa ustası Şükrü\'nün eski bir hırsızlık sabıkası var.}',
  it:{cam:[1,'Dışarıdan kırılan cam içeri düşer. Bu cam içeriden kırılmış.'],saat:[1,'Tek gerçek değerini bir gece önce eve götürmüş. Soygunu biliyordu.'],emir:[0,'Yeni telefon bir maaş, bir taksit. Suç değil.'],sukru:[0,'Sabıka geçmişi anlatır, bu geceyi değil.']}},
 sus:['Nedim','Emir','Usta Şükrü'],ans:['nedim'],
 ok:[['me','Nedim Bey, camınız içeriden kırılmış. Ve babanızın saati soygundan bir gece önce eve gitmiş.'],['nedim','Dükkân batıyordu. Sigortadan başka kapı kalmamıştı. Babamın saatini satamazdım.'],['n','Emir ustasına bakıyor; utancın da bir mirası var.']],
 no:[['murat','Cam parçalarına bak. Hangi yöne düşmüşler?'],['n','Sigorta müfettişi Nedim\'in evinde altınları bir yorganın içinde buluyor.']]});

dava('ressam',{per:2,at:'balat',t:'Kayıp Ressam',tease:'Genç bir ressam üç gündür kayıp. Sevgilisi deliler gibi arıyor.',bg:'garden',who:'defne',
 intro:[['n','Balat\'ta renkli evler. Lale Uçar\'ın atölyesi, yarım bir tuval, kurumuş fırçalar.'],
  ['murat','Lale üç gündür yok. Sevgilisi Umut her gün karakolda. Galericisi Feride ve kız kardeşi Defne de "haberimiz yok" diyor.'],
  ['defne','Ablam böyledir, kaybolur, döner. Umut abi çok merak ediyor ama.']],
 obs:{x:'Defne\'nin mutfağı. {fincan|Tezgâhta iki kahve fincanı; birinin kenarında koyu kırmızı ruj. Defne\'nin dudaklarında hiç ruj yok.} {feride|Galerici Feride, Lale\'nin sergisini iptal etmek zorunda kalacağını söylüyor.}\n\n{boya|Defne\'nin tırnak diplerinde kobalt mavisi yağlı boya; kendisi muhasebeci.} {umut|Umut kapıda bekliyor. Sağ elinin boğumları kızarmış.}',
  it:{fincan:[1,'Bu sabah burada kahve içen başka bir kadın var.'],boya:[1,'Kobalt mavisi, Lale\'nin imza rengi. Defne kardeşine dokunmuş; yakın zamanda.'],feride:[0,'Sergi derdi gerçek, ama Lale\'yi saklamıyor.'],umut:[0,'Kızarmış boğumlar başka bir şeyin işareti; ama Lale\'nin nerede olduğunu söylemiyor.']}},
 q:'Lale\'nin nerede olduğunu kim biliyor?',sus:['Umut','Feride','Defne'],ans:['defne'],
 ok:[['me','Defne, ablan burada. Fincanı, ruju, bir de tırnaklarındaki mavi.'],['defne','Lütfen. Lütfen Umut\'a söylemeyin. Onu bu sefer öldürecekti.'],['n','Yatak odasının kapısı açılıyor. Lale\'nin yüzünde sararmış bir morluk.']],
 no:[['murat','Kardeşin mutfağına bir daha bak.'],['n','Murat\'ın sesi alçalıyor: "Umut\'un ellerini gördün mü?" Defne ağlamaya başlıyor ve Lale\'yi çağırıyor.']],
 c:()=>[{t:'Lale\'yi bir sığınma evine götür, Umut\'a hiçbir şey söyleme.',d:{bag:1,huzur:1},go:'_world',r:[['n','Altı ay sonra bir sergi davetiyesi geliyor: "Mavi, yeniden." İmza Lale.']]},{t:'Umut\'u Murat\'a teslim et, şikâyet için Lale\'yi ikna et.',d:{kariyer:1,sezgi:1},go:'_world',r:[['n','Lale şikâyetçi oluyor. Umut uzaklaştırma kararı alıyor. Kâğıt bir kalkan değil, ama bir başlangıç.']]}]});

/* ---------- DÖNEM 3 ---------- */
dava('dugun',{per:3,at:'ortakoy',t:'Düğün Fotoğrafları',tease:'Bir düğün fotoğrafçısının hafıza kartı çalınmış. Neden?',bg:'cafe',who:'nesrin',
 intro:[['n','Ortaköy\'de bir düğün salonu, ertesi sabah. Sandalyelerde kurumuş güller.'],
  ['murat','Fotoğrafçı kartın çantasından çalındığını söylüyor. Damat Ozan, sağdıç Tolga ve gelinin annesi Nesrin Hanım çantanın yanındaymış.'],
  ['nesrin','Kim bir hafıza kartını çalar canım? Fotoğrafçı kendisi kaybetmiştir.']],
 obs:{x:'Fotoğrafçı gece çektiği son kareleri anlatıyor: bahçede, sigara içenler, damadın babası Rıfat Bey. {yuzuk|Rıfat Bey\'in adı geçince Nesrin Hanım alyansını parmağında iki kez çeviriyor ve bardağına bakıyor.} {tolga|Sağdıç Tolga hâlâ biraz sarhoş.}\n\n{canta|Nesrin Hanım\'ın el çantasının iç gözünde küçük, kare, sert bir çıkıntı var.} {ozan|Damat Ozan, fotoğrafçıya ödemeyi henüz yapmadığını hatırlatıyor.}',
  it:{yuzuk:[1,'Bir ismin dokunduğu yer. Alyans, sorunun nerede olduğunu gösteriyor.'],canta:[1,'Kart büyüklüğünde bir çıkıntı. Atmaya kıyamamış.'],tolga:[0,'Sarhoşluk dikkatsizlik getirir, plan değil.'],ozan:[0,'Ödeme pazarlığı bir hırsızlık sebebi değil.']}},
 sus:['Damat Ozan','Sağdıç Tolga','Nesrin Hanım'],ans:['nesrin'],
 ok:[['me','Nesrin Hanım, Rıfat Bey\'le bahçede çekilmiş fotoğraflar mı?'],['nesrin','Yirmi iki yıl önceydi. Bir yaz. Dün gece… bir kez daha. Kızımın düğününde. Ne kadar ayıp.'],['n','Kart çantadan çıkıyor. Fotoğrafçı onu sana uzatıyor: "Siz karar verin."']],
 no:[['n','Murat, Nesrin Hanım\'ın çantasını nazikçe istiyor. Kart oradan çıkıyor.'],['murat','Bazen hırsızlık bir şeyi saklamak içindir.']],
 c:()=>[{t:'Kartı Nesrin\'e geri ver, sil.',d:{bag:1},go:'_world',r:[['n','Gelin yıllarca o geceden bir fotoğraf eksik olduğunu bilmeyecek.']]},{t:'Fotoğrafçıya ver, karar onun.',d:{sezgi:1},go:'_world',r:[['n','Fotoğrafçı o kareleri siliyor. "Benim işim mutluluğu çekmek," diyor.']]}]});

dava('morfin',{per:3,at:'kandilli',t:'Gece Nöbeti',tease:'Bir hastanenin narkotik dolabından morfin eksiliyor.',bg:'hospital',who:'levent',
 intro:[{sfx:'heart'},['n','Gece üç. Floresanlar vızıldıyor. Narkotik dolabının sayımı tutmuyor.'],
  ['murat','Başhekim beni aradı, ben de seni. Hemşire Burcu\'nun kartı kayıtlarda en sık görünüyor. Bir de nöbetçi Dr. Levent ve sürekli refakatçi kalan Recep Bey.'],
  ['levent','Burcu çok yoruldu bu ay. Kimseyi suçlamak istemem ama… dolabı en çok o açıyor.']],
 obs:{x:'Dr. Levent konuşurken sakin, gülümsüyor. {goz|Işık loş olmasına rağmen göz bebekleri iğne ucu kadar küçük.} {burcu|Burcu\'nun kartı dolap kayıtlarında on yedi kez geçiyor.}\n\n{kol|Servis sıcak ama Levent uzun kollu bir gömlek giymiş ve sol manşetini sürekli aşağı çekiyor.} {recep|Recep Bey\'in eski bir uyuşturucu sabıkası var.}',
  it:{goz:[1,'Loş ışıkta küçülmüş göz bebeği: opioid etkisi.'],kol:[1,'Sıcakta uzun kol, sürekli düzeltilen manşet: iğne izlerini saklıyor.'],burcu:[0,'Kartı çok geçiyor çünkü en çok o çalışıyor. Levent bunu biliyor.'],recep:[0,'Geçmiş bir sabıka bugünün kanıtı değil; Recep dolaba yaklaşamaz.']}},
 sus:['Hemşire Burcu','Dr. Levent','Recep Bey'],ans:['levent'],
 ok:[['me','Dr. Levent, sol kolunuzu bana gösterir misiniz?'],['levent','…İki yıl önce bir kaza. Sırtım. Bir ampul dedim, sadece bir ampul.'],['n','Burcu koridorda yere çöküyor. Bu ay ilk kez biri ona inanıyor.']],
 no:[['murat','Burcu\'yu az kalsın işinden ediyorduk. Doktorun gözlerine bak.'],['n','Levent\'in sol kolunda sıra sıra iğne izi.']]});

dava('sair',{per:3,at:'kuzguncuk',t:'Şairin Son Notu',tease:'Yaşlı bir şair evinde ölü bulundu. Masada bir veda notu.',bg:'room',who:'sinan',fx:'dust',
 intro:[['n','Kuzguncuk\'ta ahşap bir ev. Kitaplar yerden tavana. Masada bir veda notu ve bir ilaç kutusu.'],
  ['murat','Ahmet Selçuk, yetmiş sekiz yaşında şair. İntihar gibi. Ama yayıncısı Sinan, eşi Mehveş Hanım ve öğrencisi Cansu bu hafta evdeymiş.'],
  ['sinan','Onu en son pazartesi gördüm. Yeni kitabın provalarını getirdim. Çok yorgundu, çok karamsardı.']],
 obs:{x:'Veda notu düzgün, yazıcıdan çıkmış bir sayfa. {kalem|Masadaki her müsvedde kurşun kalemle yazılmış; evde bilgisayar yok, şairin kırk yıldır daktiloya bile dokunmadığını herkes biliyor.} {cansu|Cansu\'nun gözleri ağlamaktan şiş.}\n\nMasada yeni kitabın ilk baskısı. {ithaf|İthaf sayfasında şairin el yazısı: "Sinan\'a, her şeye rağmen. Salı."} {mehves|Mehveş Hanım hayat sigortasından söz ediyor.}',
  it:{kalem:[1,'Ömrü boyunca kurşun kalem kullanan biri, son sözünü yazıcıya yazdırmaz.'],ithaf:[1,'Sinan pazartesi gördüğünü söylüyor; ithaf salı tarihli ve ona yazılmış. Salı oradaydı.'],cansu:[0,'Öğrencinin gözyaşı gerçek; yası suç değil.'],mehves:[0,'Sigorta konuşmak ayıp olabilir; ama intiharda sigorta ödenmez, cinayette ödenir. Kendi aleyhine.']}},
 sus:['Yayıncı Sinan','Mehveş Hanım','Cansu'],ans:['sinan'],
 ok:[['me','"Sinan\'a, her şeye rağmen. Salı." Pazartesi değil, Sinan Bey.'],['sinan','Haklarını başka yayınevine verecekti. Kırk yıl. Kırk yıl onu ben taşıdım.'],{fx:'red'},['n','Notu yazıcıdan sen çıkardın, diyorsun. Sinan başını öne eğiyor.']],
 no:[['murat','Şair kurşun kalemle yaşamış. Notuna bak.'],['n','İthaf sayfasındaki tarih Sinan\'ın yalanını açıyor.']]});

dava('cocuk',{per:3,at:'moda',t:'Kayıp Çocuk',tease:'Sekiz yaşında bir çocuk üç saattir kayıp. Herkes sokaklarda.',bg:'garden',who:'melike',fx:'dark',
 intro:[{sfx:'siren'},['n','Moda\'da bir apartman. Sokakta polis arabaları, komşular el fenerleriyle.'],
  ['murat','Can, sekiz yaşında. Okuldan sonra eve gelmiş, sonra yok. Üvey babası Volkan bağırıp çağırıyor; dadı Melike ve alt kattaki Bülent Bey de burada.'],
  ['melike','Ben… ben mutfaktaydım. Odasına baktığımda yoktu. Her yere baktım, yemin ederim.']],
 obs:{x:'Melike titreyerek konuşuyor. {bakis|Konuşurken üç kez, farkında olmadan, yukarı, tavan arasına çıkan merdivene bakıyor.} {volkan|Volkan kapıyı yumrukluyor; çocuğun adını bağırarak söylüyor.}\n\n{canta|Melike\'nin çantasında yarım bir simit ve küçük bir battaniye var.} {bulent|Bülent Bey yalnız yaşıyor; komşular onun "tuhaf" olduğunu söylüyor.}',
  it:{bakis:[1,'Gözler, korkulan şeyden önce saklanan şeye gider.'],canta:[1,'Saklanan bir çocuğa götürülecek yiyecek ve battaniye.'],volkan:[0,'Öfke çocuğun neden saklandığını anlatıyor; nerede olduğunu değil.'],bulent:[0,'"Tuhaf" komşu, her kayıp çocuk hikâyesinin ilk şüphelisi. Ve çoğu zaman masum.']}},
 q:'Can\'ın nerede olduğunu kim biliyor?',sus:['Volkan','Melike','Bülent Bey'],ans:['melike'],
 ok:[['me','Melike, Can tavan arasında, değil mi? Onu koruyorsun.'],['melike','Volkan Bey bugün yine… Can saklanmak istedi. Ben de… ona simit götürdüm.'],{fx:'dark:0'},['n','Tavan arasında, battaniyeye sarılmış bir çocuk. Sana bakıyor; ağlamıyor, sadece izliyor.']],
 no:[['murat','Dadının gözlerine bak, nereye bakıyor?'],{fx:'dark:0'},['n','Murat merdiveni çıkıyor. Tavan arasından küçük bir ses: "Volkan amca gitti mi?"']],
 c:()=>[{t:'Sosyal hizmetleri ara, Volkan\'ı bildir.',d:{sezgi:1,bag:1},go:'_world',r:[['n','Dosya açılıyor. Can annesiyle anneannesinin yanına taşınıyor. Melike işini kaybediyor; sen ona yeni bir iş buluyorsun.']]},{t:'Volkan\'la yalnız konuş.',d:{huzur:-1},go:'_world',r:[['n','Volkan sana "haddini bil" diyor. Bir ay sonra Can okula morlukla geliyor. Bu sefer öğretmeni arıyor.']]}]});
})();
