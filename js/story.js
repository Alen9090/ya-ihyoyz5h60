/* Hikâye: oyuncu kadrosu, ipuçları ve sahneler */
(function(){
const CAST={
 n:{name:'',v:{p:.95,r:.98}},
 me:{name:'',v:{p:1.05,r:1}},
 nermin:{name:'Prof. Nermin Aksoy',o:{skin:0,hair:'topuz',hc:5,eye:1,cloth:'#6b2d3c',acc:{glasses:'#c9a063',old:1,earrings:'#c9a063'}},v:{p:1.12,r:.92}},
 murat:{name:'Başkomiser Murat',o:{skin:2,hair:'erkek',hc:5,eye:0,cloth:'#2b3a3c',acc:{mustache:1,old:1,thick:1}},v:{p:.55,r:.95}},
 selim:{name:'Selim Ergün',o:{skin:1,hair:'erkek',hc:0,eye:0,cloth:'#2c4f7c',acc:{stubble:1}},v:{p:.72,r:1.08}},
 deniz:{name:'Deniz',o:{skin:2,hair:'erkek',hc:'#5a3a22',eye:2,cloth:'#4e6b3a',acc:{beard:1}},v:{p:.72,r:.94}},
 kaan:{name:'Alen',o:{skin:2,hair:'kivircik',hc:'#1b1412',eye:0,cloth:'#3a2a24',acc:{stubble:1}},v:{p:.82,r:1.1}},
 meltem:{name:'Meltem Tan',o:{skin:1,hair:'uzun',hc:'#7a3a22',eye:2,cloth:'#1b1b1b',acc:{lips:'#c0392b',lashes:1,earrings:'#e9efe8',blush:1}},v:{p:1.22,r:1.03}},
 cem:{name:'Cem Tan',o:{skin:2,hair:'kel',hc:'#4a3e36',eye:0,cloth:'#4a4f52',acc:{stubble:1,old:1}},v:{p:.5,r:.9}},
 bora:{name:'Bora',o:{skin:1,hair:'erkek',hc:'#3b2418',eye:3,cloth:'#d8b26e',acc:{glasses:'#1b1412'}},v:{p:.95,r:1.15}},
 nail:{name:'Nail Efendi',o:{skin:3,hair:'kasket',hc:'#e8e4dc',eye:0,cloth:'#4e4a3a',acc:{mustache:'#e8e4dc',old:1}},v:{p:.5,r:.85}},
 zeynep:{name:'Zeynep Tan',o:{skin:1,hair:'uzun',hc:0,eye:0,cloth:'#2c4f7c',acc:{}},v:{p:1.25,r:1.05}},
 sevim:{name:'Sevim Hanım',o:{skin:0,hair:'kisa',hc:'#e8e4dc',eye:4,cloth:'#7cc4b4',acc:{old:1,scarf:'#ffb39f'}},v:{p:1.05,r:.85}},
 emre:{name:'Emre',o:{skin:1,hair:'erkek',hc:'#6b3e22',eye:1,cloth:'#e9efe8',acc:{}},v:{p:.88,r:1}},
 ada:{name:'Ada',o:{skin:1,hair:'kivircik',hc:2,eye:0,cloth:'#8a4fa0',acc:{blush:1}},v:{p:1.45,r:1.12}},
 elif:{name:'Elif',o:{skin:1,hair:'at',hc:0,eye:3,cloth:'#ff7a5c',acc:{blush:1}},v:{p:1.4,r:1.08}},
 simitci:{name:'Simitçi Rıza',o:{skin:3,hair:'erkek',hc:'#2a2a2a',eye:0,cloth:'#e9efe8',acc:{mustache:1}},v:{p:.65,r:1.1}},
 balikci:{name:'Balıkçı Hüsnü',o:{skin:4,hair:'kasket',hc:'#8a8a8a',eye:0,cloth:'#2c4f7c',acc:{old:1,stubble:1}},v:{p:.55,r:.88}},
 muzisyen:{name:'Sokak müzisyeni',o:{skin:2,hair:'dalga',hc:'#a0582a',eye:2,cloth:'#ff7a5c',acc:{earrings:'#c9a063'}},v:{p:1.15,r:1}}
};

/* Gözlem ayrıntıları. key: gerçek ipucu, p: Meltem'i olay yerine koyan kanıt */
const IT={
saat:{key:1,why:'Saatin izi taze ama saat yok. Yakın zamanda çıkarmış; olay yerinde bir saat aranmalı.'},
is:{key:1,why:'Tırnak dibindeki gri kir: is. Yıkanmış ellerde bile oradan çıkmaz.'},
koku:{key:1,why:'Ağır parfüm bir kokuyu örtmek için olabilir. Duman kokusu üç gün çıkmaz.'},
goz:{why:'Göz kırpmak stresin işaretidir, yalanın değil. Sorgu odasında masumlar da gerilir.'},
tel0:{why:'Birçok insan telefonunu alışkanlıkla ters koyar.'},
ceket:{why:'Ütülü ceket sadece ütülü cekettir.'},
kol:{why:'Kol kavuşturmak çoğu zaman üşümektir. Oda soğuktu.'},
bilet:{key:1,why:'Biniş kartında İzmir yazıyor. Ankara\'dan gelmedi.'},
bronz:{key:1,why:'Ekim ortasında taze güneş yanığı: Ankara\'da değil, Ege\'deydi.'},
yuzuk:{key:1,why:'Yüzük parmağında açık renkli iz: yıllarca takılmış, yeni çıkarılmış bir yüzük.'},
sarap:{why:'Rakı seçmek bir tercih, sır değil.'},
tel1:{why:'Telefona bakmamak kibarlık da olabilir.'},
bakis:{why:'Beğenilmek istemek ilk buluşmanın doğasıdır.'},
pec:{why:'Gazeteciler not alır. Şüpheli, ama kanıt değil.'},
bileklik:{key:1,why:'Kâğıt bileklik: bir konser girişi.'},
kulak:{key:1,why:'Yüksek sesle konuşuyor; kulakları çınlıyor. Gürültülü bir yerden geliyor.'},
kitap:{key:1,why:'Kütüphane kitabının iadesi geçen ay geçmiş. Bu akşam kütüphaneye uğramadı.'},
sac:{why:'Dışarıda çiseliyordu. Islak saç sadece yağmurdur.'},
tel2:{why:'Her ergenin telefonu gece yarısı %3\'tedir.'},
gulum:{why:'Mutlu olmak suç değil.'},
ayakk:{why:'İstanbul\'da her ayakkabı tozlanır.'},
// dava
kadeh:{key:1,n:'Terasta kırık bir şarap kadehi. Bu ayrıntı basına hiç verilmedi.',w:'Olay yeri'},
lavabo:{key:1,n:'Mutfak süzgecinde yıkanmış ikinci bir kadeh. Leyla yalnız değildi ve biri iz temizledi.',w:'Olay yeri'},
korkuluk:{n:'Korkuluk göğüs hizasında; kazayla düşmek zor.',w:'Olay yeri'},
hap:{n:'Komodinde yarısı boş antidepresan kutusu. İntihar tezine uyuyor.',w:'Olay yeri'},
kapi:{n:'Bahçe kapısı sabah açık bulunmuş.',w:'Olay yeri'},
tablo:{n:'Duvardan indirilmiş büyük bir tuval. Satılacak mıydı?',w:'Olay yeri'},
tel3:{n:'Leyla\'nın telefonunda 31 cevapsız arama, çoğu Cem\'den.',w:'Olay yeri'},
kadehi:{key:1,p:1,n:'Meltem: "Kadehini bile kırmış." Kadeh basına verilmedi. Bunu nereden biliyor?',w:'Meltem'},
zarf:{key:1,n:'Meltem\'in masasında sigorta şirketinden açılmamış zarf; fark edince sakladı.',w:'Meltem'},
kadikoy:{key:1,n:'Meltem: "Bütün gece evdeydim, Kadıköy\'den hiç çıkmadım."',w:'Meltem'},
makyaj:{n:'Meltem ağlamış ama rimeli hiç akmamış.',w:'Meltem'},
valiz:{n:'Meltem\'in salonunda yarı toplanmış bir valiz.',w:'Meltem'},
foto:{n:'İki kız kardeşin çocukluk fotoğrafı; çerçeve çatlak.',w:'Meltem'},
yzk:{n:'Meltem konuşurken yüzüğünü durmadan çeviriyor.',w:'Meltem'},
bora:{n:'Duvarda Leyla ile Bora\'nın bir açılıştan fotoğrafı; ikisi de çok mutlu.',w:'Galeri'},
gozk:{n:'Bora konuşurken gözünü hep yerde tutuyor.',w:'Galeri'},
sert:{n:'Bora\'nın masasında Leyla\'nın imzası taklit edilmiş ekspertiz belgeleri.',w:'Galeri'},
alibi:{n:'Bora "evdeydim" diyor; telefonu o gece Beyoğlu\'nda.',w:'Galeri'},
police:{key:1,n:'Hayat sigortası: 14 ay önce yapılmış, lehtar Meltem. "İntihar halinde iki yıl ödeme yapılmaz" maddesinin altı kalemle çizili.',w:'Galeri'},
avukat:{key:1,n:'Avukat kartvizitinin arkasında: "Perşembe 10:00, vasiyet ve poliçe değişikliği."',w:'Galeri'},
katalog:{n:'Gelecek ayın sergi kataloğu provası.',w:'Galeri'},
el:{n:'Cem\'in sağ elinin eklemleri yaralı. "Duvara vurdum."',w:'Cem'},
borc:{n:'Cem\'in bankaya iki milyonluk borcu var.',w:'Cem'},
cemsaat:{n:'Cem: "On biriyi çeyrek geçe çıktım."',w:'Cem'},
mesaj:{key:1,n:'Leyla\'dan Cem\'e 23:20\'de son mesaj: "Yarın avukatla konuşacağım. Meltem\'e söyleme."',w:'Cem'},
yorg:{n:'Cem ağlamıyor; gözlerinde derin bir yorgunluk var.',w:'Cem'},
alkol:{n:'Otopsi: kanda 1,4 promil alkol.',w:'Dosya'},
olum:{n:'Ölüm saati 23:00 ile 01:00 arası.',w:'Dosya'},
morluk:{key:1,n:'Sol üst kolda parmak biçiminde morluklar; düşmeden önce oluşmuş.',w:'Dosya'},
cemcik:{n:'Komşu kamerası: Cem\'in arabası 22:15\'te yalıdan çıkıyor.',w:'Dosya'},
hgs:{key:1,p:1,n:'HGS: Meltem\'in gri arabası 23:42\'de Fatih Sultan Mehmet Köprüsü\'nden Avrupa yakasına geçmiş, 01:18\'de dönmüş.',w:'Dosya'},
tehdit:{n:'Bir koleksiyonerden Leyla\'ya e-posta: "Pişman olacaksın."',w:'Dosya'},
kopek:{n:'Köpekler gece yarısı havlamaya başlamış.',w:'Bekçi'},
ses:{key:1,p:1,n:'Bekçi: "Terasta iki kadın vardı. Biri \'Bırak artık!\' diye bağırdı. Erkek sesi yoktu."',w:'Bekçi'},
taksi:{n:'Bekçi yolda beyaz bir taksi görmüş.',w:'Bekçi'},
raki:{n:'Bekçinin nefesinde rakı kokusu. "Bir tek, soğuktan."',w:'Bekçi'},
araba:{key:1,p:1,n:'Yalının arka sokağında gece yarısı park etmiş gri, küçük bir araba.',w:'Bekçi'},
isik:{n:'Yalının ışıkları gece birde sönmüş.',w:'Bekçi'}
};

const SUS=[['meltem','Meltem Tan'],['cem','Cem Tan'],['bora','Bora'],['kol','Tehdit eden koleksiyoner'],['intihar','Kimse: intihardı']];
const MOT=[['sigorta','Sigorta: intihar sayılırsa ödenmeyecekti'],['miras','Miras ve yalı'],['kiskanc','Kıskançlık'],['sahte','Sahte ekspertizler ortaya çıkacaktı']];

/* Sahneler. beats: [kim, metin] dizisi; {obs}, {bg}, {sfx} özel adımlar. */
const SC=(G)=>{const s=G.s,P=G.P,job=()=>s.job,nm=()=>G.name();
return {
p1:{ch:'Önsöz',age:29,bg:'city',beats:()=>[
 ['n','Annenin sen küçükken oynattığı bir oyun vardı. Odadan çıkardın, o bir şeyi değiştirirdi. Geri girer, bulurdun.'],
 ['n','Bir kitabın yeri. Perdenin aralığı. Duvar saatinin bir dakika ileri alınmış yelkovanı.'],
 ['n',`Yirmi dokuz yaşındasın, ${nm()}. Psikoloji doktoranı yeni bitirdin; tezin, yalanın beden diline dair yanılgılar üzerineydi.`],
 ['n','Jüride biri sordu: "Peki siz insanların yalan söylediğini anlayabiliyor musunuz?"'],
 ['me','Hayır. Ama bir şeyin eksik olduğunu anlayabiliyorum.'],
 ['n','O oyunda seni ne kazandırırdı?']],
 c:()=>[
 {t:'Odada neyin değiştiğini hep ilk ben bulurdum.',d:{sezgi:2}},
 {t:'Ben eşyaları değil, annemin yüzünü izlerdim.',d:{bag:2}},
 {t:'Kazanmak için oynardım. Her seferinde.',d:{kariyer:2}}].map(x=>({...x,go:'c1a'}))},

c1a:{ch:'Bölüm 1 · İlk oda',age:29,bg:'room',beats:()=>[
 ['n','Ekim yağmuru Vatan Caddesi\'ni yıkıyor. Emniyet\'in dördüncü katı, floresan ve eski kahve kokuyor.'],
 ['nermin','Bir tanıdığımın gözlemciye ihtiyacı var. Konuşma. Sadece bak.'],
 ['murat','Selim Ergün. Ortağının matbaası dün gece yandı. İçeride bekçi vardı; yaşıyor ama yanık ünitesinde.'],
 ['murat','Selim bütün gece evdeymiş. Öyle diyor.'],
 ['selim','Kaç kere anlatacağım? Evdeydim. Televizyon izledim, uyudum.'],
 ['n','Camın arkasından Selim\'i izliyorsun. Dikkatini çeken üç ayrıntıya dokun.'],
 {obs:{taps:3,reveal:1,who:'selim',x:()=>`Selim otuz sekiz yaşında, iyi giyimli. {ceket|Ceketi yeni ütülenmiş}. Su bardağını sağ eliyle tutuyor; {saat|sol bileğinde güneşten korunmuş beyaz bir saat izi var ama saat yok}. {goz|Gözlerini sık sık kırpıyor.} {tel0|Telefonunu ekranı aşağı bakacak şekilde masaya bırakmış.}

Ellerini masaya koyduğunda {is|tırnaklarının diplerinde grimsi bir kir} görünüyor. Konuşurken {kol|kollarını göğsünde kavuşturuyor}. Odaya girdiğinde {koku|üzerinden ağır, tatlı bir parfüm kokusu} yayılmıştı.`,done:k=>{s.f.good1=k>=2?1:0}}},
 ()=>s.f.good1?[
  ['me','Saat. Bileğinde izi var ama saati yok. Ve tırnaklarının dibinde is.'],
  ['n','Murat bir süre sana bakıyor. Sonra telsizi alıyor. Yirmi dakika sonra arka kapının yanında erimiş bir kol saati bulunuyor.'],
  ['selim','Bekçinin orada olduğunu bilmiyordum. Yemin ederim bilmiyordum.'],
  ['murat','Herkes onun gözlerine baktı. Sen ellerine baktın.']]:[
  ['me','Çok göz kırpıyordu. Ve kollarını kavuşturdu.'],
  ['murat','Hanımefendi, bu odaya giren herkes göz kırpar. Oda soğuk; herkes de kollarını kavuşturur.'],
  ['n','Ertesi gün olay yeri ekibi matbaada erimiş bir kol saati buluyor. Selim\'in.'],
  ['nermin','Yanılmak bu işin yarısı. Öteki yarısı, neden yanıldığını bilmek.']]
 ],c:()=>[{t:'Devam',d:s.f.good1?{kariyer:1}:{},go:'c1c'}]},

c1c:{ch:'Bölüm 1 · Üç kapı',age:29,bg:'city',beats:()=>[
 ['n','Bir hafta sonra önünde üç kapı var. Hangisini açarsan, öbür ikisi bir daha aynı şekilde açılmayacak.']],
 c:()=>[
 {t:'Emniyet\'e sivil danışman ol.',s:'Gece telefonları, kötü kahve, iyi ve kötü insanlar.',d:{kariyer:2,huzur:-1,sezgi:1},f:()=>s.job='emniyet'},
 {t:'Nişantaşı\'ndaki bir klinikte terapist ol.',s:'Düzenli saatler, derin hikâyeler, kendi koltuğun.',d:{huzur:2,bag:1},f:()=>s.job='klinik'},
 {t:'Nermin Hoca\'nın asistanı olarak üniversitede kal.',s:'Makaleler, öğrenciler, ara sıra Emniyet\'ten bir telefon.',d:{kariyer:1,huzur:1},f:()=>s.job='akademi'}].map(x=>({...x,go:'P1'}))},

c2a:{ch:'Bölüm 2 · İki numara',age:30,bg:'garden',beats:()=>[
 ['n','Ece\'nin düğünü Kuzguncuk\'ta, eski bir bahçede. Masandaki adam peçeteye karşıdaki yalının çizimini yapıyor.'],
 ['deniz','Ben binaları okurum, siz insanları. Benim işim daha kolay. Binalar yalan söylemez, sadece çöker.'],
 ['n','Adı Deniz, restorasyon mimarı. Gece boyunca seni bir kez bile çözmeye çalışmıyor. Bu, garip biçimde, dinlendirici.'],
 {bg:'city'},
 ['n',`On gün sonra ${job()==='emniyet'?'Tarlabaşı\'nda bir olay yeri şeridinin önünde':job()==='klinik'?'bir panelin çıkışında':'verdiğin bir seminerin sonunda'} biri yanına geliyor.`],
 ['kaan','Siz de fark ettiniz, değil mi? Kurbanın ayakkabıları ters giydirilmişti.'],
 ['n','Adı Alen, araştırmacı gazeteci. Seninle aynı şeyleri görüyor ve bunu saklamıyor. Kartının arkasına bir saat ve bir meyhane adı yazmış.'],
 ['n','Çantanda iki numara var. İstanbul önünde. Nereye yürüyeceğine sen karar ver.']],
 c:()=>[{t:'Şehre çık',go:'w_meet',pri:1}]},

w_meet:{world:'meet',ch:'Bölüm 2 · İstanbul',age:30,goal:'Kuzguncuk\'ta Deniz\'i, Karaköy\'de Alen\'i bul. Ya da evine dön.'},

c2k:{ch:'Bölüm 2 · Karaköy',age:30,bg:'cafe',beats:()=>[
 ['n','Karaköy\'de, denizin kokusunun rakıya karıştığı bir masa. Alen erken gelmiş.'],
 ['kaan','Bu sabah Ankara\'dan döndüm. Bakanlıkta bir dosyanın peşindeydim. Sen? Bugün kimin yalanını yakaladın?'],
 ['n','İlk buluşma da bir sorgu odasıdır; sadece ışıklar daha güzeldir. Üç ayrıntı seç.'],
 {obs:{taps:3,reveal:1,who:'kaan',x:()=>`{bilet|Ceketinin iç cebinden bir biniş kartının köşesi görünüyor; üstünde ADB–İzmir yazıyor.} Yüzünde {bronz|ekim ortasında taze bir güneş yanığı} var. {sarap|Şarabı değil, rakıyı seçiyor.}

Kadehini kaldırırken {yuzuk|sağ elinin yüzük parmağında ince, açık renkli bir iz} beliriyor. {tel1|Telefonu masada iki kez titriyor; bakmıyor.} {bakis|Her esprisinden sonra senin yüzüne bakıyor.} Bir ara {pec|peçeteye bir şey not edip cebine koyuyor}.`}},
 ['n','Bildiğin bir şey var. Onun, bildiğini bilmediği bir şey.']],
 c:()=>[
 {t:'Gülümse: "Ankara\'da ekimde bu kadar güneş var mı?"',d:{bag:1},f:()=>s.f.kaanHonest=1,go:'c3',r:[
  ['kaan','İzmir. Boşanma duruşması. Dokuz yıl. İlk buluşmada bunu anlatan adam olmak istemedim.'],
  ['kaan','Yüzük izini de gördün, değil mi?'],
  ['n','O gece iyi bir yalanın arkasında daha iyi bir hakikat buluyorsun.']]},
 {t:'Hiçbir şey söyleme. İzle.',d:{sezgi:1},f:()=>s.f.kaanSecret=1,go:'c3',r:[
  ['n','Hiçbir şey söylemiyorsun. Bilgi, söylenmediği sürece güçtür.'],
  ['n','Gece güzel geçiyor. Ama aklının bir köşesinde, üstünde İzmir yazan bir biniş kartı ve bir yüzük izi duruyor.']]}]},

c2d:{ch:'Bölüm 2 · Kirişler',age:30,bg:'garden',beats:()=>[
 ['n','Deniz\'in Kuzguncuk\'taki şantiyesi: 1870\'lerden kalma, yana yatmış bir ev. Her kirişi tek tek numaralamış.'],
 ['deniz','Atmıyoruz. Çürüyeni çıkarıp aynı ağaçtan yenisini koyuyoruz. Ev aynı ev kalıyor.'],
 ['n','Akşam annesinden söz ediyor. Sevim Hanım Ayvalık\'ta, yalnız. Son zamanlarda ocağı açık unutuyormuş.'],
 ['deniz','Bir gün oraya döneceğim. Onun için. Belki kendim için.']],
 c:()=>[
 {t:'"Belki o gün benim de günüm olur."',d:{bag:1},f:()=>s.f.ayvOpen=1,go:'c3',r:[['deniz','Bunu söylemen yeter. Gerisini kirişler gibi, tek tek koyarız.']]},
 {t:'"Ben bu şehirden çıkamam, Deniz."',d:{kariyer:1},go:'c3',r:[['deniz','Biliyorum. O yüzden sana şimdi söyledim, sonradan değil.'],['n','Ona bu yüzden güvenmeye başlıyorsun.']]}]},

c2n:{ch:'Bölüm 2 · Kendi odan',age:30,bg:'home',beats:()=>[
 ['n',`İki yıl boyunca ${job()==='klinik'?'danışanlarla':job()==='emniyet'?'dosyalarla':'makalelerle'} yaşıyorsun. Bir pazar Nermin Hoca kahvesini karıştırıyor.`],
 ['nermin','Herkesi okuyan biri, okunmaktan korkar mı sence?'],
 ['n','Cevap vermiyorsun. Cevap vermediğini ikiniz de fark ediyorsunuz.']],
 c:()=>[
 {t:'"Korkmuyorum. Sadece henüz kimse doğru sayfayı açmadı."',d:{huzur:1},go:'c3'},
 {t:'"Belki. Ama yalnızlık da bir oda; her köşesini biliyorum."',d:{sezgi:1,huzur:-1},go:'c3'}]},

c3:{route:()=>s.partner==='kaan'?'c3k':s.partner==='deniz'?'c3d':'c3n'},
c3k:{ch:'Bölüm 3 · Söz',age:32,bg:'home',beats:()=>[
 ['n','İki yıl geçiyor. Alen\'le hayat, hep yarım bırakılmış bir cümle gibi: hızlı, heyecanlı, asla sıkıcı değil.'],
 ['n',`Bir gece onun masasında not defterini açık buluyorsun. Bir sayfanın kenarında, geçen hafta ona anlattığın bir ayrıntı: ${job()==='emniyet'?'bir cinayet dosyasındaki kayıp küpe':job()==='klinik'?'bir danışanının adı değil ama hikâyesi':'Emniyet\'in sana danıştığı bir dosyanın tarihi'}.`],
 ['n','Yanında küçük bir not: "Kaynak: H."'],
 {bg:'ferry'},
 ['n','O hafta sonu, Kadıköy vapurunda, yağmurun altında, Alen elinde bir yüzükle diz çöküyor.'],
 ['kaan','Seninle her şeyi fark eden biri olmak istiyorum. Ama en çok seni.']],
 c:()=>[
 {t:'Evet de. Defteri unut.',d:{bag:1},f:()=>{s.f.married=1;s.f.kaanRisk=1},go:'P2'},
 {t:'Önce defteri sor.',go:'c3k2'}]},
c3k2:{ch:'Bölüm 3 · Söz',age:32,bg:'ferry',beats:()=>[
 ['me','"Kaynak: H." kim, Alen?'],
 ['n','Yüzük kutusu hâlâ elinde. Uzun bir sessizlik.'],
 ['kaan','Sen. Not alırım, alışkanlık. Hiçbir zaman yazmadım, yazmayacağım da. Söz.'],
 ['n','Doğru söylüyor gibi. Ama "gibi" kelimesinin ağırlığını herkesten iyi bilirsin.']],
 c:()=>[
 {t:'"Evet."',d:{bag:1},f:()=>{s.f.married=1;s.f.kaanPromise=1},go:'P2'},
 {t:'"Henüz değil. Ama gitmiyorum."',d:{huzur:1,bag:-1},go:'P2',r:[['kaan','Henüz değil, hayır demek değildir. Gazeteciler bunu bilir.'],['n','Yüzük bir çekmecede, ikinizin de bildiği bir yerde bekliyor.']]}]},

c3d:{ch:'Bölüm 3 · Söz',age:32,bg:'olive',beats:()=>[
 ['n','Deniz\'le iki yıl, ağır ve sağlam bir tahta gibi geçiyor. Bir bayramda Ayvalık\'tasınız.'],
 ['sevim','Gülten? Ne zaman geldin kızım?'],
 ['n','Gülten, otuz yıl önce ölen kız kardeşi. Deniz düzeltmek için ağzını açıyor; sen eline dokunuyorsun.'],
 ['me','Bu sabah geldim. Seni çok özlemiştim.'],
 ['n','O akşam zeytinliğin içinde Deniz bir yüzük çıkarıyor.'],
 ['deniz','Bunu yarın soracaktım. Ama bugün sana yeniden âşık oldum.']],
 c:()=>[
 {t:'"Evet."',d:{bag:2},f:()=>s.f.married=1,go:'P2'},
 {t:'"Evlenmeden de bir hayat kurabiliriz."',go:'P2',r:[['deniz','O zaman bunu ben taşırım. Fikrini değiştirirsen burada.'],['n','Yüzüğü kendi serçe parmağına takıyor. Hiç çıkarmıyor.']]},
 {t:'"Hayır. Bu hayatı istemiyorum."',d:{bag:-2,huzur:-1},f:()=>s.partner=null,go:'P2',r:[['n','Deniz yüzüğü cebine koyuyor ve kızgın değil. Bu daha da zor.'],['n','İstanbul\'a ayrı otobüslerle dönüyorsunuz. Bir yıl sonra Ayvalık\'a taşındığını duyuyorsun.']]}]},

c3n:{ch:'Bölüm 3 · Kendi odan',age:32,bg:'cafe',beats:()=>[
 ['n','Otuz iki yaşındasın. Nermin Hoca bir akşam yeğenini "tesadüfen" yemeğe çağırıyor.'],
 ['emre','Ben Emre. Çocuk doktoruyum. Teyzem sizin insanların aklını okuduğunuzu söyledi; o yüzden hiçbir şey düşünmemeye çalışıyorum.'],
 ['n','İki kez buluşuyorsunuz. İkincisinde Emre ciddileşiyor.'],
 ['emre','Sen hep bir adım öndesin. Bu yorucu mu, yoksa yalnız mı?']],
 c:()=>[
 {t:'"Yalnız. Ama ben seçtim."',d:{huzur:1},go:'P2'},
 {t:'"Belki biraz yavaşlamayı denerim."',d:{bag:1},go:'P2',r:[['n','Emre\'yle bir yıl sürüyor: güzel, hafif, iz bırakmadan. Ayrılırken birbirinize teşekkür ediyorsunuz.'],['n','Bazı insanlar bir hayat değil, bir mevsim olur.']]}]},

c4:{route:()=>s.partner?'c4p':'c4s'},
c4p:{ch:'Bölüm 4 · Ada',age:34,bg:'home',beats:()=>[
 ['n',`Otuz dört yaşındasın. Bir sabah ${P()} kahveni uzatırken soruyor.`],
 [s.partner,'Bir çocuk… düşünüyor musun hiç?'],
 ['n','Sorunun içinde yıllardır sakladığı bir umut var. Bunu duymak için sezgiye gerek yok.']],
 c:()=>[
 {t:'"Evet. Şimdi."',d:{bag:2,huzur:-1,kariyer:-1},f:()=>s.f.child=1,go:'P3',r:s.partner==='deniz'?[
  {ask:{q:'Bir kızınız olacak. Adını ne koyuyorsunuz?',store:'child',def:'Ada',ph:'Ada'}},
  ['n','Ada bir martta doğuyor. Deniz gece kalkıyor, sen gündüz uyuyamıyorsun. İlk altı ay kimse kimseyi okuyamıyor.'],
  ['n','Bir gece Ada küçük eliyle parmağını tutuyor ve hayatında ilk kez bir şeyi çözmek istemiyorsun. Sadece orada olmak istiyorsun.']]:[
  {ask:{q:'Bir kızınız olacak. Adını ne koyuyorsunuz?',store:'child',def:'Ada',ph:'Ada'}},
  ['n','Ada bir martta doğuyor. Alen o hafta Diyarbakır\'da bir haberin peşinde; doğuma dört saat geç yetişiyor, elinde ıslak bir buket.'],
  ['kaan','Ona bak. Senin gibi bakıyor. Her şeye.'],
  ['n','Sonraki yıl kızını çok seviyor, az orada oluyor. Sen ikisini de not ediyorsun.']]},
 {t:'"Şimdi değil. Önce işim."',d:{kariyer:1,bag:-1},f:()=>s.f.later=1,go:'P3',r:[[s.partner,'Şimdi değil, asla değil demek değil.'],['n','O akşam işten geç dönüyorsun; masada senin için bırakılmış bir tabak.']]},
 {t:'"Hiç istemiyorum."',d:{bag:-1},f:()=>s.f.noChild=1,go:'P3',r:s.partner==='deniz'?[['deniz','Tamam. Ben bir çocuğu değil, seni seçtim.'],['n','Bunun ne kadar doğru olduğunu yıllar gösterecek.']]:[['n','Alen\'in yüzünden bir rahatlama geçiyor, sonra bir gölge. Rahatlamayı anlıyorsun. Gölgeyi henüz değil.']]}]},
c4s:{ch:'Bölüm 4 · Ada',age:34,bg:'hospital',beats:()=>[
 ['n','Otuz dört yaşındasın ve bir hastane koridorunda sosyal hizmetlerin bir dosyasını okuyorsun.'],
 ['n','Üç yaşında bir kız, adı Ada. İki koruyucu aile değiştirmiş. Kimseye gülmüyor.'],
 ['n','Fotoğrafta Ada objektife değil, fotoğrafı çekenin ellerine bakıyor. Bu bakışı tanıyorsun.']],
 c:()=>[
 {t:'Başvur. Tek başına da bir ev olur.',d:{bag:3,huzur:-1},f:()=>{s.f.child=1;s.f.adopt=1},go:'P3',r:[
  {ask:{q:'Evlat edinme belgesine yeni bir ad yazabilirsin. Kızın ne adla büyüyecek? (Ada da kalabilir.)',store:'child',def:'Ada',ph:'Ada'}},
  ['n','Süreç on dört ay sürüyor. Ada ilk ay hiç konuşmuyor.'],['ada','Abla… su verir misin?'],['n','Sekizinci ay ilk kez "anne" diyor. O gün mutfakta, kimse görmeden ağlıyorsun.']]},
 {t:'Dosyayı kapat. Hayatım böyle de tam.',d:{huzur:1},f:()=>s.f.noChild=1,go:'P3'}]},

c5:{ch:'Bölüm 5 · Yalıdaki ölüm',age:36,bg:'yali',beats:()=>[
 {sfx:'phone'},
 ['n','Telefon gece 02:10\'da çalıyor.'],
 ['murat','Yeniköy\'de bir yalı. Leyla Tan, kırk bir yaşında, Karaköy\'de galerisi var. Terasından düşmüş.'],
 ['murat','Savcılık intihar diyecek; her şey ona uyuyor. Ama kız kardeşi Meltem Hanım üç gündür kapımda.'],
 ['meltem','Ablam kendini öldürmezdi! Kimse beni dinlemiyor. Lütfen…'],
 ['murat','Bir bakar mısın?'],
 ...(s.f.child?[['n','Ada yan odada uyuyor. Cuma okulda ilk gösterisi var; ağaç olacak ve sana her akşam tek repliğini prova ediyor.']]:[]),
 ...(s.partner?[[s.partner,'Gidecek misin?']]:[['n','Ev sessiz. Kararı soran kimse yok; bu hem kolay hem zor.']]),
 ['n','Bu tür davalar insanı bırakmaz. Bir kez girersen, doğru kanıtları bulana kadar çıkamazsın.']],
 c:()=>[
 {t:'Davayı al.',s:'Dört günün olacak. Evden uzak dört gün.',f:()=>{s.f.taken=1;s.days=4},go:'ci'},
 {t:'Reddet. Bu sefer değil.',d:{huzur:1},go:'c5d'}]},

c5d:{ch:'Bölüm 5 · Sessiz yıllar',age:38,bg:'home',beats:()=>[
 ['murat','Anlıyorum.'],
 ['n','Bir hafta sonra dava kapanmıyor, biçim değiştiriyor: Meltem Hanım\'ın ısrarıyla savcılık eski eş Cem Tan\'ı tutukluyor.'],
 ['n',`İki yıl geçiyor. ${s.f.child?'Ada\'nın gösterisinde en önde oturuyorsun. ':''}Huzurlu yıllar. Huzur bazen bir halı gibidir; altına neyin süpürüldüğünü sormazsın.`],
 {sfx:'door'},
 ['n','Otuz sekiz yaşındasın. Bir sabah kapında on dokuz yaşında bir kız. Elinde bir dosya.'],
 ['zeynep','Ben Zeynep. Cem Tan\'ın kızı. Babam yapmadı.'],
 ['zeynep','Murat Bey dedi ki, siz o gün gelseydiniz, Meltem teyzemin yüzüne bir kez baksaydınız…']],
 c:()=>[
 {t:'Dosyayı al.',d:{huzur:-1},f:()=>{s.f.taken=1;s.f.late=1;s.days=3},go:'ci'},
 {t:'Kapıyı kapat.',d:{huzur:-2},f:()=>{s.f.taken=1;s.f.late=1;s.days=3},go:'ci',r:[
  ['n','Kapıyı kapatıyorsun. Üç gece uyuyamıyorsun.'],
  ['n','Dördüncü sabah Zeynep\'in bıraktığı numarayı arıyorsun. Bazı davalardan çıkılmaz; sadece içlerine geç girilir.']]}]},

ci:{ch:'Leyla Tan dosyası',age:()=>s.f.late?38:36,bg:'office',beats:()=>s.f.late?[
 ['n','Dava iki yılda soğumuş. Yalı satılmış ve restore edilmiş. Bekçi Nail Efendi geçen kış ölmüş. Cem Silivri\'de.'],
 ['murat','Resmi değil. Emekliliğime aylar var. Yanlış birini içeride tutuyorsak bunu ben de bilmek istiyorum. Üç günün var.'],
 ['n','Şehirde dolaş. Gittiğin her yer bir gün sürer. Gördüklerin defterine geçer, ama hepsi önemli değildir.'],
 ['n','Teorini Emniyet\'te Murat\'a kuracaksın: bir şüpheli, bir sebep, üç kanıt. Yanlışsa dava seni bırakmaz.']]:[
 ['murat','Leyla Tan, kırk bir yaşında. Yalısının terasından taş rıhtıma düşmüş. Sabah altıda bahçıvan bulmuş.'],
 ['murat','Kapıda zorlama yok. Kanında alkol, komodininde ilaç. Dört gün sonra savcıya bir şey götürmem lazım: ya intihar ya bir isim.'],
 ['n','Şehirde dolaş. Gittiğin her yer bir gün sürer. Gördüklerin defterine geçer, ama hepsi önemli değildir.'],
 ['n','Teorini Emniyet\'te Murat\'a kuracaksın: bir şüpheli, bir sebep, üç kanıt. Yanlışsa dava seni bırakmaz.']],
 c:()=>[{t:'Şehre çık',go:'w_case',pri:1}]},

w_case:{world:'case',ch:'Leyla Tan dosyası',goal:'Ipuçlarını topla. Teorini Emniyet\'te Murat\'a kur.'},

L_yali:{room:'yali',ch:'Olay yeri · Yeniköy',intro:'Teras sabah güneşinde masum görünüyor. Odalarda dolaş; yaklaştıkça dikkatini çeken ayrıntılar parlar. Sezgin ne kadar güçlüyse o kadar uzağı fark edersin.'},
L_galeri:{room:'galeri',ch:()=>s.f.late?'Bora\'nın atölyesi':'Galeri Tan · Karaköy',intro:()=>s.f.late?'Galeri kapanmış; Bora, Leyla\'nın masasından çıkan her şeyi atölyesinde saklamış. Dolaş ve incele.':'Galeri kapalı ama Bora seni içeri alıyor. Duvarlarda boş çiviler. Dolaş ve incele.'},

L_meltem:{ch:'Meltem Tan · Moda',bg:'home',beats:()=>[
 ['meltem',s.f.late?'Siz… Zeynep mi gönderdi sizi? Ablamın katili içeride. Daha ne istiyorsunuz?':'Sonunda biri bana inanıyor. Gelin, kahve yapayım.'],
 ['meltem','Cem onu yıllarca ezdi. O gece de oradaydı, biliyorum. Leyla\'cığım… kadehini bile kırmış, o kadar sinirlenmiş demek ki.'],
 ['meltem','O gece ben bütün gece evdeydim. Kadıköy\'den hiç çıkmadım. Keşke gitseydim.'],
 ['n','Üç ayrıntı seç.'],
 {obs:{taps:3,who:'meltem',x:()=>`Meltem kapıyı {makyaj|kusursuz bir makyajla} açmıştı; gözleri kızarmış ama rimeli hiç akmamış. Salonun köşesinde {valiz|yarı toplanmış bir valiz} duruyor.

"Leyla'cığım… {kadehi|kadehini bile kırmış}." Duvarda {foto|iki kız kardeşin çocukluk fotoğrafı, çerçevesi çatlak}. Konuşurken {yzk|parmağındaki yüzüğü durmadan çeviriyor}.

"O gece ben {kadikoy|bütün gece evdeydim, Kadıköy'den hiç çıkmadım}." Masada {zarf|bir sigorta şirketinin logosunu taşıyan açılmamış bir zarf} var; bakışını görünce dergilerin altına itiyor.`}}]},
L_cem:{ch:()=>s.f.late?'Cem Tan · Silivri':'Cem Tan · Beykoz',bg:'room',beats:()=>[
 ['n',s.f.late?'Silivri\'de bir görüş odası. İki yıl Cem\'e on yıl gibi gelmiş.':'Cem, Beykoz\'da bir kiralık dairede. Kapıyı avukatı olmadan açıyor.'],
 ['cem','Herkes katil olduğumu düşünüyor. Siz de mi?'],
 ['n','Nasıl yaklaşacaksın?']],
 c:()=>[
 {t:'Sert ol. Şüpheli o.',f:()=>s.f.cemHard=1,go:'L_cem2'},
 {t:'Dinle. O da birini kaybetti.',f:()=>s.f.cemHard=0,go:'L_cem2'}]},
L_cem2:{ch:()=>s.f.late?'Cem Tan · Silivri':'Cem Tan · Beykoz',bg:'room',beats:()=>[
 ...(s.f.cemHard?[['me','O gece oradaydın. Kavga ettiniz. Sonra ne oldu?'],['cem','Avukatım olmadan başka bir şey söylemem.']]:[['n','Bir süre hiçbir şey sormuyorsun. Cem, sessizliğin içinde, kendiliğinden konuşmaya başlıyor.'],['cem','Onu hâlâ seviyordum. Kimse buna inanmıyor.']]),
 ['cem','Duvara vurdum. Ona değil. Hiçbir zaman ona değil. On biriyi çeyrek geçe çıktım.'],
 ['n','Üç ayrıntı seç.'],
 {obs:{taps:3,who:'cem',x:()=>`Cem elli yaşında. {el|Sağ elinin eklemleri kabuk bağlamış.} Bankaya {borc|iki milyonluk bir borcu} olduğunu saklamıyor. "{cemsaat|On biriyi çeyrek geçe çıktım.}"${s.f.cemHard?' Telefonunu cebinden hiç çıkarmıyor.':` Bir süre susuyor, sonra telefonunu uzatıyor: {mesaj|Leyla'nın ona 23:20'de attığı son mesaj: "Yarın avukatla konuşacağım. Meltem'e söyleme. Özür dilerim."}`}

Gözlerinde {yorg|ağlamaktan değil, uykusuzluktan gelen bir yorgunluk} var.`}}]},
L_dosya:{ch:'Murat\'ın dosyası · Emniyet',bg:'office',beats:()=>[
 ['murat','Otopsi, kamera kayıtları, e-postalar. Senin istediğin HGS dökümü de geldi.'],
 ['n','Murat pencereye dönüyor; çakmak yine parmaklarında. Üç ayrıntı seç.'],
 {obs:{taps:3,who:'murat',x:()=>`Otopsi: {alkol|kanda 1,4 promil alkol}, {olum|ölüm saati 23:00 ile 01:00 arası}, {morluk|sol üst kolda parmak biçiminde morluklar; düşmeden önce oluşmuş}.

Kamera: {cemcik|komşu yalının kamerası Cem'in arabasını 22:15'te çıkarken yakalamış}. HGS: {hgs|Meltem Tan adına kayıtlı gri araç 23:42'de Fatih Sultan Mehmet Köprüsü'nden Avrupa yakasına geçmiş, 01:18'de dönmüş}. E-posta: {tehdit|bir koleksiyonerden "Pişman olacaksın" diye biten bir mesaj}.${s.f.late?` Olay yeri fotoğrafı: {kadeh|terasta kırık bir şarap kadehi, 7 numaralı etiketin yanında}.`:''}`}}]},
L_bekci:{ch:'Nail Efendi · Komşu yalı',bg:'yali',beats:()=>[
 ['nail','Polise anlattım kızım, ama kimse oturup dinlemedi. Otur, çay koyayım.'],
 ['nail','Köpekler gece yarısına doğru havlamaya başladı. Çıktım baktım. Terasta iki kadın vardı. Biri "Bırak artık!" diye bağırdı.'],
 ['nail','Arka sokakta, bizim duvarın dibinde gri, küçük bir araba vardı. O sokağa kimse park etmez.'],
 ['n','Üç ayrıntı seç.'],
 {obs:{taps:3,who:'nail',x:()=>`"{kopek|Köpekler gece yarısına doğru havlamaya başladı.} Çıktım baktım. {ses|Terasta iki kadın vardı. Biri 'Bırak artık!' diye bağırdı. Erkek sesi yoktu, ondan eminim.}" {raki|Nefesinde hafif bir rakı kokusu var}; fark ettiğini görünce "Bir tek, soğuktan," diyor.

"{taksi|Yolda bir ara beyaz bir taksi geçti.} {araba|Arka sokakta gri, küçük bir araba park etmişti; o sokağa kimse park etmez.} {isik|Yalının ışıkları gece birde söndü.}"`}}]},

ev1:{ch:'Ara · Telefon',bg:'home',beats:()=>[
 {sfx:'phone'},
 [s.partner||'n',s.partner?'Ada\'nın ateşi 39,4. Seni soruyor. Gelebilir misin?':'Bakıcı arıyor: Ada\'nın ateşi 39,4. Seni soruyor.'],
 ['n','Dosya dizlerinin üstünde açık.']],
 c:()=>[
 {t:'Eve git. Dava bekler.',s:'Bir gün kaybedersin.',d:{bag:1},f:()=>{s.days=Math.max(0,s.days-1)},go:'w_case',r:[['ada','Anne… gittin sanmıştım.'],['n','Sabaha karşı ateş düşüyor. Bir gün kaybettin. Neyi kaybetmediğini biliyorsun.']]},
 {t:'Kal. "Ateş düşürücü ver, birazdan gelirim."',d:{bag:-2,huzur:-1},f:()=>s.f.missed=1,go:'w_case',r:[['n','"Birazdan" sabaha karşı dört oluyor. Ada uyumuş, senin hırkana sarılı.'],['n','Dosyada bir satır daha okudun. Ada\'nın gecesinden bir satır eksik.']]}]},
ev2:{ch:'Ara · Ev',bg:'home',beats:()=>s.partner==='kaan'?[
 ['n','Gece yarısı eve dönüyorsun. Alen mutfakta, iki kadeh koymuş.'],
 ['kaan','Bu dava büyük. Bütün şehir konuşuyor. Bana biraz anlatsana. Sadece seni dinlemek için.']]:[
 ['n','Gece yarısı eve dönüyorsun. Deniz yemeği ısıtıp bırakmış, yanına bir not.'],
 ['deniz','"Seni en son ne zaman gün ışığında gördüğümü hatırlamıyorum. Seviyorum. D."']],
 c:()=>s.partner==='kaan'?[
 {t:'Anlat.',d:{bag:1},f:()=>s.f.told=1,go:'w_case',r:[['n','Yalıyı, kadehi, Meltem\'in makyajını anlatıyorsun. Alen dikkatle dinliyor ve hiçbir şey not etmiyor.'],['n','Not etmediğini fark ediyorsun. Bu seni rahatlatmalıydı.']]},
 {t:'"Anlatamam, Alen."',d:{bag:-1},go:'w_case',r:[['kaan','Tabii.'],['n','Gece boyunca sırtı sana dönük.']]}]:[
 {t:'Onu uyandır. Konuşun.',d:{bag:1,huzur:1},go:'w_case',r:[['deniz','Gel. Dava yok, dosya yok. Zeytin hasadını anlatayım sana.'],['n','Saat üçe kadar konuşuyorsunuz. Sabah daha net görüyorsun.']]},
 {t:'Notu katla, dosyaya dön.',d:{bag:-1},go:'w_case',r:[['n','Notu dosyanın arasına, kanıtların yanına koyuyorsun.']]}]},

win:{ch:'Leyla Tan dosyası · Son',bg:()=>s.f.late?'home':'yali',beats:()=>[
 ['n',s.f.late?'Moda\'da, Meltem\'in balkonu. Murat kapının arkasında.':'Yalının terası, kırık kadehin bulunduğu yer. Murat kapının arkasında.'],
 ['me','Davayı açtıran sendin. Herkes intihar derken cinayet diye bağıran tek kişi.'],
 ['me','Çünkü intihar, senin için iki yıl beklemek demekti. O maddenin altını kalemle çizen sendin. Ablan perşembe günü poliçeyi değiştirecekti.'],
 ['meltem','Sen… sen ne saçmalıyorsun?'],
 ['n','Meltem gülüyor. Sonra gülüşü bir yerde, tam ortasından kırılıyor.']],
 c:()=>[
 {t:'Ona bir çıkış bırak: "O gece ne oldu, anlat."',d:{huzur:1},f:()=>s.f.mercy=1,go:'after',r:[
  ['meltem','Kavga ettik. Poliçeyi değiştireceğini söyledi. Galeri için borç aldığımı biliyordu…'],
  ['meltem','Kolundan tuttum. Sadece tuttum. Korkuluk…'],
  ['meltem','Sonra kadehimi yıkadım. Neden yıkadım bilmiyorum. Ellerim kendi kendine yıkadı.'],
  ['n','Murat kayıt cihazını kapatıyor. Merhamet, bazen en sert kanıttır.']]},
 {t:'Tuzağı kapat: HGS dökümünü masaya koy.',d:{kariyer:2},f:()=>s.f.trap=1,go:'after',r:[
  ['me','23:42. 01:18. Kadıköy\'den hiç çıkmadın, değil mi?'],
  ['n','Meltem kâğıda bakıyor, sonra sana. Bir insanın hikâyesinin bir saniyede çöktüğünü görüyorsun. Binalar gibi.'],
  ['murat','Meltem Tan, Leyla Tan\'ın ölümüyle ilgili gözaltına alınıyorsunuz.']]}]},
after:{ch:'Leyla Tan dosyası · Kapanış',age:()=>s.f.late?38:36,bg:'city',beats:()=>[
 ['n','Dava kapandı. Meltem Tan kasten öldürme ve delil karartmaktan yargılanacak.'],
 ...(s.f.late?[['zeynep','…'],['n','Cem Tan iki yılın ardından Silivri\'den çıkıyor. Zeynep sana teşekkür etmiyor, sadece sarılıyor. Bazı borçlar ödenmez, sadece kabul edilir.']]:[['n','Cem Tan hiç tutuklanmadan dosyadan çıkıyor. Bir hafta sonra sana bir kutu lokum gönderiyor; içinde not yok.']]),
 ...(s.wrong?[['n','Ama o hafta yanlış birini işaret ettin. Bunun bedeli, kimsenin görmediği bir yerde hâlâ ödeniyor.']]:[]),
 ['murat','Bunu taşı. Bırakmanın ne demek olduğunu hatırlatır.'],
 ['n','Murat çakmağını avucuna bırakıyor.']],
 c:()=>[{t:'Devam',d:{kariyer:2,sezgi:1},go:'P4'}]},

c6:{route:()=>s.partner==='kaan'?(s.f.married&&s.f.told?'c6k1':s.f.kaanSecret?'c6k2':'c6k3'):s.partner==='deniz'?'c6d':'c6n'},
c6k1:{ch:'Bölüm 6 · Sızıntı',age:40,bg:'city',beats:()=>[
 ['n','Dava kapandıktan üç hafta sonra Alen\'in haberi yayımlanıyor: "Yalıdaki Kız Kardeş." İçinde yalnızca senin bildiğin iki ayrıntı var.'],
 ['kaan','Adını hiç yazmadım. Kimse senden şüphelenmez.'],
 ['me','Ben şüpheleniyorum.']],
 c:()=>[
 {t:'Affet, ama işini ondan ayır.',d:{kariyer:-1},f:()=>s.f.forgave=1,go:'c6b',r:[['n','Bir kural koyuyorsun: evde dava yok. Kural tutuyor; ama bazı akşamlar ikiniz de bir şey söylemek üzereyken susuyorsunuz.']]},
 {t:'Boşan.',d:{huzur:-1,bag:-2,kariyer:1},f:()=>{s.f.divorced=1;s.f.married=0},go:'c6b',r:[['n',`Boşanma sakin geçiyor. ${s.f.child?'Ada hafta sonları babasında kalıyor. ':''}Son gün Alen defterini sana veriyor. "Kaynak: H." yazan her sayfayı yırtmış.`]]}]},
c6k2:{ch:'Bölüm 6 · Elif',age:40,bg:'home',beats:()=>[
 {sfx:'door'},
 ['n','Bir pazar kapıya on iki yaşında bir kız geliyor.'],
 ['elif','Merhaba. Ben Elif. Babam burada mı oturuyor?'],
 ['kaan','Sana söyleyecektim.'],
 ['n','Yıllar önce Karaköy\'de gördüğün şeyi hatırlıyorsun: İzmir yazan biniş kartı, yüzük izi. Görmüş ama sormamıştın.']],
 c:()=>[
 {t:'Kapını aç: "İçeri gel, Elif."',d:{bag:2,huzur:-1},f:()=>s.f.elif=1,go:'c6b',r:[['n','Elif ilk akşam tek kelime etmiyor. Gece mutfakta karşılaşıyorsunuz; sabaha kadar konuşuyorsunuz.'],['elif','Sen insanların aklını okuyormuşsun. Benimkini okuma, tamam mı? Ben anlatırım.']]},
 {t:'"Bunu bana nasıl söylemezsin?"',d:{bag:-2},f:()=>s.f.therapy=1,go:'c6b',r:[['n','O gece çok bağırıyorsunuz. Elif yan odada her şeyi duyuyor.'],['n','Bir yıl çift terapisine gidiyorsunuz. Terapist soruyor: "Siz bunu sekiz yıl önce biliyordunuz, değil mi?" Cevap vermiyorsun.']]}]},
c6k3:{ch:'Bölüm 6 · Defter',age:40,bg:'home',beats:()=>[
 ['n','Alen\'le yıllar, sakinleşmiş bir deniz gibi akıyor. Bir yıl dönümünde defterini sana hediye ediyor.'],
 ['kaan','İlk sayfaya bak.'],
 ['n','"Kaynak: H. Bütün iyi hikâyelerimin."']],
 c:()=>[{t:'Devam',d:{bag:1},go:'c6b'}]},
c6d:{ch:'Bölüm 6 · Ayvalık',age:40,bg:'olive',beats:()=>[
 ['n','Sevim Hanım artık Deniz\'i de tanımıyor. Kapıyı açık bırakıp zeytinliğe yürümüş, gece yarısı bulmuşlar.'],
 ['n','Deniz bir akşam masaya bir kat planı koyuyor: Ayvalık\'taki ev, yeniden çizilmiş. Bir odası sana ayrılmış, penceresi denize bakıyor.'],
 ['deniz','Gelir misin?']],
 c:()=>[
 {t:'"Gidelim."',d:{huzur:2,kariyer:-2},f:()=>s.f.ayv=1,go:'c6b',r:[['sevim','Günaydın Gülten.'],['me','Günaydın abla.'],['n','Her sabah. Danışanların az ama hikâyeleri uzun.']]},
 {t:'"Sen git. Hafta sonları gelirim."',d:{bag:-2},f:()=>s.f.dist=1,go:'c6b',r:[['n','Cuma akşamları otobüs, pazar geceleri dönüş. Bir cuma Deniz durakta değil; Sevim Hanım\'ı hastaneye götürmüş.'],['n','O gece durakta, bir köprünün ne kadar uzun olabileceğini düşünüyorsun.']]},
 {t:'"Annen bizimle İstanbul\'a gelsin."',d:{bag:1,huzur:-1},f:()=>s.f.sevim=1,go:'c6b',r:[['n','Sevim Hanım salonun pencere kenarına yerleşiyor. Seni Gülten sanıyor ve sen bunu hiç düzeltmiyorsun.']]}]},
c6n:{ch:'Bölüm 6 · Çakmak',age:40,bg:'office',beats:()=>[
 ['n','Murat emekli oluyor. Veda yemeğinde, herkes gittikten sonra yanına oturuyor.'],
 ['murat','Seni Davranış Analizi Birimi\'nin başına önerdim. Kabul etmezsen kimse kızmaz. Ben hariç.']],
 c:()=>[
 {t:'Kabul et.',d:{kariyer:2,huzur:-1},f:()=>s.f.unit=1,go:'c6b'},
 {t:'"Artık kendi hayatım, Murat."',d:{huzur:2},go:'c6b'}]},
c6b:{route:()=>s.f.later&&!s.f.child?'c6c':'P5'},
c6c:{ch:'Bölüm 6 · Geç gelen soru',age:41,bg:'home',beats:()=>[
 ['n','Kırk bir yaşındasın.'],
 s.partner&&!s.f.divorced?[s.partner,'Hâlâ istiyor musun?']:['n','Bir gece, kimse sormadan, soruyu kendine soruyorsun: hâlâ istiyor musun?']],
 c:()=>[
 {t:'"Evet."',d:{bag:2,huzur:-1},f:()=>{s.f.child=1;s.f.lateChild=1},go:'P5',r:[{ask:{q:'Kırk bir yaşında bir kızın oluyor. Adını ne koyuyorsun?',store:'child',def:'Ada',ph:'Ada'}},['n','Zor bir hamilelik. Ada bir kasım sabahı doğuyor, yedi hafta erken, avuç içi kadar.'],['n','Kuvözün camına parmağını dayıyorsun; o da minicik elini camın öbür yüzüne dayıyor.']]},
 {t:'"Hayır. Artık değil."',d:{huzur:1},f:()=>s.f.noChild=1,go:'P5'}]},

c7:{route:()=>s.f.child?'c7a':'c7n'},
c7a:{ch:'Bölüm 7 · Kütüphane',age:()=>s.f.lateChild?55:48,bg:'home',beats:()=>[
 {sfx:'door'},
 ['n','Cumartesi gecesi, 00:40. Ada on dört yaşında ve anahtarı kilitte yavaşça çeviriyor.'],
 ['ada','Kütüphanedeydim. Sonra Defne\'lerde ders çalıştık. Sorma, tamam mı?'],
 ['n','Yıllardır yaptığın şeyi şimdi kendi mutfağında yapacaksın. Üç ayrıntı seç.'],
 {obs:{taps:3,reveal:1,who:'ada',x:()=>`{bileklik|Bileğinde kâğıttan, turuncu bir bileklik var.} {sac|Saçları ıslak.} {kulak|Normalden yüksek sesle konuşuyor, sanki kulakları çınlıyor.}

Çantasının ağzından {kitap|bir kütüphane kitabı görünüyor; iade tarihi geçen ay geçmiş}. {tel2|Telefonu %3'te.} {gulum|Her zamankinden fazla gülümsüyor.} {ayakk|Beyaz ayakkabıları tozlu.}`}},
 ['n','Biliyorsun. Ada bildiğini bilmiyor. Henüz. Bu sorgu odası değil; ama sen hâlâ sensin.']],
 c:()=>[
 {t:'Kanıtları tek tek say.',d:{bag:-2,sezgi:1},f:()=>s.f.inter=1,go:'P6',r:[['me','Bileklik. İadesi geçmiş kitap. Çınlayan kulaklar. Konserdeydin.'],['ada','Sen benim annem misin, dedektifim mi?'],['n','O gece kazandığın tek şey, haklı olmak.']]},
 {t:'Sadece sor: "Konser nasıldı?"',d:{bag:2},f:()=>s.f.trust=1,go:'P6',r:[['ada','Ne? Sen… nasıl…'],['ada','Tamam. Özür dilerim. Ama anne, en sonda öyle bir şarkı çaldılar ki!'],['n','Sabaha kadar grubun her şarkısını anlatıyor. Bazı kanıtlar mahkemeye değil, sevgiye sunulur.']]},
 {t:'Hiçbir şey söyleme.',d:{huzur:1},f:()=>s.f.silent=1,go:'P6',r:[['me','İyi geceler, canım.'],['n','Üç gün sonra kendisi anlatıyor; sen zaten bildiğini söylemiyorsun. Bu da bir tür sevgi. Belki biraz yalnız bir türü.']]}]},
c7n:{ch:'Bölüm 7 · Nermin\'in defteri',age:48,bg:'home',beats:()=>[
 ['n','Nermin Hoca seksen dört yaşında, uykusunda ölüyor. Sana bir defter bırakmış.'],
 ['nermin','"Gördüklerin değil, görmeyi seçtiklerin seni anlatır."']],
 c:()=>[
 {t:'Ders vermeye başla.',d:{kariyer:1,huzur:1},f:()=>s.f.teach=1,go:'P6'},
 {t:'Bir kitap yaz.',d:{kariyer:2},f:()=>s.f.book=1,go:'P6'},
 {t:'Defteri kapat ve denize git.',d:{huzur:2},go:'P6'}]},

/* açık dünya karşılaşmaları */
e_simit:{ch:'Karaköy · Rıhtım',bg:'cafe',beats:()=>[['simitci','Simit sıcak abla! Bir de çay mı? Martılara verme ama, alışıyorlar.'],['n','Rıhtımda oturup simitini yiyorsun. Bir martı tam önüne konuyor, sana bakıyor.']],
 c:()=>[{t:'Bir parça at.',d:{huzur:1},go:'_world'},{t:'Martıyla göz göze, sabırla bekle.',d:{sezgi:1},go:'_world',r:[['n','Martı sabırsızlanıp gidiyor. Sabrın da bir gözlem olduğunu hatırlıyorsun.']]}]},
e_kedi:{ch:'Kuzguncuk · Sokak',bg:'garden',beats:()=>[['n','Bir merdiven basamağında turuncu bir kedi. Bir gözü yarı kapalı; seni süzüyor.'],['n','Yanına çömeliyorsun. Elini kokluyor, sonra kafasını avucuna dayıyor.']],
 c:()=>[{t:'Onu yanına al.',d:{huzur:1},f:()=>s.f.cat=1,go:'_world',r:[{ask:{q:'Kedinin adını ne koyuyorsun?',store:'cat',def:'Tarçın',ph:'Tarçın'}},{sfx:'chime'},['n','Tarçın kalkıp peşine düşüyor. Artık şehirde yalnız yürümüyorsun.']]},{t:'Sev, sonra yoluna devam et.',d:{huzur:1},go:'_world',r:[['n','Kedi arkandan bakıyor. Belki bir gün yine karşılaşırsınız.']]}]},
e_balik:{ch:'Galata Köprüsü',bg:'city',beats:()=>[['balikci','Kırk yıldır buradayım kızım. Balık yemi görür, oltayı görmez. İnsan da öyle.'],['balikci','Sen oltayı görenlerdensin. Ama dikkat et; bazen yem de gerçektir.']],
 c:()=>[{t:'"Peki hangisi olduğunu nasıl anlarım?"',d:{sezgi:1},go:'_world',r:[['balikci','Acele etmeyerek. Balık aceleden ölür.']]}]},
e_muzik:{ch:'Moda · Sahil',bg:'cafe',beats:()=>[['muzisyen','Bu şarkı İstanbul\'da kaybolan şeyler için. Bir eldiven, bir otobüs bileti, bir aşk.'],['n','Gitarın sesi denizin sesine karışıyor. Bir süre kendini dinlemiyorsun, sadece dinliyorsun.']],
 c:()=>[{t:'Bozuk para bırak ve kal.',d:{huzur:1,bag:1},go:'_world'}]},
e_yankesici:{ch:'Kadıköy · İskele',bg:'ferry',beats:()=>[['n','İskele kalabalık. Önündeki yaşlı kadının çantası açık; yanındaki genç adam fazla yakın duruyor.'],['n','Adamın ceketi kolunun üstünde katlı. Bu sıcakta.']],
 c:()=>[{t:'Kadına seslen: "Teyze, çantanız açık."',d:{sezgi:1,bag:1},go:'_world',r:[['n','Genç adam bir anda kalabalığa karışıyor. Kadın çantasını kapatıp sana dua ediyor.']]},{t:'Bakma, vapuru kaçırma.',d:{huzur:-1},go:'_world',r:[['n','Vapurda bir kadının ağladığını duyuyorsun. Cüzdanı yokmuş.']]}]},
P1:{world:'period',per:1},P2:{world:'period',per:2},P3:{world:'period',per:3},P4:{world:'period',per:4},P5:{world:'period',per:5},P6:{world:'period',per:6},P7:{world:'period',per:7},
end:{special:'end'}
};};
window.STORY={CAST,IT,SUS,MOT,SC};
})();
