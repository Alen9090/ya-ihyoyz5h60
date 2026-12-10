/* Turna: hayat boyu süren bir seri katil dosyası (7 bölüm) */
(function(){
const {cast,dava,S}=YA;
cast('ilhan','İlhan Karataş',{skin:1,hair:'erkek',hc:'#8a8a8a',eye:1,cloth:'#5a5a4a',acc:{glasses:'#1b1412',old:1}},.7,.92);
cast('kenan','Dr. Kenan Yavuz',{skin:2,hair:'kel',hc:'#555',eye:0,cloth:'#e9efe8',acc:{beard:'#777',old:1}},.6,1.0);
const T=(n,o)=>dava('turna'+n,{kind:'turna',n,per:n===7?6:n,...o,okF:()=>{const s=S();s.turna=Math.max(s.turna,n);o.okF&&o.okF()},noF:()=>{const s=S();s.turna=Math.max(s.turna,n);o.noF&&o.noF()}});

T(1,{at:'balat',t:'Kâğıttan Kuş',tease:'Emekli bir yargıç kalp krizinden ölmüş. Göğsünde katlanmış bir kâğıt turna var.',bg:'room',who:'kenan',fx:['dark','dust'],
 intro:[{fx:'crane'},['n','Balat\'ta yokuşun tepesinde bir konak. Emekli yargıç Fikret Ulusoy koltuğunda, gözleri açık.'],
  ['kenan','Kalp krizi. Yetmiş dört yaşında, tansiyon hastası. Raporu bu akşam yazarım.'],
  ['murat','Doktor böyle diyor. Ama göğsünün üstünde bu vardı.'],['n','Murat bir poşet uzatıyor. İçinde kâğıttan, özenle katlanmış bir turna.']],
 obs:{x:'Turnayı ışığa tutuyorsun. {kagit|Kâğıt sararmış, ince; köşesinde soluk bir matbaa satırı okunuyor: "Emanet Tutanağı, T.C. Emniyet, Form 7". Bu form yirmi yıldır kullanılmıyor.} {pencere|Pencere aralık.}\n\n{kat|Turnanın kanat kıvrımları hep aynı yönde, soldan sağa bastırılmış; solak birinin katlayışı.} {viski|Masada yarım bir viski bardağı.}\n\nYargıcın boynunda, yakasının hemen altında küçük, kırmızı bir iğne noktası.',
  it:{kagit:[1,'Yirmi yıldır basılmayan bir emniyet formu. Turnayı katlayan, eski bir arşive dokunabiliyor.'],kat:[1,'Kıvrımlar solak bir elin işi.'],pencere:[0,'Aralık pencere bir giriş yolu olabilir; ama kimse pencereden girip bir kâğıt kuş bırakmaz.'],viski:[0,'Tansiyon hastası bir yaşlının viskisi; ölümü kolaylaştırır, açıklamaz.']}},
 q:'Fikret Ulusoy\'un ölümü doğal mı, değil mi?',hint:'Tek kelimeyle yaz: doğal ya da cinayet.',ph:'doğal / cinayet',ans:['cinayet','olduruldu','oldurulmus','katil','zehir','igne'],
 ok:[['me','Cinayet. Boynundaki iğne izi. Ve bu turna bir imza.'],['kenan','İğne mi? Ben… bakmamıştım. Haklısınız.'],['murat','Bir imza. Bir imza varsa ikinci bir mektup da gelir.'],{fx:'crane'},['n','O gece rüyanda kâğıt kuşlar Haliç\'in üstünde uçuyor.']],
 no:[['murat','Doğal mı? Boynuna bak.'],['n','Murat yakayı aralıyor: küçük, kırmızı bir iğne noktası. Bir turna, bir iğne. Bu bir başlangıç.']],
 outro:[{f:()=>S().f.tc1=1}]});

T(2,{at:'fatih',t:'Arşiv',tease:'İkinci turna, bir avukatın masasında. Murat eski dosyalara bakmak istiyor.',bg:'office',who:'ilhan',fx:'sepia',
 intro:[{fx:'crane'},['n','Bir avukat, Selçuk Aras, ofisinde ölü bulundu. Masasında ikinci bir turna.'],
  ['murat','Yargıçla avukatın ortak noktası olmalı. Emniyet arşivine iniyoruz. Orada biri bizi bekliyor.'],
  ['n','Fatih\'te, emniyetin bodrumunda tozlu raflar. Bir masa lambası. Gözlüklü, kibar bir adam ayağa kalkıyor.'],
  ['ilhan','İlhan Karataş. Arşiv memuru. Yirmi beş yıldır buradayım; buradaki her kâğıdı ben dosyaladım. Ne lazımsa.'],
  ['n','İlhan Bey bir dosya fişi dolduruyor. Sol eliyle, yeşil mürekkepli bir dolma kalemle. Üstünden hafif bir lavanta kokusu geliyor.'],
  ['ilhan','Turnalar kışın güneye göçer, bilir misiniz? Ve hep aynı yere dönerler.']],
 obs:{x:'İlhan Bey iki dosya getiriyor. Yargıç Fikret Ulusoy ve avukat Selçuk Aras. {dava|İkisinin de adı 1998 tarihli, kapatılmış bir dosyada geçiyor: yargıç kararı vermiş, avukat sanığı savunmuş.} {toz|Rafların hepsi tozlu.}\n\n{bos|Dosyanın içinde bir sayfa eksik; zımba deliklerinden biri yırtılmış.} {kahve|İlhan Bey\'in masasında soğumuş bir Türk kahvesi.}',
  it:{dava:[1,'İki ölü, tek dosya: 1998.'],bos:[1,'Birisi bu dosyadan bir sayfa koparmış. Arşive girebilen biri.'],toz:[0,'Bodrum arşivinin tozu kimseyi göstermiyor.'],kahve:[0,'Kahve sadece bir kahve.']}},
 q:'Yargıçla avukatı birleştiren dosya hangi yılın?',hint:'Bir yıl yaz.',ph:'yıl',ans:['1998','doksan sekiz'],
 ok:[['me','1998. İkisi de aynı davada.'],['ilhan','1998… kötü bir yıldı. Çok dosya faili meçhul kaldı o yıl.'],['n','İlhan Bey gözlüğünü siliyor. Teşekkür edip çıkıyorsun; merdivende lavanta kokusu peşinden geliyor.']],
 no:[['ilhan','Dosyalara bakın hanımefendi, yıllar orada yazılı.'],['n','İlhan Bey sabırla 1998 yazan sayfayı gösteriyor.']],
 outro:[{f:()=>S().f.tc2=1}]});

T(3,{at:'kadikoy',t:'Mühürlü Ayrıntı',tease:'Emekli bir başkomiser öldürüldü. Katil, kimsenin bilmediği bir ayrıntıyı biliyor.',bg:'home',who:'murat',fx:['rain'],
 intro:[{fx:'storm'},['n','Kadıköy\'de bir apartman dairesi. Emekli başkomiser Rauf Ateş mutfağında. Masada üçüncü turna.'],
  ['murat','Rauf benim ilk amirimdi. 1998\'de o dosyayı o kapattı.'],
  ['murat','Bak. Cesedin yanına bir gül bırakılmış ve saat 4.15\'te durdurulmuş bir saat. 1998\'deki kızın yanında da bunlar varmış. Bu ayrıntılar hiç basına verilmedi. Dosya mühürlü.']],
 obs:{x:'Mutfak. {saat|Duvar saati 4.15\'te, pili çıkarılarak durdurulmuş.} {gul|Masada tek bir sarı gül.} Bu iki ayrıntıyı 1998\'de sadece dosyayı okuyanlar biliyordu.\n\n{kayit|Mühürlü dosyanın arşiv kayıt kartında son iki yılda üç "görüntüleme" var; imza sütunu boş bırakılmış.} {kapi|Kapı zorlanmamış; Rauf katilini içeri almış.} {semsiye|Kapıda ıslak bir şemsiye.}',
  it:{saat:[1,'Mühürlü dosyanın ayrıntısı.'],kayit:[1,'Dosyayı imzasız açan biri var. Arşiv kartını doldurmamak için arşivi bilmek gerekir.'],gul:[0,'Gül önemli ama aynı şeyi söylüyor; sana yeni bir şey göstermiyor.'],kapi:[0,'Katil tanıdık. Ama Rauf\'un tanıdığı yüzlerce kişi var.'],semsiye:[0,'Bu yağmurda herkesin şemsiyesi ıslak.']}},
 q:'Katil bu mühürlü ayrıntıyı nereden öğrenmiş olabilir?',hint:'Bir yer ya da bir şey yaz.',ph:'nereden?',ans:['arsiv','dosya','emniyet','mühür','muhurlu'],
 ok:[['me','Arşivden. Mühürlü dosyayı açabilen biri. İmzasız.'],['murat','O zaman bizden biri. Ya da bizim kâğıtlarımıza dokunan biri.'],{sfx:'thunder'},['n','Murat ilk kez arkasına bakarak yürüyor.']],
 no:[['murat','Bu ayrıntı gazetelere hiç çıkmadı. Kim okuyabilir bunu?'],['n','Arşiv kartındaki imzasız satırlar her şeyi söylüyor: dosyayı biri, iz bırakmadan açmış.']],
 outro:[{f:()=>S().f.tc3=1}]});

T(4,{at:'uskudar',t:'Masandaki Turna',tease:'Bir sabah ofisine geldiğinde masanda bir turna duruyor. Bu sefer ölü yok.',bg:'office',who:'murat',fx:'dark',
 intro:[{sfx:'paper'},['n','Sabah sekiz. Ofisinin kapısı kilitli, sen açıyorsun. Masanın tam ortasında bir kâğıt turna.'],{fx:'crane'},
  ['n','Kanadının içine küçük harflerle yazılmış: "Sen de görüyorsun. Ama hepsini değil."'],
  ['murat','Kapı kilitliydi. Kamera kaydı silinmiş. Odaya biri girdi ve kokusunu bile bırakmadı.'],['me','Bıraktı.']],
 obs:{x:'Odayı kokluyorsun, gözlerini kapatıyorsun. {koku|Havada hafif, eski moda bir koku var: lavanta kolonyası.} {kilit|Kilit zorlanmamış.}\n\n{kalem|Turnanın kanadındaki yazı yeşil mürekkeple, dolma kalemle yazılmış; harfler sola yatık.} {cicek|Masadaki saksı çiçeği sulanmış.}',
  it:{koku:[1,'Lavanta. Bu kokuyu daha önce bir yerde, bir merdivende duydun.'],kalem:[1,'Yeşil mürekkep, sola yatık harfler: solak bir dolma kalem kullanıcısı.'],kilit:[0,'Kilit zorlanmamış; anahtarı olan ya da kilidi bilen biri. Çok kişi.'],cicek:[0,'Temizlikçi sulamış. Her sabah sular.']}},
 q:'Odada hangi koku vardı?',hint:'Tek kelime.',ph:'koku',ans:['lavanta','lavender','kolonya'],
 ok:[['me','Lavanta. Ve yeşil mürekkep.'],['n','Aklının bir köşesinde bir arşiv bodrumu, bir masa lambası beliriyor. Henüz bir yüz değil; bir koku, bir renk.'],['murat','Bunu bir yere yaz. Bir gün lazım olacak.']],
 no:[['n','Bir koku vardı, emin değilsin. Pencereyi açmadan önce bir daha kokluyorsun: lavanta.']],
 outro:[{ask:{q:'Defterine bu sabah için bir cümle yaz.',ph:'Bir cümle…',keep:'turna4',then:v=>[['n',`Defterine yazıyorsun: "${v}" Kalem elinde biraz titriyor.`]]}},{f:()=>S().f.tc4=1}]});

T(5,{at:'cihangir',t:'1998',tease:'Kapına bir turna bırakılmış. İçinde bir isim yazıyor. Bu sefer dosyayı sonuna kadar açıyorsun.',bg:'home',who:'murat',fx:['sepia'],
 intro:[{sfx:'door'},{fx:'crane'},['n','Gece yarısı. Kapının önünde bir turna. Evin içinde birileri uyuyor; ya da sen yalnızsın, ama bu gece yalnızlık daha ağır.'],
  ['n','Turnanın içinde yeşil mürekkeple tek bir cümle: "Sen de görmedin."'],
  ['murat','1998 dosyasının tamamını çıkarttım. Arşivden değil; adliyenin kendi kopyasından. Kimseye söylemedim.']],
 obs:{x:'1998 dosyası. {kurban|Kurban: Gülay K., on dokuz yaşında, Fatih\'te bir bodrum katında bulunmuş. Dosya "faili meçhul" diye kapatılmış.} {soyad|Dosyanın arkasında, kimlik fotokopisinde soyadı tam okunuyor: Karataş.}\n\nYakını olarak bir ağabey kaydedilmiş, adı mürekkep lekesinin altında kalmış. {sahit|İki tanık ifadesi alınmamış.} {basin|Bir gazete kupürü: "Polis ilgisiz kaldı."}',
  it:{kurban:[1,'1998\'de bir genç kız öldü ve dosya kapandı. Yargıç, avukat, başkomiser: hepsi bu dosyada.'],soyad:[1,'Karataş. Bu soyadını bir masa lambasının altında duydun.'],sahit:[0,'İhmal var; ama ihmal bir yüz göstermiyor.'],basin:[0,'Gazete haklıydı; bu kimin intikam aldığını söylemiyor.']}},
 q:'1998\'de ölen kızın adı neydi?',hint:'Dosyadaki adı yaz.',ph:'isim',ans:['gulay','gülay'],
 ok:[['me','Gülay. Gülay Karataş.'],['murat','Karataş… Arşivdeki İlhan\'ın soyadı da Karataş değil mi?'],{fx:'red'},{sfx:'sting'},['n','İkiniz de bir süre konuşmuyorsunuz. Masanın üstünde turna, yeşil mürekkep, lavanta kokusu.'],['murat','Bu yetmez. Bir soyadı kanıt değil. Onu düşürmek için tek bir hata lazım.']],
 no:[['murat','Kurbanın adı. Kimlik fotokopisine bak.'],['n','Gülay Karataş. Soyadı odada bir yankı gibi kalıyor.']],
 outro:[{f:()=>S().f.tc5=1}]});

T(6,{at:'eminonu',t:'Murat',tease:'Murat Eminönü\'nde, bir han merdiveninde saldırıya uğradı. Yaşıyor.',bg:'hospital',who:'murat',fx:'dark',
 intro:[{sfx:'siren'},{sfx:'heart'},['n','Hastane. Murat\'ın başında sargı, kolunda serum. Gözleri açık.'],
  ['murat','Arkamdan geldi. Hanın merdiveninde. Yüzünü görmedim. Düşerken elini gördüm.'],
  ['n','Murat\'ın cebinden çıkan turna, 1998 dosyasındaki kayıp sayfadan katlanmış.']],
 obs:{x:'Murat\'ın yarası. {yara|Darbe başının sağ arkasına gelmiş; arkadan, sol elle vurulmuş bir darbe.} {sapka|Murat şapkasını kaybetmiş.}\n\nTurnanın kâğıdı: {sayfa|1998 dosyasından eksik olan sayfa. Altında "Dosya: İ. Karataş" diye bir arşiv parafı.} {hemsire|Hemşire Murat\'ın çok şanslı olduğunu söylüyor.}',
  it:{yara:[1,'Sağ arkadan darbe: arkadan gelen solak biri.'],sayfa:[1,'Kayıp sayfa ve üstünde bir arşiv parafı.'],sapka:[0,'Şapka bir kayıp; bir ipucu değil.'],hemsire:[0,'Şans. Bu dosyada şans bir kez daha işe yaradı.']}},
 q:'Saldırgan hangi elini kullandı?',hint:'Sağ mı, sol mu?',ph:'sağ / sol',ans:['sol','solak'],
 ok:[['me','Sol. Sol eliyle vurdu. Turnaları da sol eliyle katlıyor.'],['murat','Arşive gitme. Yalnız gitme. Söz ver.'],['n','Söz veriyorsun. Dışarı çıktığında hava kararmış, yağmur başlamış.']],
 no:[['murat','Yaranın yerine bak. Arkadan, sağdan… bu hangi el?'],['n','Darbe sağ arkadan: sol elle.']],
 outro:[{f:()=>S().f.tc6=1}]});

T(7,{at:[560,3560],t:'Turna Kim?',tease:'Bütün kâğıtlar masada. Artık bir isim söylemenin zamanı.',bg:'office',who:'ilhan',fx:['dark','rain'],
 intro:[{fx:'storm'},['n','Gece. Emniyetin bodrumu. Arşivin masa lambası yanıyor. Murat yanında, kolu askıda.'],
  ['n','Karşınızda üç kişi oturuyor; Murat hepsini aynı gece "rutin ifade" için çağırdı.'],
  ['kenan','Dr. Kenan Yavuz. 1998\'de o kızın otopsisini ben yaptım. Neden buradayım bilmiyorum.'],
  ['n','Avukat Sinan Uçar: 1998\'de mağdur ailesinin vekiliydi, davayı yarıda bıraktı.'],
  ['ilhan','Turnalar her zaman aynı yere döner, hanımefendi. Sizi bekliyordum.']],
 obs:{x:'Üç kişi, bir masa. {kenan|Dr. Kenan sağ eliyle not alıyor, kalemi tükenmez.} {sinan|Avukat Sinan sürekli saatine bakıyor; terlemiş.}\n\n{ilhan|İlhan Bey sol eliyle bir dosya fişini yavaşça katlıyor; parmakları farkında olmadan bir kanat kıvrımı yapıyor.} {koku|Odada lavanta kokusu ağır.} {yesil|İlhan\'ın ceketinin cebinde yeşil mürekkepli bir dolma kalem.}',
  it:{ilhan:[1,'Elleri katlamayı ezbere biliyor.'],yesil:[1,'Turnalardaki yeşil mürekkep.'],koku:[1,'Ofisindeki lavanta.'],kenan:[0,'Kenan otopsiyi hızlı yaptı, bu yüzden suçlu hissediyor. Ama sağ elini kullanıyor.'],sinan:[0,'Sinan korkuyor; sıradaki kurban olacağını biliyor.']}},
 q:'Turna kim? Adını ve soyadını yaz.',hint:'Yıllar boyunca topladığın her şeyi düşün: arşiv, solak el, yeşil mürekkep, lavanta, 1998\'deki kızın soyadı.',ph:'ad soyad',ans:['ilhan','karatas'],okD:{sezgi:2,kariyer:2,huzur:1},noD:{huzur:-2},
 okF:()=>{S().f.turnaCaught=1},noF:()=>{S().f.turnaMiss=1},
 ok:[{fx:'flash'},{sfx:'sting'},['me','İlhan Karataş. Gülay\'ın ağabeyi. Turnaları sol elinle, arşivin eski formlarından katladın.'],
  ['ilhan','Yirmi beş yıl o kâğıtları dosyaladım. Her gün onun adının yazdığı rafın önünden geçtim. Kimse bakmadı. Sen baktın.'],
  ['ilhan','Ona da bakan biri olsaydı keşke.'],{sfx:'siren'},['n','Kelepçeyi Murat takıyor, tek eliyle. İlhan direnmiyor. Masada katlanmamış bir kâğıt kalıyor.'],
  ['murat','Bitti. Yirmi yılda bitti.'],{fx:'dark:0'}],
 no:[{fx:'red'},['n','Söylediğin isimle oda donuyor. İlhan Bey nazikçe gülümsüyor, dosyalarını topluyor.'],
  ['ilhan','İyi geceler hanımefendi. Turnalar göç eder.'],['n','Ertesi sabah arşiv masası boş. Yeşil mürekkepli kalem masanın üstünde, sana bırakılmış.'],
  ['murat','Kaçtı. Haklıydık ama geç kaldık.']]});
})();
