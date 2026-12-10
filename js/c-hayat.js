/* Hayat sahneleri: anne, aşk, çocuk, iş, kendin (16 sahne) */
(function(){
const {cast,hayat,S}=YA;
cast('anne','Annen',{skin:1,hair:'topuz',hc:'#8a6a4a',eye:0,cloth:'#7cc4b4',acc:{old:1,earrings:'#c9a063',scarf:'#ffb39f'}},1.08,.92);
cast('baris','Barış',{skin:1,hair:'dalga',hc:'#3b2418',eye:2,cloth:'#2c4f7c',acc:{stubble:1}},.8,1.02);
cast('ogretmen','Öğretmen Selin',{skin:1,hair:'at',hc:'#5a3a22',eye:1,cloth:'#e9efe8',acc:{glasses:'#1b1412'}},1.2,1.05);
cast('yapimci','Yapımcı Tolga',{skin:1,hair:'erkek',hc:'#1b1412',eye:0,cloth:'#1b1b1b',acc:{stubble:1}},.85,1.15);
cast('doruk','Doruk',{skin:1,hair:'kivircik',hc:'#3b2418',eye:2,cloth:'#4e6b3a',acc:{}},.95,1.1);
const s=()=>S(),P=()=>YA.G.P(),pr=()=>s().partner,kid=()=>!!s().f.child,nm=()=>YA.G.name();
const back=[{t:'Şehre dön',pri:1,go:'_world'}];

/* ---------- DÖNEM 1 ---------- */
hayat('h_anne1',{per:1,at:'uskudar',t:'Pazar kahvaltısı',tease:'Annen her pazar sofrayı kurar, sen her pazar biraz geç kalırsın.',bg:'home',
 beats:()=>[{sfx:'bell'},['n','Üsküdar\'da annenin evi. Balkonda sardunyalar, masada beş çeşit peynir.'],
  ['anne','Geç kaldın. Yine. Çay demlendi, demlenmeseydi kızardım.'],
  ['anne','Küçükken oynadığımız oyunu hatırlıyor musun? Odadan çıkardın, ben bir şey değiştirirdim.'],
  ['me','Hatırlamaz mıyım. Saatin yelkovanını bir dakika ileri alırdın.'],
  ['anne','Bugün de bir şey değiştirdim. Bul bakalım.'],
  {obs:{taps:1,reveal:1,who:'anne',x:()=>'Salon her zamanki gibi. {h_foto|Duvardaki babanın fotoğrafı biraz sola kaymış.} {h_perde|Perdeler yeni yıkanmış.} {h_vazo|Vazoda bayat bir gül var.}'}},
  ['anne','Bilerek kaydırdım o fotoğrafı. Baban hep sola bakardı. Ben de artık… biraz kendime bakmak istiyorum.'],
  ['anne','Bana bir şey yaz, şu kartın arkasına. Cüzdanımda taşırım.'],
  {ask:{q:'Annene bir kartın arkasına ne yazıyorsun?',ph:'Annene…',keep:'anne',then:v=>[['anne','"'+v+'"… Tamam. Bunu taşırım.'],['n','Kartı katlayıp cüzdanına koyuyor. Bir şey söylemiyor; söylemesine gerek yok.']]}}],
 c:()=>[{t:'Bulaşıkları birlikte yıka.',d:{bag:1,huzur:1},go:'_world'},{t:'Telefonun çalıyor; Murat. Çık.',d:{kariyer:1,bag:-1},go:'_world',r:[['anne','Git kızım. Ben bu peynirleri buzdolabına koyarım, haftaya yine çıkarırım.']]}]});
STORY.IT.h_foto={key:1,why:'Annen hep küçük bir şeyi değiştirir. Bu sefer bir anıyı.'};
STORY.IT.h_perde={key:0,why:'Yıkanmış perde temizliktir; oyun değil.'};
STORY.IT.h_vazo={key:0,why:'Bayat gül bir haftanın yorgunluğu.'};

hayat('h_baris',{per:1,at:'cihangir',t:'Eski bir mektup',tease:'Posta kutunda tanıdık bir el yazısı: Barış, sekiz yıl sonra.',bg:'cafe',
 beats:()=>[['n','Cihangir\'de bir kafe. Barış, üniversitedeki sevgilin; sekiz yıl önce Berlin\'e gitmişti.'],
  ['baris','Döndüm. Bir haftalığına. Seni görmeden gidemezdim.'],
  ['baris','Evleniyorum. Sana söylemek istedim. Saçma, biliyorum.'],
  ['n','Gülümsüyor ama sol elinin başparmağı yüzük parmağındaki boşluğu okşuyor. Alışmaya çalışıyor; ya da vazgeçmeye.']],
 c:()=>[{t:'"Mutlu musun?" diye sor.',d:{sezgi:1},go:'_world',r:[['baris','Bilmiyorum. Sen hep bilirdin benim yerime.'],['n','Kahvesini bitirmeden kalkıyor. Bir daha görüşmüyorsunuz; ama yıllar sonra bir kartpostal geliyor: "Mutluyum. Sordun diye."']]},
  {t:'"Tebrik ederim." de ve kalk.',d:{huzur:1},go:'_world',r:[['n','Kapıdan çıkarken hafifliyorsun. Bazı kapılar kapandıklarında ferahlık verir.']]}]});

hayat('h_toren',{per:1,at:'besiktas',t:'Kep ve cüppe',tease:'Doktora mezuniyet töreni. Nermin Hoca kürsüde.',bg:'garden',
 beats:()=>[{sfx:'win'},{fx:'spark'},['n','Beşiktaş\'ta üniversitenin bahçesi. Cüppeler, kepler, ağlayan anneler. Annen ön sırada, telefonu havada.'],
  ['nermin','Bu kız odaya girdiğinde, odanın kendisi değişir. Bunu ona hiç söylemedim. Şimdi söylüyorum.'],
  ['anne','Babanın gözleri sende. Görebilseydi…'],
  {ask:{q:'Tören sonrası Nermin Hoca bir kâğıt uzatıyor: "Kendine bir söz yaz, on yıl sonra açacağız." Ne yazıyorsun?',ph:'Kendime söz…',keep:'soz',then:v=>[['nermin','Mühürlüyorum. On yıl sonra, aynı bankta.'],['n','"'+v+'". Bunu yazarken elin hiç titremiyor.']]}}],
 c:()=>back});

/* ---------- DÖNEM 2 ---------- */
hayat('h_ev',{per:2,at:'moda',t:'Ev aramak',tease:'Kirada oturmaktan yoruldun. Üç ev, üç hayat.',bg:'home',
 beats:()=>[['n','Emlakçı üç anahtar uzatıyor. Moda\'da deniz gören ama küçük bir daire; Cihangir\'de yüksek tavanlı, gürültülü bir daire; Kuzguncuk\'ta bahçeli, eski bir ahşap ev.'],
  ...(pr()?[[pr(),'Sen seç. Ben her yerde uyurum. Ama mutfakta pencere olsun.']]:[['anne','Bahçeli olanı al kızım, bir dut ağacı dik.']])],
 c:()=>[{t:'Moda: deniz.',d:{huzur:2},f:()=>s().f.home='moda',go:'_world',r:[['n','Sabahları balkonda kahve, akşamları vapur düdükleri. Ev küçük ama içine bütün bir deniz sığıyor.']]},
  {t:'Cihangir: şehir.',d:{kariyer:1,sezgi:1},f:()=>s().f.home='cihangir',go:'_world',r:[['n','Gürültü seni uyutmuyor ama düşündürüyor. Komşuların hepsini bir haftada tanıyorsun; hiçbiri seni tanımıyor.']]},
  {t:'Kuzguncuk: bahçe.',d:{bag:1,huzur:1},f:()=>s().f.home='kuzguncuk',go:'_world',r:[['n','Bahçeye bir dut fidanı dikiyorsun. Yıllar sonra dalları pencereye vuracak.']]}]});

hayat('h_nermin',{per:2,at:'sisli',t:'Nermin Hoca hastanede',tease:'Nermin Hoca kalça kırığıyla yatıyor. Kimseye söylememiş.',bg:'hospital',
 beats:()=>[{sfx:'heart'},['n','Şişli\'de bir hastane odası. Nermin Hoca yatakta, gözlüğü burnunun ucunda, elinde bir makale.'],
  ['nermin','Kimseye söylemedim çünkü herkes böyle bakıyor. Senin baktığın gibi.'],
  ['nermin','Yaşlanmak, odaya girdiğinde kimsenin bir şeyin değiştiğini fark etmemesi demek.'],
  {ask:{q:'Nermin Hoca\'ya ne söylüyorsun?',ph:'Ona…',keep:'nermin',then:v=>[['nermin','"'+v+'"… Bunu bir öğrencimden duymak için otuz yıl bekledim.'],['n','Makaleyi bırakıp elini tutuyor. Eli kuru, sıcak, hâlâ güçlü.']]}}],
 c:()=>[{t:'Bir hafta her akşam uğra.',d:{bag:2,kariyer:-1},go:'_world'},{t:'Çiçek gönder, işine dön.',d:{kariyer:1},go:'_world',r:[['n','Çiçekler ertesi gün ulaşıyor. Nermin Hoca kartı saklıyor; çiçekleri hemşirelere dağıtıyor.']]}]});

hayat('h_yil',{per:2,at:'bebek',t:'Yıldönümü',cond:s=>!!s.partner,tease:'Beş yıl. Bebek sahilinde bir masa ayırttın.',bg:'cafe',
 beats:()=>[{sfx:'glass'},['n','Bebek\'te sahilde bir restoran. Mumlar, deniz, uzakta köprünün ışıkları.'],
  [pr(),'Beş yıl. Bazen hâlâ beni okuyor musun diye merak ediyorum. Şu an ne düşündüğümü biliyor musun?'],
  {obs:{taps:1,reveal:1,who:pr(),x:()=>`${P()} kadehini kaldırıyor. {h_cep|Sağ eli iki kez ceketinin iç cebine gidiyor.} {h_hsaat|Saatine bakıyor.} {h_garson|Garsona bir işaret yapıyor.}`}},
  ['me','Cebindeki şeyi çıkarmaya karar veremiyorsun.'],
  [pr(),'Hiçbir şey saklanmıyor senden, değil mi?'],
  ['n',s().partner==='deniz'?'Cebinden küçük, eski bir anahtar çıkıyor. "Ayvalık\'ta bir ev. Taş. Harap. Bizim olsun mu?"':'Cebinden bir uçak bileti çıkıyor. "Lizbon. Sadece ikimiz. Telefonsuz. Haber yok, dava yok."']],
 c:()=>[{t:'"Evet."',d:{bag:2,huzur:1},f:()=>{if(s().partner==='deniz')s().f.ayvKey=1},go:'_world',r:[['n','Gecenin sonunda ayakkabılarını eline alıp kumda yürüyorsunuz.']]},{t:'"Önce bir düşüneyim."',d:{sezgi:1,bag:-1},go:'_world',r:[[pr(),'Tabii. Düşün. Hep düşünürsün.'],['n','Cümlede bir kırgınlık var; ikiniz de duymazdan geliyorsunuz.']]}]});
STORY.IT.h_cep={key:1,why:'Eller, ağzın söyleyemediğini söyler.'};STORY.IT.h_hsaat={key:0,why:'Saate bakmak sıkılmak değil, bazen heyecan.'};STORY.IT.h_garson={key:0,why:'Garsona işaret bir sipariş; bir sır değil.'};

hayat('h_tek',{per:2,at:'haydarpasa',t:'Tek bilet',cond:s=>!s.partner,tease:'Haydarpaşa\'dan kalkan bir trene tek kişilik bilet.',bg:'ferry',
 beats:()=>[{sfx:'horn'},['n','Haydarpaşa\'nın tarihi garı. Bavulun küçük, biletin tek kişilik: Kars.'],
  ['n','Kompartımanda yaşlı bir kadın örgü örüyor. Sana bakıp gülümsüyor.'],
  ['n','"Yalnız mı gidiyorsun kızım?" diye soruyor.'],
  {ask:{q:'Yaşlı kadına ne cevap veriyorsun?',ph:'Cevabın…',keep:'tren',then:v=>[['n','"'+v+'" diyorsun. Kadın başını sallıyor ve örgüsünü uzatıyor: "Tut şunun ucunu."'],['n','Kırk saat boyunca kimse senden bir şey çözmeni istemiyor.']]}}],
 c:()=>[{t:'Dönüşte bir hafta daha kal.',d:{huzur:2,kariyer:-1},go:'_world'},{t:'Dönüp işine sarıl.',d:{kariyer:1,huzur:1},go:'_world'}]});

/* ---------- DÖNEM 3 ---------- */
hayat('h_anne2',{per:3,at:'uskudar',t:'Tuzlu çay',tease:'Annen çayına şeker yerine tuz koydu ve fark etmedi.',bg:'home',fx:'sepia',
 beats:()=>[['n','Annenin evi. Her şey yerli yerinde. Fazla yerli yerinde.'],
  {obs:{taps:2,reveal:1,who:'anne',x:()=>'Annen çay koyuyor. {h_tuz|Şekerliğe uzanıyor ama tuzluğu alıyor; içtiği çaya bir şey olmamış gibi devam ediyor.} {h_gozluk|Gözlüğü başının üstünde.} {h_not|Buzdolabının üstünde yeni, sarı notlar: "Ocağı kapat", "Anahtar kapının yanında".} {h_cicek|Saksıdaki sardunyalar sulanmış.}'}},
  ['anne','Neden öyle bakıyorsun? Bir şey mi değiştirdim yine?'],
  ['n','Bu sefer değiştiren o değil. Sana dönüp gülümsüyor; gülümsemesi aynı. Sadece bir an, adını hatırlamakta gecikiyor.']],
 c:()=>[{t:'Bir nöroloğa randevu al, onu ikna et.',d:{bag:1,sezgi:1,huzur:-1},f:()=>s().f.anneDr=1,go:'_world',r:[['anne','Doktor mu? Ben mi? Peki. Ama sen de benimle gel.'],['n','Erken teşhis. Yavaş ilerleyecek, diyor doktor. Bu "yavaş" kelimesine tutunuyorsun.']]},
  {t:'Bir şey söyleme. Belki yorgunluktur.',d:{huzur:1},go:'_world',r:[['n','O akşam eve dönerken telefonun ekranında annenin adı. Açmıyorsun. Sonra arıyorsun; o da açmıyor.']]}]});
STORY.IT.h_tuz={key:1,why:'Bir alışkanlığın bozulması, bir şeyin başlangıcı.'};STORY.IT.h_not={key:1,why:'Kendine hatırlatma notları: farkında. Korkuyor.'};STORY.IT.h_gozluk={key:0,why:'Başın üstünde gözlük herkesin başına gelir.'};STORY.IT.h_cicek={key:0,why:'Sulanmış çiçek: rutin hâlâ ayakta.'};

hayat('h_ates',{per:3,at:'nisantasi',t:'Gece ateşi',cond:s=>!!s.f.child,tease:'Gece üçte Ada\'nın ateşi kırk.',bg:'hospital',fx:'dark',
 beats:()=>[{sfx:'heart'},['n','Gece üç. Ada\'nın ateşi 40,1. Taksi, acil servis, floresan ışık.'],
  ...(pr()?[[pr(),'Sakin ol. Sakinim. Sakin miyiz?']]:[['n','Yalnızsın. Ada\'yı kucağında tutarken bir yandan telefonla annene yazıyorsun, sonra siliyorsun.']]),
  ['n','Doktor genç, yorgun. "Viral," diyor. "Ateş düşürücü, bol sıvı."'],
  {obs:{taps:1,reveal:1,who:'ada',x:()=>'Ada sedyede. {h_boyun|Başını öne eğmekte zorlanıyor, boynu kaskatı.} {h_yanak|Yanakları kızarmış.} {h_aglama|Ağlamıyor, sadece bakıyor.}'}},
  ['me','Doktor Bey, boynuna bakar mısınız? Eğemiyor.'],
  ['n','Doktorun yüzü değişiyor. "Lomber ponksiyon yapalım." Erken yakalanmış bir menenjit. Sabaha karşı Ada uyuyor, sen uyumuyorsun.']],
 c:()=>back});
STORY.IT.h_boyun={key:1,why:'Boyun sertliği: ateşte bakılması gereken ilk şey.'};STORY.IT.h_yanak={key:0,why:'Ateşte her yanak kızarır.'};STORY.IT.h_aglama={key:0,why:'Ağlamaması korkutucu; ama yorgunluk da olabilir.'};

/* ---------- DÖNEM 4 ---------- */
hayat('h_okul',{per:4,at:'nisantasi',t:'Veli toplantısı',cond:s=>!!s.f.child,tease:'Öğretmen seni "acil" çağırdı. Ada bir arkadaşını ısırmış.',bg:'office',
 beats:()=>[['n','Bir ilkokul sınıfı. Minik sandalyeler, duvarda resimler.'],
  ['ogretmen','Ada çok zeki. Ama… arkadaşı Deniz\'i ısırdı. Hiçbir şey söylemiyor.'],
  {obs:{taps:2,reveal:1,who:'ogretmen',x:()=>'Duvarda Ada\'nın resmi. {h_resim|Resimde bir ev, iki büyük figür ve en köşede, evin dışında küçük bir kız.} {h_renk|Bütün renkler koyu.} {h_kol|Öğretmen, ısırılan çocuğun Ada\'nın beslenme çantasını her gün aldığını söylerken sesini alçaltıyor.} {h_not|Ada\'nın defterinde "Anne geç" diye bir cümle.}'}},
  ['me','Ada bir şeyini korumaya çalışmış. Ve bir şeyi anlatmaya.'],
  {ask:{q:'Eve dönünce Ada\'ya ne diyorsun?',ph:'Kızına…',keep:'okul',then:v=>[['ada','…'],['n','"'+v+'". Ada bir süre sana bakıyor. Sonra başını omzuna koyuyor: "Çantamı alıyordu. Ben de." Bir süre öyle kalıyorsunuz.']]}}],
 c:()=>[{t:'Daha erken eve gelmeye başla.',d:{bag:2,kariyer:-1},go:'_world'},{t:'Öğretmenle bir plan yap.',d:{sezgi:1,bag:1},go:'_world'}]});
STORY.IT.h_resim={key:1,why:'Evin dışındaki kız: kendini dışarıda hissediyor.'};STORY.IT.h_kol={key:1,why:'Isırılan çocuk aslında her gün Ada\'nın çantasını alıyordu.'};STORY.IT.h_renk={key:0,why:'Koyu renk çocuk resimlerinde çok yaygın; tek başına bir şey söylemez.'};STORY.IT.h_not={key:1,why:'Kendine hatırlatma notları: farkında. Korkuyor.'};

hayat('h_tv',{per:4,at:'levent',t:'Yalan Makinesi',tease:'Bir televizyon kanalı sana kendi programını teklif ediyor.',bg:'office',
 beats:()=>[{sfx:'type'},['n','Levent\'te bir plaza. Yapımcı Tolga\'nın ofisi, duvarda reyting grafikleri.'],
  ['yapimci','Program adı "Yalan Makinesi". Sen konuklara bakıyorsun, kimin yalan söylediğini söylüyorsun. Haftada bir. Ünlüler, siyasetçiler.'],
  ['yapimci','Leyla Tan davasından sonra herkes seni konuşuyor. Bu parayı başka hiçbir yerde kazanamazsın.'],
  ['n','Yalanı bir eğlenceye dönüştürmek. Tezinde yazdığın her şeyin tersine.']],
 c:()=>[{t:'Kabul et.',d:{kariyer:3,huzur:-2,bag:-1},f:()=>s().f.tv=1,go:'_world',r:[{fx:'flash'},['n','İlk bölüm rekor kırıyor. Üçüncü bölümde bir konuk ağlayarak stüdyodan çıkıyor. Dördüncü bölümde annen arayıp "kapat şunu kızım" diyor.']]},
  {t:'Reddet.',d:{huzur:1,sezgi:1},go:'_world',r:[['yapimci','Bu fırsat bir kez gelir.'],['me','O yüzden geçerken bakmak istiyorum.']]}]});

hayat('h_sir',{per:4,at:'kuzguncuk',t:'Bir sır',cond:s=>!!s.partner,tease:'Partnerinin telefonunda bir mesaj gördün. Okumadın. Henüz.',bg:'home',fx:'dark',
 beats:()=>[['n','Gece. Mutfakta su içiyorsun. Masada telefon titriyor; ekranda bir bildirim, "Ö.K.: Yarın aynı yerde."'],
  ['n',`${P()} yatak odasından çıkıyor ve telefonu hızlıca alıyor.`],
  [pr(),'İş. Önemli değil.'],
  ['n','"Önemli değil" derken sesi yarım ton yükseliyor. Bunu sana öğreten sendin.']],
 c:()=>[{t:'Ertesi gün takip et.',d:{sezgi:1,bag:-2},go:'_world',r:s().partner==='deniz'?[['n','Deniz bir hastanenin onkoloji katına giriyor. "Ö.K." onkoloji kliniği. Sana söylememek için aylarca tahlillere tek başına gitmiş. İyi huylu çıkıyor. Takip ettiğini ona hiç söylemiyorsun.']]:[['n','Alen bir kafede genç bir kadınla buluşuyor. Masaya bir dosya. Kadın bir muhbir: "Ö.K." Önemli bir haber. Rahatlıyorsun, sonra utanıyorsun.']]},
  {t:'Doğrudan sor.',d:{bag:1},go:'_world',r:s().partner==='deniz'?[['deniz','Bir tahlil… seni korkutmak istemedim. İyi huylu. Bitti.'],['n','Sarılıyorsunuz. Biri bir şeyi tek başına taşımaya çalıştığında aradaki mesafe de ağırlaşıyor.']]:[['kaan','Bir muhbir. Söyleyemedim, söz verdim. Ama sen sordun, sana yalan söylemeyeceğim.'],['n','Bir sırrı paylaşmamak ile yalan söylemek arasındaki farkı birlikte konuşuyorsunuz. Uzun bir gece.']]},
  {t:'Hiçbir şey sorma. Güven.',d:{huzur:1,sezgi:-1},go:'_world',r:[['n','Bir ay sonra her şeyi o kendisi anlatıyor. "Sormadığın için teşekkür ederim," diyor.']]}]});

/* ---------- DÖNEM 5 ---------- */
hayat('h_anne3',{per:5,at:'uskudar',t:'Annenin kararı',tease:'Annen artık yalnız yaşayamıyor. Bir karar vermen gerekiyor.',bg:'home',fx:'sepia',
 beats:()=>[['n','Annen ocağı açık unuttu; komşu yangın alarmını duyunca kapıyı kırdı.'],
  ['anne','Kızım. Ben bir bakımevine gideyim. Senin hayatın var. Sana yük olmak istemiyorum.'],
  ['anne','Ama bir şartım var. Sardunyalarımı da götürürüm.'],
  ['n','Gülüyorsun ve ağlıyorsun. Aynı anda. Annen sana bir anne gibi bakıyor; bu sefer adını hiç unutmadan.']],
 c:()=>[{t:'Annen seninle yaşasın.',d:{bag:2,huzur:-1,kariyer:-1},f:()=>s().f.anneEv=1,go:'_world',r:[['n','Evin en güneşli odası onun. Sardunyalar pencerede. Bazı sabahlar sana "abla" diyor; düzeltmiyorsun.']]},
  {t:'İyi bir bakımevi bul, her gün uğra.',d:{huzur:1,bag:1},go:'_world',r:[['n','Boğaz\'a bakan bir bakımevi. Her akşam altıda oradasın. Hemşireler artık seni saatten tanıyor.']]}]});

hayat('h_ask',{per:5,at:'moda',t:'İlk aşk',cond:s=>!!s.f.child,tease:'Ada on altı yaşında. Bir çocukla Moda sahilinde görüldü.',bg:'garden',
 beats:()=>[['n','Moda sahili, akşamüstü. Ada bir çocukla kayaların üstünde oturuyor. Seni görmüyorlar.'],
  {obs:{taps:2,reveal:1,who:'doruk',x:()=>'Çocuk, Doruk. {h_el|Ada konuşurken onu dinliyor, telefonuna hiç bakmıyor.} {h_ceket|Ceketini Ada\'nın omzuna koymuş, kendisi titriyor.} {h_sac|Saçları uzun, dağınık.} {h_sigara|Cebinden bir sigara paketi görünüyor.}'}},
  ['n','Kalbinde iki ses var: annenin sesi ve kendi gözlerinin sesi.']],
 c:()=>[{t:'Yanlarına git, kendini tanıt.',d:{bag:-1,sezgi:1},go:'_world',r:[['ada','Anne! Takip mi ettin beni?'],['doruk','İyi akşamlar efendim. Ben… Doruk.'],['n','O akşam Ada seninle konuşmuyor. Ertesi gün Doruk\'u yemeğe çağırıyor.']]},
  {t:'Görmemiş gibi yap, eve dön.',d:{bag:1,huzur:1},go:'_world',r:[['n','Gece Ada odana geliyor. "Biriyle tanıştım," diyor. Bilmiyormuş gibi yapıyorsun; o da bunu biliyormuş gibi yapmıyor.']]}]});
STORY.IT.h_el={key:1,why:'Dinleyen biri. Bu yaşta nadir bir şey.'};STORY.IT.h_ceket={key:1,why:'Kendinden önce onu düşünüyor.'};STORY.IT.h_sac={key:0,why:'Saç uzunluğu bir karakter değil.'};STORY.IT.h_sigara={key:0,why:'Sigara bir kötü alışkanlık; ama Ada\'ya nasıl davrandığını söylemiyor.'};

/* ---------- DÖNEM 6 ---------- */
hayat('h_anne4',{per:6,at:'uskudar',t:'Annenin mektubu',tease:'Annen bir sabah uyanmadı. Komodinde senin adına bir zarf var.',bg:'home',fx:['sepia','dust'],
 beats:()=>[{sfx:'bell'},['n','Annen bir kış sabahı, uykusunda gitti. Sardunyalar pencerede, hâlâ çiçekli.'],
  ['n','Komodinde bir zarf. İçinde senin yıllar önce yazdığın kart: '+(s().notes.anne?'"'+s().notes.anne+'"':'boş bir kart, sadece adın')+'. Ve onun el yazısıyla bir mektup.'],
  ['anne','"Kızım. Seninle oynadığım oyunu hatırlıyor musun? Bu sefer odadan ben çıkıyorum. Bir şey değiştirdim. Bul."'],
  {obs:{taps:2,reveal:1,who:'anne',x:()=>'Annenin odası. {h_foto|Duvardaki babanın fotoğrafı yeniden ortalanmış; yanına senin çocukluk fotoğrafın asılmış.} {h_yatak|Yatak toplanmış.} {h_asaat|Duvar saati bir dakika ileri.}'}},
  ['n','Babanın yanına seni koymuş. Ve saati bir dakika ileri almış. Gülümsüyorsun; ilk kez bu oyunda iki şey birden bulmuşsun.']],
 c:()=>back});
STORY.IT.h_yatak={key:0,why:'Toplanmış yatak: her sabahki düzen.'};STORY.IT.h_asaat={key:1,why:'Bir dakika ileri alınmış saat: oyunun ilk kuralı.'};

hayat('h_son',{per:6,at:'besiktas',t:'Son ders',tease:'Emekliliğinden önceki son derse giriyorsun. Amfi dolu.',bg:'office',
 beats:()=>[{sfx:'steps'},['n','Beşiktaş\'ta büyük amfi. Merdivenlerde bile oturanlar var. Ön sırada Murat, yanında bir baston.'],
  ...(kid()?[['ada','Anne. Arkadayım. Ağlamayacağım, söz.']]:[]),
  ...(pr()?[[pr(),'İzlemeye geldim. Seni hep izledim zaten.']]:[]),
  ['me','Otuz yıl boyunca insanlara ayrıntıları görmeyi öğrettim. Bugün size son bir şey söyleyeceğim.'],
  ['me','Bir odaya girdiğinizde neyin değiştiğini görmek bir yetenek. Ama neyin değişmediğini görmek, neyin hâlâ orada olduğunu görmek… o bir hayat.'],
  {fx:'spark'},{sfx:'win'},
  {ask:{q:'Defterinin son sayfasına ne yazıyorsun?',ph:'Son sayfa…',keep:'son',then:v=>[['n','"'+v+'". Defteri kapatıyorsun. Amfi ayağa kalkıyor.'],['murat','Sana bir şey söyleyeyim mi? İlk günden biliyordum.']]}}],
 c:()=>back});
})();
