// Rehber bölümleri. h: HTML
const tbl=(head,rows)=>`<table><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const GUIDE=[
{id:'nedir',t:'Pedal nedir, ses nereden geçer?',s:'Preamp, DI ve overdrive tek kutuda',h:`
<p>Tone Hammer V2 üç işi birden yapar: basını şekillendiren bir <b>preamp</b>, masaya balanslı sinyal veren bir <b>DI kutusu</b> ve lambalı amfi karakterinde bir <b>overdrive</b>. Üstüne kulaklık çıkışı ve Aux girişi eklenmiş. Devre analogdur; kabin simülasyonu (IR), USB ve hafıza yoktur.</p>
<h3>Sinyal yolu</h3>
<ol class="flow"><li><b>IN</b> bas girer</li><li class="tap"><b>DI Pre</b> XLR burada alınırsa çıplak bas gider</li><li><b>Gain</b> hassasiyet</li><li><b>Drive</b> anahtar açıksa ek kat ve EQ eğrisi</li><li><b>Bass, Mid, Treble</b> EQ</li><li><b>Volume</b> toplam seviye</li><li class="tap"><b>DI Post</b> · <b>OUT</b> · <b>kulaklık</b></li></ol>
<p>Bu sıradan çıkan sonuç: Gain ve Drive'ın bozduğu sesi EQ sonradan şekillendirir. Kirli ses kötü geliyorsa önce Gain/Drive'ı, sonra EQ'yu düzelt. Şema kılavuzdaki açıklamalara göre çizildi; Aguilar ayrıntılı blok şema yayımlamıyor.</p>`},

{id:'kurulum',t:'İlk kurulum, adım adım',s:'Kutudan çıkarıp doğru sese 10 dakika',h:`
<ol class="steps">
<li><b>Her şey kapalıyken bağla.</b> Bas → IN, OUT → amfi ya da XLR → masa. Volume 7:00'de.</li>
<li><b>18 V adaptörü tak.</b> Merkez eksi, 2,1 mm. ENGAGE'e bas, mavi LED yanmalı.</li>
<li><b>Düz başla.</b> Bass, Mid Level, Treble 12:00. Mid Freq 12:00. DRIVE kapalı. Basının EQ'su da düz.</li>
<li><b>Gain'i 12:00'ye al</b> (aktif basta 9:30), Volume'u duyulur seviyeye aç.</li>
<li><b>En sert notanı çal.</b> Ses dağılıyorsa Gain'i yarım saat geri al. Hiç dağılmıyorsa ve cılızsa yarım saat aç.</li>
<li><b>Mid'i bul.</b> Mid Level 3:00, Mid Freq'i baştan sona süpür. Güzel yerde dur, Level'ı 1:00'e indir.</li>
<li><b>Altı ve üstü tamamla.</b> Bass ve Treble'ı yarım saatlik adımlarla.</li>
<li><b>Eşitle.</b> ENGAGE'e basıp bırak; seviye aynı kalana kadar Volume'u düzelt.</li>
<li><b>Drive'ı ekle.</b> DRIVE'a bas, düğmeyi 9:00'dan başlat, aç. Seviye sıçrarsa Volume'la değil önce Gain'le dengele.</li>
<li><b>Fotoğrafını çek</b> ya da bu uygulamada Kaydet'e bas.</li></ol>`},

{id:'gain',t:'Gain, Drive, Volume üçlüsü',s:'Dört karakter bölgesi ve seviye sıçraması',h:`
${tbl(['Gain','Drive','Ne duyarsın'],[['9:00','8:00','Temiz ama ısınmış. Sürekli açık kalabilir.'],['9:00','2:00','Sıkı, sıkışmış kir. Dinamik az, tanım çok.'],['12:00','10:00','Elinle kontrol ettiğin kırılma. Yumuşak çal temiz, bas kirli.'],['2:00','2:00','Eski modelin AGS tonuna denk gelen bölge.'],['3:30','4:00','Yünlü, fuzz\'a yakın.']])}
<h3>Seviye sıçraması</h3>
<p>DRIVE'a basınca ses yükselir. V1'de yaklaşık 16 dB ölçülmüş; V2'yi yan yana deneyen bir kullanıcı aynı ayarda aynı sıçramayı duymuş. Ayrı bir Drive seviye düğmesi olmadığı için yöntem seçmen gerekir:</p>
<ol class="steps"><li><b>Hep açık:</b> Drive 8:00 – 10:00'da sürekli açık. Kiri elinle ve basın volümüyle yönet. En sorunsuzu.</li><li><b>Düşük Drive:</b> Gain 12:30, Drive 8:30. Sıçrama küçülür, kir de azalır.</li><li><b>HX Stomp ile telafi:</b> pedaldan sonra −3 / −6 dB gain bloğunu footswitch'e ata, DRIVE ile birlikte bas.</li></ol>`},

{id:'eq',t:'EQ\'yu kullanmak',s:'Frekans haritası ve bul-kes yöntemi',h:`
<p>12:00 üç bantta da düzdür. Uçlara gitmek ±17 – 18 dB demektir ve bu çok büyüktür: 1:00 bile duyulur bir farktır. Sahne ayarlarının çoğu 10:30 ile 2:00 arasında biter.</p>
${tbl(['Bölge','Ne taşır','Hangi düğme'],[['31 – 60 Hz','B ve E telinin temeli, titreşim','Bass'],['80 – 150 Hz','Gövde; duyulan "bas"','Bass'],['180 – 330 Hz','Sıcaklık ya da uğultu','Mid Freq 7:00 – 8:30'],['385 – 500 Hz','Kutu sesi, çamur','Mid Freq 9:00 – 10:30'],['550 – 700 Hz','Growl, nota kimliği','Mid Freq 11:30 – 1:30'],['750 Hz – 1 kHz','Netlik, hırlama','Mid Freq 2:30 – 5:00'],['1,5 – 3 kHz','Tık, tel; slap sertliği','Pedalda doğrudan yok; Drive kısar, Treble eteği etkiler'],['4 kHz +','Parlaklık, perde sesi, hışırtı','Treble']])}
<h3>Dört kural</h3>
<ul><li><b>Önce kes, sonra aç.</b> Boğuk ses için tiz açmak yerine 385 Hz'i kes.</li><li><b>Tek başına değil grupla ayarla.</b> Evde güzel gelen scoop sahnede kaybolur.</li><li><b>Üç EQ birden çalışmasın.</b> Bas, pedal, amfi. Birini seç, diğerlerini düz bırak.</li><li><b>Her değişiklikten sonra Volume'u eşitle.</b> Yüksek olan hep daha iyi sanılır.</li></ul>`},

{id:'midtablo',t:'Mid Freq saat tablosu',s:'Düğme hangi saatte kaç Hz?',h:`
<p>Pedalın üzerinde frekans yazmaz. Bu değerleri Aguilar bir kullanıcının sorusuna vermiş (ilk model için; aralık V2'de aynıdır). Aradakiler hesapla dolduruldu, hepsi yaklaşıktır.</p>
<div id="midbars" class="bars"></div>`},

{id:'drive',t:'Drive devresi ve AGS',s:'Neden açınca ton da değişiyor?',h:`
<p>Eski modelde AGS (Adaptive Gain Shaping) adlı tek bir açma-kapama anahtarı vardı. Aguilar onu iki parçalı anlatıyor: ek bir gain katı ve altı-üstü yuvarlayıp ortayı açan bir filtre. V2'de aynı fikrin miktarı <b>Drive</b> düğmesine bağlandı.</p>
<ul><li><b>Altı sıkılaştırır:</b> kirli ses çamura dönmez.</li><li><b>Tizi yuvarlar:</b> V1'de yapılan bir ölçümde 3 kHz'ten sonra düşüş başlıyor, 10 kHz'te çok belirgin. Bu, tweeter'sız bir kabini andırır; amfisiz DI'da işe yarar.</li><li><b>Ortayı odaklar:</b> bu yüzden EQ düzken nazal gelebilir.</li></ul>
<h3>Drive açıkken EQ farklı davranır</h3>
<ul><li>Treble, parlaklıktan çok 2 – 3 kHz dişini getirir.</li><li>Bass'ı açtığında alt daha toplu büyür.</li><li>Mid Level'ı 10:30 – 11:00'e çekmek nazallığı alır.</li></ul>`},

{id:'di',t:'DI ve ses masası',s:'Pre mi Post mu, sesçiye ne denir',h:`
${tbl(['','Pre','Post'],[['Masaya giden','Çıplak bas','Senin tonun'],['Volume etkiler mi?','Hayır','Evet'],['Ne zaman','Ton salonda kurulacak, re-amp kaydı','Amfisiz sahne, kulak içi, ton pedalda']])}
<h3>Sesçiye söyleyeceklerin</h3>
<ul class="say"><li>"DI Post, tonum pedalda. EQ'yu düz başlatır mısın?"</li><li>"Çıkış mikrofondan yüksek, gerekirse pad aç."</li><li>"48 volta ihtiyacım yok."</li><li>"Bas kanalını ikiye böl; biri salon, biri benim kulak içi."</li></ul>
<h3>Uğultu varsa</h3><p>Sırayla: LIFT'e bas → olmadıysa amfiyi ve masayı aynı priz hattına al → olmadıysa adaptörü değiştir. Prizin toprağını asla iptal etme.</p>`},

{id:'kulaklik',t:'Kulaklık ve Aux ile çalışma',s:'Gece sessiz pratik',h:`
<ol class="steps"><li>Volume 7:00, MIX ortada.</li><li>Telefon → USB-C / 3,5 mm dönüştürücü → AUX IN. Telefon sesi %75.</li><li>Kulaklığı tak, Volume'u yavaşça aç; önce bası, sonra MIX ile parçayı oturt.</li><li>Uzun çalışmada seviyeyi düşük tut; kulak yoruluyorsa Treble'ı değil toplam sesi kıs.</li></ol>
<h3>Bilmen gerekenler</h3>
<ul><li>Çıkış mono toplanır; kullanıcılar bunun Aguilar'a göre tasarım gereği olduğunu yazıyor.</li><li>Kulaklık takılıyken ENGAGE kapalı olsa da preamp duyulur.</li><li>Kabin simülasyonu yoktur. Slap ve Drive kulaklıkta çiğ gelirse Drive'ı 8:00'de açık tut, Treble 11:00. HX Stomp üzerinden IR ile dinlemek daha gerçekçidir.</li></ul>`},

{id:'guc',t:'Güç ve adaptör',s:'18 V, merkez eksi, 36 mA',h:`
${tbl(['Özellik','Değer'],[['Gerilim','18 V DC (Aguilar desteği 18 – 20 V diyor)'],['Tüketim','36 mA'],['Fiş','2,1 mm, merkez eksi (−)'],['Pil / phantom','V2\'de resmî olarak yok']])}
<p class="warn"><b>Aynı panoda iki farklı gerilim var.</b> HX Stomp 9 V (3 A) ile, Tone Hammer 18 V ile çalışır. HX Stomp'un jakı 2,5 mm olduğu için karışma ihtimali az ama Zoom B3 gibi 9 V pedallar 2,1 mm kullanır ve Tone Hammer'ın 18 V fişi onlara girer. Fişleri renkli bantla işaretle.</p>
<ul><li>Çok çıkışlı besleme alıyorsan izole ve 18 V'a ayarlanabilen çıkışı olan bir model seç.</li><li>Ucuz anahtarlamalı adaptör tiz bir vızıltı ekleyebilir. Şüphelenirsen başka adaptörle dene.</li><li>Yedek adaptör taşı: pil ve phantom olmadığı için adaptör giderse pedal da gider.</li></ul>`},

{id:'zincir',t:'Pedal sırası',s:'Neyin önüne, neyin arkasına',h:`
<ol class="flow"><li><b>Tuner</b> en başta, mute için</li><li><b>Kompresör</b> Drive'a eşit sinyal gönderir</li><li><b>Octaver, envelope filter</b> temiz sinyal ister</li><li><b>Fuzz / ek overdrive</b></li><li class="tap"><b>Tone Hammer V2</b> hepsini toparlar</li><li><b>Chorus, flanger</b></li><li><b>Delay, reverb</b></li><li><b>Kabin / IR</b> en sonda</li></ol>
<p>Kompresörü pedaldan sonra koyarsan Drive'ın dinamiği azalır ama DI seviyesi sabitlenir. XLR'ı doğrudan pedaldan veriyorsan arkasındaki efektlerin <b>masaya gitmediğini</b> unutma.</p>`},

{id:'kayit',t:'Stüdyo ve ev kaydı',s:'İki kanal kayıt numarası',h:`
<p>XLR ile ¼" çıkış aynı anda çalışır. Bu, tek geçişte iki iz almanı sağlar:</p>
<ol class="flow"><li><b>XLR, Pre konumunda</b> → ses kartı kanal 1: temiz, sonradan re-amp edilebilir</li><li><b>OUT ¼"</b> → ses kartı kanal 2 (line): pedalın tonu</li></ol>
<ul><li>İki izi karıştırırken fazı kontrol et: mono dinle, altta incelme varsa birini ters çevir.</li><li>Kayıt seviyesi en sert notada −12 dBFS civarı olsun.</li><li>Kayıtta sahneden az EQ kullan; Drive ise genelde sahneden biraz fazla olabilir.</li><li>Çıkışı DI'dan alıyorsan bir kabin IR'ı ya da 5 kHz üstünü yuvarlayan bir filtre sesi gerçekçi yapar.</li></ul>`},

{id:'v1v2',t:'V1 ile V2 farkı',s:'İnternetteki ayarları çevirirken lazım',h:`
${tbl(['','V1','V2'],[['Drive','AGS: aç / kapa','DRIVE anahtarı + ayrı düğme'],['Besleme','2×9 V pil, phantom, 18 V','Yalnız 18 V'],['Kulaklık / Aux','Yok','Var, MIX düğmesiyle'],['XLR yeri','Arka kenarda','Sol yanda'],['Tüketim','7 mA','36 mA'],['EQ','Aynı aralıklar','Aynı aralıklar'],['Ağırlık (kullanıcı tartısı)','≈ 875 g','≈ 395 g'],['Son düğmenin adı','Master','Volume']])}
<p><b>V1 ayarını V2'ye çevirme:</b> "AGS on, Gain 9:00" gördüğünde Gain 9:30, Drive 10:00'dan başla. "AGS on, Gain 12:00 ve üstü" için Gain ve Drive'ı birlikte 1:00 – 2:00'ye al. "AGS off" ise DRIVE kapalı, diğerleri aynı.</p>`},

{id:'teknik',t:'Teknik veriler',s:'Tek sayfada bütün sayılar',h:`
${tbl(['Özellik','Değer'],[['Treble','±18 dB @ 4 kHz'],['Bass','±18 dB @ 40 Hz'],['Mid','±17 dB, 180 Hz – 1 kHz'],['Giriş empedansı','1 MΩ'],['Çıkış empedansı','1 kΩ'],['XLR','Balanslı, nominal −14 dBu'],['Girişler','¼" IN, ⅛" AUX'],['Çıkışlar','¼" OUT, XLR, ⅛" kulaklık'],['Besleme','18 V DC, 36 mA, merkez (−), 2,1 mm'],['Boyut (Aguilar)','14 × 10,2 × 3,8 cm'],['Boyut (kullanıcı ölçümü)','≈ 11,4 × 8,9 cm'],['Garanti','İlk sahibine 3 yıl; yetkili satıcı faturası ister']])}
<p>Boyut kaynakları çelişiyor. Pano ya da stant ölçüsü verirken kendi pedalını kumpasla ölç; jaklar ve yandaki XLR fişi için pay bırak.</p>`},

{id:'bakim',t:'Bakım ve taşıma',s:'Uzun ömür için',h:`
<ul><li>Potlar cızırdarsa pedal kapalıyken uçtan uca 20 – 30 kez çevir. Geçmezse kontak temizleyici ince uçla, az miktarda.</li><li>Jak ve XLR'ı çekerken kablodan değil fişten tut.</li><li>Hafif olduğu için serbest dururken kablo onu kaydırır; velcro ile panoya sabitle.</li><li>Yüzeyi hafif nemli bezle sil. Alkol ve solvent baskıyı alabilir.</li><li>Taşırken küçük Drive ve MIX düğmelerinin üzerine ağırlık gelmesin.</li><li>Garanti sürerken içini açma. ABD dışında muhatabın yetkili distribütördür.</li></ul>`},

{id:'sozluk',t:'Sözlük',s:'Sahnede duyacağın terimler',h:`
<dl><dt>Headroom</dt><dd>Kırılmadan önce kalan pay. 18 V besleme bunun için.</dd><dt>Unity gain</dt><dd>Pedal açık ve kapalıyken aynı seviye.</dd><dt>Scoop</dt><dd>Ortanın kesilmesi.</dd><dt>Growl</dt><dd>500 – 800 Hz'in hırlaması.</dd><dt>Clank</dt><dd>Telin perdeye vurma sesi, 1 kHz ve üstü.</dd><dt>Saturation</dt><dd>Yumuşak bozulma; armonik ekler, sıkıştırır.</dd><dt>DI</dt><dd>Direct Injection: enstrümanı masaya uygun balanslı sinyale çevirme.</dd><dt>FOH</dt><dd>Salon ses sistemi ve onu yöneten masa.</dd><dt>HPF</dt><dd>Alt frekans kesici. Pedalda yok, masada ya da HX Stomp'ta var.</dd><dt>IR</dt><dd>Kabin sesinin dijital kopyası. V2 pedalda yok.</dd><dt>Re-amp</dt><dd>Temiz kaydı sonradan amfi ya da pedaldan geçirme.</dd><dt>AGS</dt><dd>Eski modelin sabit Drive devresi.</dd></dl>`},

{id:'kaynak',t:'Kaynaklar ve güvenilirlik',s:'Hangi bilgi nereden',h:`
<ul><li><b>Resmî:</b> Aguilar Tone Hammer Preamp Owner's Manual v1.1, Aguilar ürün sayfası ve SSS. Frekanslar, dB aralıkları, empedans, güç, DI Pre/Post, garanti buradan.</li><li><b>Kullanıcı raporu:</b> TalkBass V2 başlığı, Tone Hammer DI başlığı, "Post your Tone Hammer settings", BassChat, The Dirt Journal ölçümü. Bypass davranışı, mono kulaklık, seviye sıçraması, saat-Hz tablosu buradan.</li><li><b>Öneri:</b> Sound sayfasındaki ayarlar, sanatçıların kendi pedal ayarları değildir. Bilinen bas, tel, teknik ve amfi bilgisinden yola çıkarak bu pedalla o yöne gitmek için hazırlandı. "Topluluk" etiketli olanlar kullanıcıların V1 için paylaştığı ayarlardan V2'ye uyarlandı.</li><li><b>Dinle düğmesi:</b> yapay bir bas sesi ve basitleştirilmiş EQ/drive hesabıdır. Yönü duyman için var; gerçek pedalın kaydı değildir.</li></ul><p>Bu, kişisel kullanım için hazırlanmış bir kılavuzdur; Aguilar'ın resmî uygulaması değildir. Garanti ve güvenlik konusunda kutudaki kılavuz geçerlidir.</p>
<p class="links"><a href="https://aguilaramp.com/products/tone-hammer-preamp">Aguilar ürün sayfası</a> <a href="https://aguilaramp.com/pages/manuals">Aguilar kılavuzlar</a> <a href="https://aguilaramp.com/pages/faqs">Aguilar SSS</a> <a href="https://www.talkbass.com/threads/new-aguilar-tone-hammer-preamp-pedal.1662222/">TalkBass V2 başlığı</a></p>`}
];

const SCEN=[
{id:'foh',t:'Amfisiz sahne + kulak içi',s:'En sade ve en tutarlı düzen',n:['Bas','Tone Hammer IN','XLR · Post','Masa','Salon + kendi kulak içi kanalın'],
 d:['Volume 12:00\'ye yakın, soundcheck\'ten sonra sabit.','LIFT basılı değil; uğultu olursa bas.','Behringer P2\'ye masadan gelen aux hattı girer; pedalın kulaklık çıkışını sahnede monitör olarak kullanma.','Drive 8:00 – 9:00\'da hep açık kalırsa DI daha az çiğ gelir.']},
{id:'hxon',t:'HX Stomp önde, Tone Hammer sonda',s:'Senin panon için ilk öneri',n:['Bas','HX Stomp + FS-1','Tone Hammer IN','XLR · Post','Masa'],
 d:['HX\'te: kompresör, octaver, filter, hafif chorus. FS-1 ile aç-kapa.','HX\'te amfi ve kabin bloğu kapalı; amfi görevi Tone Hammer\'da.','HX çıkışını Global Settings\'te Instrument seviyesine al, yoksa Tone Hammer\'ın girişi erken kırılır.','Artısı: masaya tek kablo, son söz Tone Hammer\'ın.','Eksisi: delay ve reverb Drive\'ın önünde kalır. Drive açıkken bunları kısa tut.']},
{id:'hxson',t:'Tone Hammer önde, HX Stomp sonda',s:'Kabin simülasyonu ve geniş efektler için',n:['Bas','Tone Hammer IN','OUT ¼"','HX Stomp','Masa'],
 d:['HX\'te sıra: gain dengesi → chorus/delay → kabin IR → HPF 35 Hz.','HX giriş seviyesini Line\'a al ya da Tone Hammer Volume\'unu 11:00 altında tut.','DRIVE\'a bastığında HX\'te −3/−6 dB gain bloğunu da aç; seviye sıçraması kaybolur.','XLR Pre\'yi ayrıca masaya verirsen yedek temiz kanal olur.']},
{id:'hxloop',t:'Tone Hammer, HX Stomp\'un FX Loop\'unda',s:'Şarkıya göre yer değiştiren pedal',n:['Bas','HX Stomp IN','HX Send','Tone Hammer','HX Return','Masa'],
 d:['HX\'te FX Loop bloğunu istediğin yere koy; her preset\'te sırası farklı olabilir.','Pedalı preset ile devreye alıp çıkarırsın; Tone Hammer hep açık durur.','Loop bloğunda Return seviyesini preset başına ayarla: Drive sıçraması burada çözülür.','Bu düzende Tone Hammer\'ın XLR\'ını kullanma; masaya HX\'ten çık.']},
{id:'amp',t:'Amfi + salon',s:'Sahnede kabin, salona DI',n:['Bas','Tone Hammer','OUT → Amfi FX Return','XLR → Masa'],
 d:['FX Return varsa amfinin preamp\'ini atlarsın, ton tamamen pedaldan gelir. Yoksa normal girişe gir ve amfi EQ\'sunu düz al.','Salon tonu bozulmasın diye amfi sesini amfinin Master\'ından değiştir, pedalın Volume\'undan değil.','Drummer yanındaki kabinde Bass\'ı değil 400 – 600 Hz\'i aç.']},
{id:'power',t:'Tek başına preamp',s:'Power amp ya da aktif kabin',n:['Bas','Tone Hammer','OUT','Power amp / aktif kabin'],
 d:['Aguilar ¼" çıkışın power amp sürebileceğini yazıyor.','Volume 7:00\'de başla; power amp kazancı tamken pedalın küçük hareketi büyük ses demektir.','Aktif PA kabininde Treble 11:00 ya da Drive 8:00 açık.']},
{id:'ev',t:'Evde sessiz',s:'Kulaklık + telefon',n:['Bas','Tone Hammer','Kulaklık'],
 d:['Telefon AUX IN\'e. Denge MIX\'te, seviye Volume\'da.','OUT\'a bir şey takılı olması gerekmez.','Aktif bas kablosunu çalışma bitince çek.']},
{id:'kay',t:'Bilgisayara kayıt',s:'Temiz + işlenmiş iki iz',n:['Bas','Tone Hammer','XLR Pre → kanal 1','OUT ¼" → kanal 2'],
 d:['Kanal 1 mikrofon girişi, 48 V kapalı. Kanal 2 line.','İki izi mono dinleyip faz kontrolü yap.','Tek giriş varsa XLR Post yeter.']}
];

const CHECK=['Adaptör 18 V fişi takılı, mavi LED yanıyor','Volume 7:00, masa kanalı mute','XLR takılı, PRE/POST konumu doğrulandı','48 V kapalı','Basın pili ve EQ\'su kontrol edildi','Basa göre Gain ayarlandı','En sert nota ve pop çalındı, masada kırpma yok','DRIVE aç-kapa: seviye farkı kabul edilebilir','Grupla bir nakarat çalındı; Mid salona göre düzeltildi','Kulak içi kanalın ayrı, limiter açık','Ayar kaydedildi, Volume\'a bir daha dokunma'];

const FIX=[
['Boğuk, battaniye altında','Mid Freq 9:00, Mid Level 10:30. Sonra gerekirse Treble 12:30.',{midfreq:9,midlevel:10.5}],
['Salon uğulduyor','Bass 11:00, Mid Freq 7:30, Mid Level 11:00.',{bass:11,midfreq:7.5,midlevel:11}],
['Kendimi duymuyorum','Volume yerine Mid Freq 1:00 – 3:00, Mid Level 1:30.',{midfreq:14,midlevel:13.5}],
['Burundan geliyor','Drive açıksa Mid Freq 12:30, Mid Level 10:45.',{midfreq:12.5,midlevel:10.75}],
['Slap kulağı tırmalıyor','Treble 11:00, Mid Freq 5:00, Mid Level 11:00.',{treble:11,midfreq:17,midlevel:11}],
['Cılız, altı yok','Bass 12:45, Mid Freq 8:00, Mid Level 12:45.',{bass:12.75,midfreq:8,midlevel:12.75}],
['Notalar birbirine giriyor','Bass 11:00, Mid Freq 3:00, Mid Level 1:00.',{bass:11,midfreq:15,midlevel:13}],
['Kick ile çarpışıyor','Bass 11:15; yerini Mid Freq 8:30, Mid Level 1:00 ile al.',{bass:11.25,midfreq:8.5,midlevel:13}],
['Hışırtı var','Treble 11:15, Gain yarım saat geri. Atağı Mid Freq 5:00 ile ver.',{treble:11.25,midfreq:17,midlevel:12.75}]
];

const TROUBLE=[
['Hiç ses yok, LED de yanmıyor',['Adaptör 18 V mu, merkez eksi mi? Üzerindeki yazıya bak.','Fiş tam oturuyor mu? 2,1 mm yerine 2,5 mm uç gevşek kalır.','Başka prizde ve başka adaptörle dene.','V2 pil ve phantom ile çalışmaz; masadan 48 V açmak çözüm değildir.']],
['LED yanıyor ama ses yok',['Volume 7:00\'de mi?','Kablo IN ile OUT arasında ters mi? Önden bakınca IN sağda, OUT solda.','Basın volümü ve pili.','Pedalı aradan çıkarıp bası doğrudan bağla; ses gelirse kabloları tek tek değiştir.']],
['XLR\'da uğultu (mmmm)',['LIFT\'e bas.','Amfi ve masa aynı prizden beslensin.','XLR kablosunu güç kablolarının üzerinden geçirme.']],
['İnce tiz vızıltı',['Adaptör kaynaklıdır; izole çıkışlı besleme dene.','Telefon şarjda ve AUX\'a bağlıysa şarjı çek.','Pasif J-basta tek manyetik açıksa ikisini de aç.','Treble ve Gain\'i kontrol et; mevcut gürültüyü büyütürler.']],
['DRIVE\'a basınca ses patlıyor',['Drive düğmesini 8:30\'a indir, tekrar aç.','Gain\'i biraz kıs.','Ayrıntılı üç yöntem: Rehber › Gain, Drive, Volume üçlüsü.']],
['DRIVE\'a basıyorum, fark yok',['Mavi LED yanıyor mu? ENGAGE kapalıyken ¼" çıkışta Drive duyulmaz.','Drive düğmesi 7:00\'de olabilir.','Masadan dinliyorsan DI Pre\'dedir; Post\'a al.']],
['Mid Freq\'i çeviriyorum, hiçbir şey olmuyor',['Mid Level 12:00\'dedir. 2:00\'ye al, tekrar çevir.']],
['Masadaki ses pedal ayarımı yansıtmıyor',['DI Pre\'dedir. PRE/POST butonuna bas (önce kanalı mute ettir).']],
['ENGAGE\'i kapattım, kulaklıkta ses değişmedi',['Tasarım gereği: kulaklık yolu preamp\'ten sonra alınır.']],
['Kulaklıkta ses az',['MIX\'i ortaya, sonra diğer uca çevir.','Volume\'u aç; ayrı kulaklık volümü yoktur.','Yüksek empedanslı kulaklık yerine kulak içi dene ya da araya kulaklık amfisi koy.']],
['Müzik tek kanal / mono',['Normaldir, çıkış mono toplanır.']],
['Masa kanalı kırpıyor',['Kanalda pad aç, gain\'i düşür.','Post\'taysa Volume\'u kıs.']],
['HX Stomp girişinde dijital çatırtı',['HX Global Settings\'te giriş seviyesini Line yap.','Tone Hammer Volume\'unu 10:30\'a al, seviyeyi HX\'te geri ver.']],
['Aktif basta hırıltı ya da erken kırılma',['Basın pili bitiyor olabilir; önce yeni pil.','Basın volümü %80, pedal Gain 9:00.']],
['Bypass\'ta ses inceliyor ya da seviye düşüyor',['Unity ayarı yapılmamış: Volume\'u ENGAGE açık/kapalı eşitlenene kadar değiştir.']]
];
