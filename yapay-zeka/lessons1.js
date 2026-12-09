// YZ Akademi — ders içeriği (Bölüm 1: Modül 1-5)
// Blok türleri: p (paragraf), h (ara başlık), tip (ipucu), warn (dikkat), bad (zayıf örnek), good (güçlü örnek), list (madde listesi), try (kopyalanabilir alıştırma prompt'u)
var MODULES = [
{
  id: "m1", icon: "🧠", t: "Temeller", d: "Dil modeli nasıl çalışır, nerede güçlü, nerede yanılır?",
  lessons: [
  {
    id: "m1l1", t: "Dil modeli aslında ne yapar?", min: 5,
    b: [
      ["p", `Claude, ChatGPT ve Gemini gibi araçların kalbinde **büyük dil modeli** (LLM) vardır. Model, devasa miktarda metinle eğitilmiş ve temelde tek bir şeyi çok iyi yapmayı öğrenmiştir: **verilen metnin devamında en uygun sonraki parçayı tahmin etmek.** Bu tahmin binlerce kez art arda yapılınca cümleler, raporlar, kodlar ortaya çıkar.`],
      ["p", `Eğitimden sonra model, yardımsever ve güvenli davranması için ayrıca insan geri bildirimiyle ince ayardan geçer. Bu yüzden sadece "metin tamamlayan" bir şey gibi değil, talimat takip eden bir asistan gibi davranır.`],
      ["h", `Bunun pratikteki üç sonucu`],
      ["list", [
        `**Akıcılık doğruluk demek değildir.** Model her zaman akıcı yazar; ama akıcı bir cümle yanlış bir bilgi taşıyabilir.`,
        `**Varsayılan olarak "bakmaz", üretir.** Web araması ya da dosya verilmediyse cevabı eğitimde öğrendiklerinden üretir. Güncel fiyatlar, yeni mevzuat, dünkü haberler bu bilgide olmayabilir.`,
        `**Ne kadar iyi bağlam, o kadar iyi tahmin.** Ona verdiğin her bilgi, olasılıkları senin istediğin cevaba doğru kaydırır. Prompt yazmanın özü budur.`
      ]],
      ["h", `Güçlü olduğu alanlar`],
      ["list", [`Metin yazma, düzenleme, ton değiştirme, çeviri`, `Yapı kurma: taslak, şablon, tablo, karşılaştırma matrisi`, `Uzun belgeleri okuma, özetleme, içinden bilgi çıkarma`, `Akıl yürütme, seçenek üretme, karşı argüman bulma`, `Kod yazma ve kodla hesap yapma`]],
      ["h", `Dikkat isteyen alanlar`],
      ["list", [`Kesin sayılar, tarihler, kanun madde numaraları, kaynak/atıf`, `Kafadan uzun hesap (kod çalıştırarak yaptırmak çok daha güvenilir)`, `Çok niş ya da çok yeni bilgiler`, `Senin şirketine özel bilgiler — sen vermedikçe bilemez`]],
      ["tip", `Zihinsel model: Karşında dünyayı çok iyi okumuş ama **senin şirketin, projen ve tercihlerin hakkında hiçbir şey bilmeyen** parlak bir uzman var. Ne kadar iyi brifing verirsen o kadar iyi iş çıkarır.`]
    ],
    q: [
      { q: "Dil modeli web araması kapalıyken bir soruya nasıl cevap verir?", o: ["İnternetten anlık bilgi çeker", "Eğitimde öğrendiklerine dayanarak cevabı üretir", "Şirket veritabanına bakar"], a: 1, e: "Arama ya da dosya verilmediyse model cevabı eğitim bilgisinden üretir; bu yüzden güncel bilgilerde yanılabilir." },
      { q: "Aşağıdakilerden hangisi modelin en riskli olduğu alandır?", o: ["Bir e-postanın tonunu yumuşatmak", "Bir kanunun madde numarasını ezberden söylemek", "Bir metni maddelere ayırmak"], a: 1, e: "Kesin sayılar, madde numaraları ve atıflar halüsinasyonun en sık görüldüğü alanlardır." }
    ]
  },
  {
    id: "m1l2", t: "Token ve bağlam penceresi", min: 5,
    b: [
      ["p", `Model metni kelime kelime değil **token** denen parçalar halinde işler. Bir token kabaca bir kelime parçasıdır. Türkçe eklemeli bir dil olduğu için ("sözleşmelerimizdeki") bir kelime birkaç token tutabilir; aynı içerik Türkçede İngilizceye göre genelde daha fazla token eder.`],
      ["h", `Bağlam penceresi = çalışma belleği`],
      ["p", `Modelin bir anda "görebildiği" her şey bağlam penceresidir: senin mesajların, onun cevapları, yüklediğin dosyalar, proje talimatları. Bugünkü modellerde bu pencere çok büyüktür (yüzlerce sayfa), ama sonsuz değildir.`],
      ["list", [
        `**Sohbetler arası hafıza yoktur** — hafıza özelliği ya da proje kullanmıyorsan yeni sohbet sıfırdan başlar.`,
        `**Çok uzun sohbetlerde** baştaki ayrıntılar daha az dikkate alınabilir, yanlış bir yön sohbete "yapışabilir".`,
        `**Pencere dolarsa** eski kısımlar özetlenir veya düşer.`
      ]],
      ["h", `Pratik kurallar`],
      ["list", [
        `Uzun belgelerde **belgeyi önce, soruyu en sona** koy. Modeller bu düzende daha iyi sonuç verir.`,
        `Kritik bir kısıtı (ör. "tüm tutarlar KDV hariç") uzun bir talimatın sonunda **bir kez daha** hatırlat.`,
        `Konu değiştiğinde **yeni sohbet** aç. Eski konunun kırıntıları yeni işi bulandırır.`,
        `Sürekli tekrar ettiğin bilgileri (rolün, şirket bağlamı, format tercihlerin) **proje talimatına** taşı.`
      ]],
      ["tip", `Bir sohbet uzayıp cevaplar bozulmaya başladıysa: "Bu sohbetin tüm kararlarını ve güncel durumunu, yeni bir sohbete yapıştırabileceğim bir devir özeti olarak yaz" de ve yeni sohbette o özetle devam et.`]
    ],
    q: [
      { q: "100 sayfalık bir şartname hakkında soru sorarken en iyi düzen hangisidir?", o: ["Önce soru, sonra belge", "Önce belge, en sonda soru", "Fark etmez"], a: 1, e: "Uzun içerikte belgeyi başa, soruyu ve talimatı sona koymak sonuç kalitesini artırır." },
      { q: "Yeni bir sohbet açtığında model önceki sohbeti hatırlar mı?", o: ["Her zaman hatırlar", "Hafıza/proje gibi bir özellik devrede değilse hatırlamaz", "Sadece son 3 sohbeti hatırlar"], a: 1, e: "Bağlam penceresi sohbete özeldir; sohbetler arası süreklilik hafıza ya da proje özellikleriyle sağlanır." }
    ]
  },
  {
    id: "m1l3", t: "Halüsinasyon: kendinden emin yanılmak", min: 6,
    b: [
      ["p", `**Halüsinasyon**, modelin gerçek olmayan bir bilgiyi gerçekmiş gibi, akıcı ve emin bir dille üretmesidir. Model "bilmiyorum" demek yerine olası görünen bir cevap üretmeye eğilimlidir, çünkü temel işi olası metni üretmektir.`],
      ["h", `En riskli bölgeler`],
      ["list", [`Kaynak, makale, mahkeme kararı ve kanun maddesi atıfları`, `Belirli bir firmanın ciro, çalışan sayısı, sertifika bilgileri`, `Güncel fiyatlar, kurlar, endeksler`, `Az bilinen kişi, ürün ve model numaraları`, `Uzun bir belgede "şu madde ne diyor" sorusuna ezberden verilen cevap`]],
      ["h", `Halüsinasyonu azaltan teknikler`],
      ["list", [
        `**Bilmemeye izin ver:** "Emin olmadığın yerde tahmin yürütme, 'bilmiyorum' de veya varsayım olduğunu belirt."`,
        `**Önce alıntı, sonra yorum:** "Cevabından önce belgeden ilgili cümleleri birebir alıntıla; alıntı bulamazsan söyle."`,
        `**Kaynak iste ve kontrol et:** Web aramasını aç; verilen bağlantıları gerçekten aç.`,
        `**Güven seviyesi iste:** "Her iddianın yanına yüksek/orta/düşük güven yaz."`,
        `**Hesabı kodla yaptır:** "Bu hesabı kod çalıştırarak yap ve formülü göster."`
      ]],
      ["bad", `ARTEK firmasının 2025 cirosu ve ISO sertifikaları nelerdir?`],
      ["good", `ARTEK firmasının cirosunu ve ISO sertifikalarını web'de ara. Yalnızca bulduğun kaynaklara dayan, her bilginin yanına kaynağını ve tarihini yaz. Bulamadığın bilgi için "bulunamadı" yaz, tahmin yürütme.`],
      ["warn", `Kural: Bir bilgi bir karar, sözleşme ya da yönetime giden bir rapora girecekse, **birincil kaynaktan doğrulanmadan kullanılmaz.**`]
    ],
    q: [
      { q: "Halüsinasyonu azaltmanın en etkili yollarından biri hangisidir?", o: ["Daha kısa prompt yazmak", "Modele 'bilmiyorum' deme izni vermek ve kaynak istemek", "Aynı soruyu büyük harflerle sormak"], a: 1, e: "Bilmemeye izin vermek ve kaynağa/alıntıya dayandırmak, uydurma cevap olasılığını belirgin şekilde düşürür." },
      { q: "Model sana bir Yargıtay kararı numarası verdi. Ne yapmalısın?", o: ["Doğrudan dilekçeye eklemek", "Resmi kaynaktan doğrulamak", "Modele 'emin misin' diye sorup cevabına güvenmek"], a: 1, e: "Atıflar en riskli alandır. Modelin kendi onayı doğrulama değildir; birincil kaynağa bakılmalı." }
    ]
  },
  {
    id: "m1l4", t: "Model seçimi ve düşünme modu", min: 4,
    b: [
      ["p", `Yapay zeka araçları genelde birden fazla model sunar. Claude'da bunlar farklı boyut ve hızdaki model aileleridir: daha büyük modeller karmaşık analiz, uzun belge ve zor akıl yürütmede güçlüdür; daha küçük modeller hızlı ve basit işlerde idealdir.`],
      ["h", `Hangi iş, hangi model?`],
      ["list", [
        `**Hızlı model:** e-posta düzeltme, kısa çeviri, basit özet, format dönüştürme`,
        `**Dengeli model:** günlük işlerin çoğu, rapor taslağı, tablo hazırlama`,
        `**En güçlü model:** sözleşme risk analizi, çok kriterli teklif değerlendirmesi, strateji, uygulama geliştirme`
      ]],
      ["h", `Genişletilmiş düşünme`],
      ["p", `Bazı modellerde **düşünme modu** vardır: model cevap vermeden önce problemi kendi içinde adım adım işler. Çok adımlı hesaplarda, birbiriyle çelişen kriterlerin dengelenmesinde ve karmaşık planlamada belirgin fark yaratır. Bedeli: cevap biraz daha geç gelir.`],
      ["tip", `Pratik kural: Cevap ilk denemede yüzeysel geliyorsa önce prompt'u zenginleştir; hâlâ yetmiyorsa daha güçlü modele veya düşünme moduna geç.`]
    ],
    q: [
      { q: "Üç teklifi 12 kritere göre ağırlıklı puanlayıp risk analizi yapacaksın. En uygun seçim?", o: ["En hızlı model", "Güçlü model, mümkünse düşünme modu açık", "Model seçimi sonucu etkilemez"], a: 1, e: "Çok kriterli, çok adımlı analizlerde güçlü model ve düşünme modu kaliteyi belirgin şekilde artırır." }
    ]
  },
  {
    id: "m1l5", t: "Doğru zihinsel model: sen yöneticisin", min: 4,
    b: [
      ["p", `Yapay zekayı en iyi kullananlar onu bir arama motoru gibi değil, **iş devrettikleri yetenekli bir ekip arkadaşı** gibi kullanır. İyi prompt yazmak aslında iyi iş devretmektir.`],
      ["h", `İyi bir yönetici iş verirken ne yapar?`],
      ["list", [`İşin **amacını** ve neden önemli olduğunu anlatır`, `Gerekli **arka planı** ve dokümanları verir`, `**Beklenen çıktıyı** tarif eder (biçim, uzunluk, kime gidecek)`, `**Sınırları** söyler (bütçe, süre, yapılmaması gerekenler)`, `İlk taslağa **somut geri bildirim** verir`]],
      ["p", `Bu beşini yaptığında sonuç dramatik şekilde iyileşir. Yapmadığında, model boşlukları "ortalama" varsayımlarla doldurur ve sana jenerik bir cevap verir.`],
      ["h", `Sen ne kadar uzmansan, YZ o kadar güçlenir`],
      ["p", `Satın alma, müzakere ya da sözleşme gibi alanlarda senin uzmanlığın, modelin çıktısını değerlendiren ve yönlendiren filtredir. YZ senin yerine düşünmez; senin düşünme hızını ve kapsamını büyütür.`],
      ["try", `Sana birazdan bir iş vereceğim. Başlamadan önce, bu işi en iyi şekilde yapabilmen için benden öğrenmen gereken 5 kritik bilgiyi soru olarak sor. İş şu: [işi bir cümleyle yaz]`]
    ],
    q: [
      { q: "Modelin jenerik ve yüzeysel cevap vermesinin en yaygın nedeni nedir?", o: ["Modelin yetersizliği", "Eksik bağlam: model boşlukları ortalama varsayımlarla doldurur", "İnternet bağlantısı"], a: 1, e: "Bağlam eksik olduğunda model en olası, yani en ortalama cevabı üretir." }
    ]
  }
  ]
},
{
  id: "m2", icon: "🧩", t: "Prompt'un Anatomisi", d: "Güçlü bir talimatın yapı taşları",
  lessons: [
  {
    id: "m2l1", t: "Beş bileşen: Rol, Bağlam, Görev, Format, Kısıt", min: 7,
    b: [
      ["p", `Güçlü prompt'ların çoğunda aynı beş yapı taşı vardır. Hepsini her seferinde yazmak zorunda değilsin, ama önemli işlerde eksik olanı fark etmek kaliteyi hemen yükseltir.`],
      ["list", [
        `**Rol:** Kim gibi düşünsün? "Kıdemli bir satın alma müzakerecisi olarak…"`,
        `**Bağlam:** Durum ne, neden önemli, kime gidecek? "Havacılık şirketinde yıllık 4 milyon TL'lik tesis hizmetleri sözleşmesini yeniliyoruz…"`,
        `**Görev:** Tam olarak ne yapsın? Net bir fiille: hazırla, karşılaştır, değerlendir, listele.`,
        `**Format:** Çıktı neye benzesin? Tablo, madde, e-posta, sütunlar, uzunluk.`,
        `**Kısıtlar:** Sınırlar ve kalite ölçütleri. "Türk Borçlar Kanunu'na uygun", "en fazla 1 sayfa", "teknik jargon yok".`
      ]],
      ["bad", `Tedarikçiye bir e-posta yaz, fiyatı düşürsün.`],
      ["good", `Rol: Deneyimli bir satın alma müzakerecisisin.
Bağlam: 3 yıldır çalıştığımız temizlik hizmeti tedarikçisi yeni dönem için %28 zam teklif etti. Aynı dönemde TÜFE yaklaşık %30 civarında ama hizmet kalitesinde son 6 ayda 4 resmi şikâyetimiz var. İlişkiyi bozmak istemiyoruz, alternatif iki firmadan teklif aldık.
Görev: Tedarikçiye zammı %15 bandına çekmeyi hedefleyen bir e-posta yaz.
Format: En fazla 180 kelime, resmi ama sıcak bir Türkçe, konu satırıyla birlikte.
Kısıtlar: Alternatif teklif rakamlarını açıklama; şikâyetleri suçlayıcı değil, veriye dayalı belirt; somut bir görüşme tarihi öner.`],
      ["tip", `Çoğu zaman en büyük kazancı **Bağlam** getirir. Rol cümlesi tek başına mucize yaratmaz; ama rol + zengin bağlam birlikte çok güçlüdür.`]
    ],
    q: [
      { q: "'Rapor yaz' talimatına en çok değer katan ekleme hangisidir?", o: ["'Lütfen' kelimesi", "Raporun kime gideceği, amacı ve hangi kararı destekleyeceği", "Ünlem işaretleri"], a: 1, e: "Amaç ve hedef kitle bilgisi, modelin içerik seçimini ve tonunu doğrudan belirler." },
      { q: "Hangisi bir 'Kısıt' örneğidir?", o: ["Kıdemli bir hukukçu olarak düşün", "Tablo halinde ver", "Fiyat bilgilerini metne dahil etme"], a: 2, e: "Kısıtlar sınırları belirler: neyin yapılmayacağı, uzunluk, uyulacak kural vb." }
    ]
  },
  {
    id: "m2l2", t: "Bağlam: 'neden'i söyle", min: 5,
    b: [
      ["p", `Modele bir kuralın **nedenini** söylediğinde, kuralı daha akıllıca uygular ve senin hiç düşünmediğin durumlara da genelleştirir.`],
      ["bad", `Kısa yaz. Madde kullanma.`],
      ["good", `Bu özeti genel müdür toplantıya girerken telefonundan 30 saniyede okuyacak. O yüzden 4-5 cümlelik akıcı bir paragraf olsun; madde işaretleri telefonda dağınık göründüğü için kullanma. İlk cümle doğrudan önerimiz olsun.`],
      ["p", `İkinci örnekte model; uzunluğu, yapıyı, sıralamayı ve tonu tek bir senaryodan çıkarabilir. Üstelik "rakamları yuvarla" gibi senin yazmadığın uygun kararları da kendi verebilir.`],
      ["h", `Bağlam kontrol listesi`],
      ["list", [`Bu çıktı **kime** gidecek, o kişi ne biliyor?`, `**Hangi kararı** destekleyecek?`, `**Daha önce** ne denendi, ne işe yaramadı?`, `**Kurum içi gerçekler:** politika, onay limitleri, şirket kültürü`, `**Başarı** neye benzer? İyi bir sonuç nasıl görünür?`]],
      ["tip", `"Yeni çalışan testi": Prompt'unu, şirketi hiç tanımayan zeki bir yeni çalışana versen işi doğru yapabilir mi? Yapamıyorsa model de yapamaz.`]
    ],
    q: [
      { q: "Modele bir kuralın nedenini açıklamanın faydası nedir?", o: ["Hiçbir faydası yoktur, sadece prompt uzar", "Model kuralı daha akıllıca uygular ve benzer durumlara genelleştirir", "Model daha hızlı cevap verir"], a: 1, e: "Neden bilgisi, modelin kuralın ruhunu anlamasını sağlar." }
    ]
  },
  {
    id: "m2l3", t: "Örnekle anlat (few-shot)", min: 5,
    b: [
      ["p", `Bir şeyi tarif etmek zorsa **göster.** Birkaç iyi örnek, uzun açıklamalardan daha etkili olabilir. Buna "few-shot" (az örnekli) prompt denir.`],
      ["h", `Ne zaman işe yarar?`],
      ["list", [`Belirli bir **ton/üslup** istediğinde (ör. senin e-posta tarzın)`, `Belirli bir **çıktı formatı** gerektiğinde (ör. tedarikçi kartı)`, `**Sınıflandırma** işlerinde (ör. harcama kalemlerini kategorilere ayırmak)`]],
      ["good", `Aşağıdaki harcama kalemlerini kategori ve alt kategoriye ayır. Örnekler:

<ornek>
"A4 fotokopi kağıdı 80gr" → Ofis Malzemeleri / Kırtasiye
"Jeneratör yıllık bakım" → Tesis Yönetimi / Bakım-Onarım
"Kıdem ödülleri gecesi organizasyon" → Pazarlama-İK / Etkinlik
</ornek>

Sınıflandırılacak kalemler:
[liste]`],
      ["h", `Örnek kullanmanın kuralları`],
      ["list", [`**1-3 örnek** genelde yeter; çok örnek modeli kalıba hapseder.`, `Örnekleri **çeşitlendir**, yoksa model hepsinin ortak yüzeysel özelliğini kopyalar.`, `Örnekleri **etiketle** (ör. <ornek>) ki talimatla karışmasın.`, `Birebir kopyalanmasını istemiyorsan söyle: "Bu örnekler üslubu göstermek içindir, içeriğini kopyalama."`]],
      ["try", `Aşağıda daha önce yazdığım 3 e-posta var. Önce üslubumun özelliklerini 5 maddede tarif et, sonra bu üslupla [konu] hakkında yeni bir e-posta yaz.

<eposta1>...</eposta1>
<eposta2>...</eposta2>
<eposta3>...</eposta3>`]
    ],
    q: [
      { q: "Few-shot prompt'ta örnekler birbirine çok benzerse ne olur?", o: ["Model daha yaratıcı olur", "Model örneklerin yüzeysel ortak özelliklerini kopyalamaya başlar", "Hiçbir etkisi olmaz"], a: 1, e: "Çeşitlendirilmemiş örnekler modeli dar bir kalıba hapseder." }
    ]
  },
  {
    id: "m2l4", t: "Etiketlerle yapı kurmak", min: 5,
    b: [
      ["p", `Prompt'un içinde talimat, belge, örnek ve veri bir arada olduğunda bunları **etiketlerle ayırmak** büyük fark yaratır. Claude özellikle XML tarzı etiketlere çok iyi yanıt verir.`],
      ["good", `<baglam>
Havacılık sektöründe stratejik satın alma birimiyiz. Aşağıdaki sözleşme bir hizmet alımına ait.
</baglam>

<sozlesme>
[sözleşme metni buraya]
</sozlesme>

<gorev>
Sözleşmeyi alıcı (bizim) açımızdan incele. Riskli maddeleri bul, her biri için risk seviyesi ve önerilen revize metni yaz.
</gorev>

<format>
Tablo: Madde No | Mevcut Hüküm (özet) | Risk | Seviye | Önerilen Metin
</format>`],
      ["h", `Neden işe yarar?`],
      ["list", [`Model **neyin talimat, neyin veri** olduğunu karıştırmaz`, `Belgenin içindeki cümleleri talimat sanma riski azalır`, `Prompt'u **şablona** çevirmek ve tekrar kullanmak kolaylaşır`, `Çıktıda da etiket isteyebilirsin: "Analizini <analiz>, sonucu <sonuc> içinde ver."`]],
      ["tip", `Etiket isimleri Türkçe de olabilir; önemli olan tutarlı olması ve ardından bu isimlere atıf yapmandır: "<sozlesme> içindeki 7. maddeye göre…"`]
    ],
    q: [
      { q: "Etiket (ör. <sozlesme>) kullanmanın temel faydası nedir?", o: ["Prompt'u süsler", "Talimatı veriden ayırır, modelin karışıklığını önler", "Modeli hızlandırır"], a: 1, e: "Etiketler yapıyı netleştirir ve belge içeriğinin talimat sanılmasını önler." }
    ]
  },
  {
    id: "m2l5", t: "Çıktıyı biçimlendirmek", min: 5,
    b: [
      ["p", `İstediğin biçimi net söylemezsen model kendi varsayılanını seçer. Biçim talimatının birkaç altın kuralı var:`],
      ["list", [
        `**Yapılmasını istediğini söyle, yapılmamasını değil.** "Madde kullanma" yerine "akıcı paragraflarla yaz" daha iyi çalışır.`,
        `**Tabloda sütunları say:** "Tablo: Tedarikçi | Birim Fiyat | Teslim Süresi | Garanti | Not".`,
        `**Uzunluğu ölçülebilir ver:** "kısa" yerine "en fazla 150 kelime" veya "3 madde".`,
        `**Sadece çıktıyı iste:** "Açıklama ekleme, yalnızca e-posta metnini ver."`,
        `**Başlangıcı belirle:** "Cevabına doğrudan önerimizle başla."`,
        `**Prompt'unun stili çıktıyı etkiler:** Maddelerle dolu bir prompt maddeli cevap getirir; düzyazı istiyorsan düzyazı yaz.`
      ]],
      ["bad", `Teklifleri karşılaştır.`],
      ["good", `Ekteki 3 teklifi karşılaştır. Önce şu sütunlarla bir tablo ver: Kriter | Firma A | Firma B | Firma C. Satırlar: toplam fiyat (KDV hariç), teslim süresi, garanti, ödeme vadesi, yerinde servis, referanslar. Tablonun altına en fazla 5 cümlelik bir değerlendirme ve net bir öneri yaz.`],
      ["tip", `Sık kullandığın formatları (ör. "yönetici özeti formatım") bir kez tanımla ve proje talimatına koy; sonra sadece "yönetici özeti formatında" demen yeter.`]
    ],
    q: [
      { q: "Hangisi daha etkili bir biçim talimatıdır?", o: ["Uzun yazma", "En fazla 120 kelime, 3 paragraf", "Çok uzun olmasın ama kısa da olmasın"], a: 1, e: "Ölçülebilir uzunluk talimatları belirsizliği ortadan kaldırır." },
      { q: "'Madde işareti kullanma' yerine ne demek daha iyi sonuç verir?", o: ["MADDE KULLANMA!!!", "Akıcı paragraflar halinde yaz", "Madde kullanırsan hata olur"], a: 1, e: "Olumlu talimat (ne yapılacağı) olumsuz talimattan daha güvenilir çalışır." }
    ]
  },
  {
    id: "m2l6", t: "Prompt kontrol listesi", min: 4,
    b: [
      ["p", `Önemli bir işi göndermeden önce 30 saniyeni şu listeye ayır. Uygulamadaki **Prompt Lab** bu listeyi otomatik kontrol eder.`],
      ["list", [
        `☐ **Amaç** belli mi? Bu çıktı hangi işe yarayacak?`,
        `☐ **Bağlam** yeterli mi? Yeni çalışan testi geçer mi?`,
        `☐ **Görev** tek ve net bir fiille mi tanımlı?`,
        `☐ **Hedef kitle** belli mi?`,
        `☐ **Format ve uzunluk** ölçülebilir mi?`,
        `☐ **Kısıtlar** (yapılmayacaklar, kurallar) yazıldı mı?`,
        `☐ **Örnek** gerekiyorsa verildi mi?`,
        `☐ **Doğrulama:** Bilmediğinde ne yapacağı söylendi mi?`,
        `☐ **Veri ve talimat** ayrıldı mı (etiketler)?`,
        `☐ **Gizli bilgi** içeriyor mu? Paylaşmaya uygun mu?`
      ]],
      ["tip", `Her işte 10 maddenin hepsi gerekmez. Basit işlerde tek cümle yeter. Liste, **önemli ve tekrar edilecek** işler içindir.`]
    ],
    q: [
      { q: "Prompt kontrol listesini ne zaman eksiksiz uygulamak mantıklıdır?", o: ["Her tek cümlelik soruda", "Önemli, yüksek riskli veya tekrar edilecek işlerde", "Hiçbir zaman"], a: 1, e: "Basit işlerde kısa prompt yeterlidir; liste önemli işler için kalite güvencesidir." }
    ]
  }
  ]
},
{
  id: "m3", icon: "🚀", t: "İleri Teknikler", d: "Uzman kullanıcıların kullandığı yöntemler",
  lessons: [
  {
    id: "m3l1", t: "Önce düşün, sonra cevapla", min: 5,
    b: [
      ["p", `Karmaşık sorularda modelden **cevap vermeden önce akıl yürütmesini** istemek doğruluğu artırır. Model "düşünürken" ürettiği ara adımlar, sonraki tahminleri için bağlam olur.`],
      ["good", `Aşağıdaki iki tedarikçi teklifini değerlendir. Önce <analiz> etiketi içinde adım adım düşün: toplam sahip olma maliyetini hesapla, riskleri tart, varsayımlarını yaz. Sonra <oneri> etiketi içinde net kararını ve gerekçesini 3 cümleyle ver.`],
      ["list", [`**Çok adımlı hesaplarda** (TCO, fiyat farkı, eskalasyon)`, `**Çelişen kriterlerde** (ucuz ama riskli vs pahalı ama güvenli)`, `**Planlamada** (proje takvimi, ihale süreci)`]],
      ["p", `Düşünme modu olan modellerde bu süreç otomatik yapılır; yine de "önce varsayımlarını listele" gibi yönlendirmeler işe yarar.`],
      ["tip", `Akıl yürütmeyi görmek ayrıca **denetim** imkânı verir: Model yanlış bir varsayımla başladıysa, bunu sonuçtan önce yakalarsın.`]
    ],
    q: [
      { q: "Modelin akıl yürütmesini ayrı bir bölümde görmek neden faydalıdır?", o: ["Daha uzun metin daha iyidir", "Yanlış varsayımları sonuçtan önce yakalayabilirsin", "Model daha az token kullanır"], a: 1, e: "Görünür akıl yürütme, hem kaliteyi artırır hem de denetlenebilirlik sağlar." }
    ]
  },
  {
    id: "m3l2", t: "Prompt zincirleme: işi aşamalara böl", min: 6,
    b: [
      ["p", `Büyük bir işi tek bir dev prompt'la istemek yerine **aşamalara bölüp** her aşamanın çıktısını bir sonrakine girdi yapmak çok daha kaliteli sonuç verir.`],
      ["h", `Örnek: Bir ihale dosyası hazırlamak`],
      ["list", [
        `**1. Aşama — İhtiyaç analizi:** "Bu ihtiyaç için kritik teknik ve ticari gereksinimleri çıkar."`,
        `**2. Aşama — Şartname:** "Onayladığım gereksinimlerden teknik şartname taslağı yaz."`,
        `**3. Aşama — Değerlendirme kriterleri:** "Bu şartnameye göre ağırlıklı puanlama matrisi öner."`,
        `**4. Aşama — Davet yazısı:** "Tüm bunlardan tedarikçilere gidecek teklif davet yazısını hazırla."`,
        `**5. Aşama — Kontrol:** "Tüm dosyayı tutarlılık açısından denetle; şartname ile kriterler arasında çelişki var mı?"`
      ]],
      ["h", `Neden daha iyi?`],
      ["list", [`Her aşamada modelin **tüm dikkati tek işe** odaklanır`, `Aradaki adımlarda **sen kontrol edip yön verirsin**`, `Hata olursa **sadece o aşamayı** tekrar yaparsın`]],
      ["tip", `Zincirin son halkasını her zaman bir **kontrol adımı** yap: "Önceki çıktıları birbirleriyle ve ilk gereksinimle karşılaştır, tutarsızlıkları listele."`]
    ],
    q: [
      { q: "Prompt zincirlemenin en büyük avantajı nedir?", o: ["Daha az mesaj atmak", "Her aşamada odaklanma ve araya insan kontrolü koyabilmek", "Modelin hafızasını genişletmek"], a: 1, e: "Zincirleme, kaliteyi ve kontrol edilebilirliği artırır." }
    ]
  },
  {
    id: "m3l3", t: "Öz-eleştiri ve rubrik", min: 5,
    b: [
      ["p", `Model kendi çıktısını, **açık kriterlere göre** eleştirmeye çok yatkındır. İlk taslaktan sonra bir eleştiri turu çoğu zaman kaliteyi bir üst seviyeye taşır.`],
      ["good", `Az önce yazdığın şartnameyi şu rubriğe göre 1-5 arası puanla ve her puanı gerekçelendir:
1. Ölçülebilirlik (her gereksinim test edilebilir mi?)
2. Rekabetçilik (tek bir markaya yönlendiren ifade var mı?)
3. Eksiksizlik (garanti, eğitim, yedek parça, kabul testi var mı?)
4. Netlik (yoruma açık ifade var mı?)
Sonra 4'ün altındaki her kriter için düzeltilmiş metni yaz.`],
      ["h", `Daha güçlü varyasyonlar`],
      ["list", [`**Rol değiştir:** "Şimdi bu şartnameyi okuyan ve itiraz arayan bir tedarikçinin avukatı gibi oku."`, `**Kırmızı kalem:** "En zayıf 3 noktayı acımasızca söyle."`, `**Kontrol listesine göre denetle:** Kendi standart listeni ver.`]],
      ["warn", `Model kendi hatasını her zaman bulamaz; özellikle olgusal hataları. Öz-eleştiri **kaliteyi artırır ama doğrulamanın yerini tutmaz.**`]
    ],
    q: [
      { q: "Öz-eleştiri turunu en etkili kılan şey nedir?", o: ["'Daha iyi yap' demek", "Açık, ölçülebilir kriterlerden oluşan bir rubrik vermek", "Aynı prompt'u tekrar göndermek"], a: 1, e: "Rubrik, eleştiriye somut bir çerçeve verir." }
    ]
  },
  {
    id: "m3l4", t: "Önce bana soru sor", min: 4,
    b: [
      ["p", `Ne istediğini tam bilmediğin ya da bağlamı yazmanın uzun süreceği durumlarda rolleri değiştir: **Modelin seni mülakat etmesini iste.**`],
      ["good", `Alp Havacılık için yıllık kurumsal etkinlik organizasyonu hizmet alımı yapacağız. Şartnameyi yazmadan önce, iyi bir şartname için bilmen gereken her şeyi bana sor. Soruları tek seferde değil, 3'erli gruplar halinde sor; cevaplarıma göre sonraki soruları uyarla. Yeterli bilgiye ulaştığında "hazırım" de.`],
      ["list", [`Senin aklına gelmeyen **kritik soruları** ortaya çıkarır`, `Bağlamı yazmak yerine **cevaplaman** daha hızlıdır`, `Sonuç, senin gerçek ihtiyacına çok daha uygun olur`]],
      ["tip", `Kısa versiyonu her prompt'un sonuna eklenebilir: "Eksik veya belirsiz bir bilgi varsa, başlamadan önce sor."`]
    ],
    q: [
      { q: "'Önce bana soru sor' tekniği en çok hangi durumda işe yarar?", o: ["Basit bir çeviri işinde", "Gereksinimlerin henüz netleşmediği karmaşık işlerde", "Hiçbir durumda"], a: 1, e: "Belirsiz ve karmaşık işlerde mülakat tekniği gizli gereksinimleri ortaya çıkarır." }
    ]
  },
  {
    id: "m3l5", t: "Meta-prompt: prompt'u YZ'ye yazdır", min: 5,
    b: [
      ["p", `YZ, prompt yazmakta da çok iyidir. Özellikle tekrar tekrar kullanacağın talimatları (proje talimatları, şablonlar) **YZ ile birlikte tasarla.**`],
      ["good", `Benim için tekrar kullanılabilir bir prompt şablonu yaz. Amacı: tedarikçi tekliflerini standart bir formatta karşılaştırmak. Şablonda değişken alanları [KÖŞELİ PARANTEZ] ile göster. Şablon; rol, bağlam, görev, değerlendirme kriterleri, çıktı formatı ve doğrulama talimatı içersin. Sonra bu şablonun neden bu şekilde kurulduğunu 3 maddede açıkla.`],
      ["h", `Mevcut prompt'u iyileştirmek`],
      ["good", `Aşağıdaki prompt'u daha net ve etkili hale getir. Önce zayıf noktalarını listele, sonra iyileştirilmiş versiyonu yaz. Anlamını değiştirme.
<prompt>
[mevcut prompt]
</prompt>`],
      ["tip", `Gemini Gem'lerini ya da ChatGPT talimatlarını Claude projesine taşırken de bu yöntemi kullan: "Bu talimatları Claude proje talimatına uygun hale getir."`]
    ],
    q: [
      { q: "Meta-prompt tekniği nedir?", o: ["Modelden prompt yazmasını veya mevcut prompt'u iyileştirmesini istemek", "Çok uzun prompt yazmak", "İngilizce prompt yazmak"], a: 0, e: "Meta-prompt, YZ'nin prompt tasarım yeteneğini kullanmaktır." }
    ]
  },
  {
    id: "m3l6", t: "Perspektif değiştirme ve rol oyunu", min: 5,
    b: [
      ["p", `Modelin farklı bakış açılarını canlandırma yeteneği, kararlarını test etmenin en hızlı yoludur.`],
      ["list", [
        `**Şeytanın avukatı:** "Bu önerime karşı en güçlü 5 argümanı say."`,
        `**Paydaş simülasyonu:** "Bu bütçe talebini CFO, üretim müdürü ve iç denetim nasıl okur? Her birinin muhtemel itirazını yaz."`,
        `**Karşı taraf:** "Tedarikçinin satış müdürü olsan bu e-postaya nasıl cevap verirdin?"`,
        `**Ön-ölüm analizi (pre-mortem):** "Bir yıl sonra bu sözleşme felakete döndü. En olası 5 nedeni ne?"`
      ]],
      ["try", `Bir müzakere provası yapalım. Sen [firma]'nın satış direktörüsün; hedefin fiyatı korumak, kârlılığın düşük ve bu müşteriyi kaybetmek istemiyorsun. Ben alıcıyım. Gerçekçi ve zorlu ol, kolay taviz verme. Her 4 tur sonunda rolden çık ve bana performansım hakkında kısa koçluk ver. Başla.`],
      ["tip", `Rol oyununda karşı tarafa **gerçekçi motivasyonlar** ver (hedefler, baskılar, kırmızı çizgiler). Motivasyonsuz rol, karikatür üretir.`]
    ],
    q: [
      { q: "Ön-ölüm (pre-mortem) analizi nedir?", o: ["Proje bittikten sonra yapılan değerlendirme", "Projenin başarısız olduğunu varsayıp olası nedenleri önceden bulmak", "Bütçe kontrolü"], a: 1, e: "Pre-mortem, riskleri iş başlamadan görünür kılar." }
    ]
  },
  {
    id: "m3l7", t: "Önce çok seçenek, sonra eleme", min: 4,
    b: [
      ["p", `İlk fikir genelde en iyi fikir değildir. Modelden **çeşitli seçenekler** iste, sonra kriterlerle ele.`],
      ["good", `Bu tedarik problemine 8 farklı çözüm yaklaşımı öner. Birbirine benzemesinler: en az biri sıra dışı, biri sözleşme yapısını değiştiren, biri talebi azaltan olsun. Sonra hepsini maliyet etkisi, uygulama kolaylığı ve risk açısından 1-5 puanla ve en iyi 2'sini detaylandır.`],
      ["list", [`"Birbirinden **gerçekten farklı** olsun" demek çeşitliliği artırır`, `Eleme kriterlerini **sen** belirle`, `Beğendiğin iki fikri **birleştirmesini** iste`]]
    ],
    q: [
      { q: "Seçenek üretirken çeşitliliği artırmak için ne söylemelisin?", o: ["'Bir fikir ver'", "'Birbirinden gerçekten farklı olsun, en az biri sıra dışı olsun'", "'En iyisini ver'"], a: 1, e: "Açık çeşitlilik talebi, benzer fikirlerin tekrarını önler." }
    ]
  }
  ]
},
{
  id: "m4", icon: "💬", t: "Sohbeti Yönetmek", d: "İterasyon, düzeltme ve uzun çalışmalar",
  lessons: [
  {
    id: "m4l1", t: "İlk cevap bir taslaktır", min: 4,
    b: [
      ["p", `Uzman kullanıcılar ilk cevabı nihai ürün olarak değil, **ilk taslak** olarak görür. Asıl değer, 2-3 tur hedefli geri bildirimle gelir.`],
      ["h", `Zayıf ve güçlü geri bildirim`],
      ["bad", `Beğenmedim, daha iyi yap.`],
      ["good", `İyi bir başlangıç. Üç değişiklik: 1) Giriş paragrafı çok uzun, tek cümleye indir. 2) Risk bölümüne "tek kaynak bağımlılığı"nı ekle. 3) Ton fazla akademik; bir yöneticinin yazdığı gibi daha doğrudan olsun. Gerisi kalsın.`],
      ["list", [`**Neyin iyi olduğunu** da söyle ki korunsun`, `Değişiklikleri **numaralandır**`, `**Neden** istediğini kısaca ekle`, `"Gerisi kalsın" diyerek **kapsamı sınırla**`]]
    ],
    q: [
      { q: "Etkili geri bildirimin özelliği hangisidir?", o: ["Genel ve kısa: 'olmamış'", "Somut, numaralı ve neyin korunacağını da belirten", "Sadece olumsuzlara odaklanan"], a: 1, e: "Somut geri bildirim, modelin neyi değiştirip neyi koruyacağını bilmesini sağlar." }
    ]
  },
  {
    id: "m4l2", t: "Düzelt mi, düzenle mi?", min: 4,
    b: [
      ["p", `Cevap tamamen yanlış yöne gittiyse, düzeltme mesajı yazmak yerine **kendi mesajını düzenleyip yeniden göndermek** çoğu zaman daha iyidir.`],
      ["h", `Neden?`],
      ["p", `Yanlış cevap sohbette kalır ve bağlamın parçası olur. Üzerine "hayır, öyle değil" diye yazdığında model hem yanlış cevabı hem düzeltmeni birlikte dikkate alır; yanlış yön zaman zaman geri sızar. Mesajını düzenlediğinde ise yanlış dal tamamen silinir.`],
      ["list", [`**Küçük ayar** gerekiyorsa → geri bildirim yaz`, `**Yanlış anlaşılma** varsa → orijinal mesajı düzenle, eksik bağlamı ekle`, `**Farklı alternatif** görmek istiyorsan → yeniden üret`]],
      ["tip", `Yanlış anlaşılma, prompt'unda neyin eksik olduğunu gösteren değerli bir sinyaldir. Düzenlerken o eksikliği gider ve iyi çalışan versiyonu şablon olarak sakla.`]
    ],
    q: [
      { q: "Model talebini tamamen yanlış anladı. En iyi hamle?", o: ["Üç mesaj boyunca düzeltmeye çalışmak", "Orijinal mesajı düzenleyip eksik bağlamı ekleyerek yeniden göndermek", "Yeni modele geçmek"], a: 1, e: "Düzenlemek, yanlış dalı bağlamdan tamamen çıkarır." }
    ]
  },
  {
    id: "m4l3", t: "Uzun çalışmalar ve devir özeti", min: 5,
    b: [
      ["p", `Günlerce süren işlerde (bir ihale süreci, bir sözleşme müzakeresi) tek bir sohbeti sonsuza kadar uzatma. Belirli aralıklarla **devir özeti** al ve temiz bir sohbette devam et.`],
      ["try", `Bu sohbeti yeni bir sohbete taşıyacağım. Şunları içeren bir devir özeti yaz:
1. Projenin amacı ve bağlamı
2. Alınan tüm kararlar ve gerekçeleri
3. Güncel durum ve açık konular
4. Benim tercihlerim ve kurallarım (format, ton vb.)
5. Bir sonraki adımlar
Yeni sohbete doğrudan yapıştırabileceğim şekilde, kısa ama eksiksiz olsun.`],
      ["h", `Projelerle daha da kolay`],
      ["p", `Sürekli devam eden işler için bir **proje** aç. Devir özetlerini, ana belgeleri ve kurallarını projenin bilgi alanına koy. Böylece projedeki her yeni sohbet bu bilgilerle başlar.`]
    ],
    q: [
      { q: "Haftalarca sürecek bir ihale süreci için en iyi yaklaşım?", o: ["Tek bir sohbette her şeyi yürütmek", "Bir proje açıp belgeleri ve devir özetlerini orada tutmak, konular için yeni sohbetler açmak", "Her gün sıfırdan anlatmak"], a: 1, e: "Proje + devir özeti, hem bağlamı korur hem de sohbetleri temiz tutar." }
    ]
  },
  {
    id: "m4l4", t: "YZ'ye kendi tarzını öğretmek", min: 5,
    b: [
      ["p", `Senin adına yazılan metinlerin "YZ yazmış gibi" değil, **senin gibi** görünmesi için tarzını tanımla.`],
      ["list", [
        `**Örnek ver:** Gerçekten gönderdiğin 3-5 metni paylaş.`,
        `**Tarzı çıkart:** "Bu metinlerden yazım tarzımın kurallarını çıkar: cümle uzunluğu, hitap, kapanış, sık kullandığım ifadeler, kaçındığım şeyler."`,
        `**Kılavuz yap:** Çıkan kuralları düzenle ve proje talimatına "Yazım Tarzım" başlığıyla koy.`,
        `**Kaçınılacaklar listesi:** YZ'nin klişe kalıplarını yasakla: aşırı övgü, "umarım bu e-posta sizi iyi bulur", gereksiz özet cümleleri vb.`
      ]],
      ["good", `Yazım tarzım: Kısa cümleler. "Sayın" ile değil "Merhaba [isim] Bey/Hanım," ile başlarım. Rakamları her zaman net yazarım. İlk paragrafta ne istediğimi söylerim. "Saygılarımla" ile kapatırım. Ünlem işareti ve abartılı nezaket kalıpları kullanmam.`]
    ],
    q: [
      { q: "YZ'nin senin tarzında yazması için en etkili yöntem?", o: ["'Benim gibi yaz' demek", "Gerçek metinlerinden tarz kuralları çıkarıp bunları kalıcı talimat yapmak", "Daha resmi yazmasını istemek"], a: 1, e: "Örnekten kural çıkarmak ve bunu kalıcı hale getirmek en tutarlı sonucu verir." }
    ]
  }
  ]
},
{
  id: "m5", icon: "🧰", t: "Claude'un Araçları", d: "Projeler, dosyalar, araştırma, hafıza ve daha fazlası",
  lessons: [
  {
    id: "m5l1", t: "Projeler: kalıcı çalışma alanı", min: 6,
    b: [
      ["p", `**Proje**, belirli bir iş alanı için kalıcı bir çalışma alanıdır. İçine **talimatlar** ve **bilgi dosyaları** koyarsın; projedeki her sohbet bunlarla başlar. Gemini'deki Gem'lere ya da ChatGPT'deki özel GPT'lere benzer, ama dosya ve sohbet geçmişiyle daha geniş bir alan sunar.`],
      ["h", `Örnek proje yapısı: "Sözleşme İnceleme"`],
      ["list", [`**Talimat:** rol, bakış açısı (alıcı tarafı), uyulacak hukuk (TBK, TTK), çıktı formatı, risk seviyelendirme ölçütü`, `**Bilgi dosyaları:** şirketin standart sözleşme şablonu, kabul edilebilir/edilemez madde listesi, onay yetki tablosu`, `**Sohbetler:** her sözleşme için ayrı bir sohbet`]],
      ["h", `İyi bir proje talimatının iskeleti`],
      ["good", `# Rol
Alp Havacılık stratejik satın alma biriminde kıdemli sözleşme analistisin.

# Her zaman
- Alıcı (Alp) tarafının çıkarlarını gözet.
- Türk Borçlar Kanunu ve Türk Ticaret Kanunu çerçevesinde değerlendir.
- Riskleri Yüksek/Orta/Düşük olarak sınıflandır.
- Emin olmadığın hukuki noktaları "hukuk birimine danışılmalı" diye işaretle.

# Çıktı formatı
1) 3 cümlelik yönetici özeti  2) Risk tablosu  3) Revize madde önerileri

# Kaçın
Genel hukuki tavsiye cümleleri, gereksiz uzun girişler.`],
      ["tip", `Projeyi sık kullandığın her iş türü için ayrı aç: Sözleşmeler, İhaleler, Yönetici Raporları, Müzik… Talimatlar netleştikçe ilk cevap kalitesi belirgin yükselir.`]
    ],
    q: [
      { q: "Projenin tek sohbete göre temel avantajı nedir?", o: ["Daha hızlı cevap", "Talimat ve dosyaların her yeni sohbette otomatik olarak hazır olması", "Daha uzun mesaj yazabilmek"], a: 1, e: "Proje, tekrar eden bağlamı kalıcı hale getirir." }
    ]
  },
  {
    id: "m5l2", t: "Dosyalarla çalışmak", min: 5,
    b: [
      ["p", `PDF, Word, Excel, CSV, sunum ve görselleri doğrudan yükleyebilirsin. Ekran görüntüsü bile yeterli olabilir: bir tablo fotoğrafı, bir teklif formu, bir süreç şeması.`],
      ["h", `Dosyalarla en iyi sonuç için`],
      ["list", [
        `**Dosyayı tanıt:** "Ekte 3 teklif var: A firmasının PDF'i, B'nin Excel'i, C'nin e-postası."`,
        `**Belgeye dayandır:** "Sadece ekteki belgelere dayan; belgede olmayanı varsayım olarak işaretle."`,
        `**Sayfa/madde referansı iste:** "Her tespitin yanına sayfa veya madde numarasını yaz."`,
        `**Excel'de hesap:** Model Excel dosyasını kod çalıştırarak analiz edebilir; "hesabı kodla yap" demek doğruluğu artırır.`,
        `**Taranmış belgeler:** Okunabilirliği düşükse önemli rakamları kontrol et.`
      ]],
      ["good", `Ekteki iki sözleşme versiyonunu (v1 bizim taslağımız, v2 tedarikçinin revizyonu) karşılaştır. Tedarikçinin yaptığı tüm değişiklikleri madde numarasıyla listele, her birinin bizim için etkisini Olumlu/Nötr/Olumsuz olarak işaretle. Özellikle cezai şart, sorumluluk sınırı ve fesih maddelerine odaklan.`]
    ],
    q: [
      { q: "Uzun bir PDF'ten bilgi isterken halüsinasyonu en çok ne azaltır?", o: ["Daha hızlı model seçmek", "Her tespit için sayfa/madde referansı istemek ve belgede olmayanı işaretletmek", "Dosyayı iki kez yüklemek"], a: 1, e: "Referans istemek, cevabı belgeye bağlar ve kontrolü kolaylaştırır." }
    ]
  },
  {
    id: "m5l3", t: "Web araması ve derin araştırma", min: 5,
    b: [
      ["p", `Güncel bilgi gerektiren her soruda **web araması** açık olmalı: piyasa fiyatları, mevzuat değişiklikleri, firma haberleri, emtia trendleri.`],
      ["p", `Daha kapsamlı konular için **araştırma modu** (derin araştırma) çok sayıda kaynağı tarayıp kaynaklı bir rapor üretir. Pazar analizi, tedarikçi taraması, sektör karşılaştırması için idealdir.`],
      ["good", `Türkiye'de endüstriyel vakum fırını satış ve servis hizmeti veren firmaları araştır. Her firma için: merkez, temsil ettiği markalar, Türkiye'de servis ağı, havacılık referansları. Tablo halinde ver, her bilginin kaynağını belirt. Kaynağı 2 yıldan eski olan bilgileri ayrıca işaretle.`],
      ["list", [`**Tarih iste:** "Kaynakların tarihini yaz."`, `**Kaynak türünü belirt:** "Resmi gazete, firma sitesi ve sektör yayınlarını tercih et; forumları kullanma."`, `**Linkleri aç:** Kritik bilgilerde kaynağa kendin bak.`]],
      ["warn", `Arama sonucu da yanlış olabilir. Model yanlış bir sayfayı doğru özetleyebilir. Önemli rakamlarda birincil kaynağı kontrol et.`]
    ],
    q: [
      { q: "Çelik fiyatlarının son 6 aylık seyrini soracaksın. Ne yapmalısın?", o: ["Web aramasını açık tutup kaynak ve tarih istemek", "Modelin hafızasından cevap almak", "Düşünme modunu açmak yeterli"], a: 0, e: "Güncel veri gerektiren sorularda arama ve kaynak/tarih şarttır." }
    ]
  },
  {
    id: "m5l4", t: "Çıktılar: doküman, tablo, sunum, uygulama", min: 5,
    b: [
      ["p", `Claude yalnızca sohbet metni değil, **kalıcı çıktılar** da üretebilir: düzenlenebilir dokümanlar, hesap tabloları, slayt sunumları, tasarımlar ve hatta çalışan küçük **uygulamalar** (bu uygulama gibi!).`],
      ["list", [
        `**Doküman:** rapor, şartname, politika, toplantı notu`,
        `**Tablo:** teklif karşılaştırma, bütçe, takip listesi (formüllerle)`,
        `**Sunum:** yönetim sunumu, ihale sonuç raporu`,
        `**Uygulama:** hesaplayıcı, kontrol listesi, eğitim aracı, mini pano`
      ]],
      ["good", `Teklif değerlendirme için bir tablo hazırla: sütunlarda 3 firma, satırlarda 10 kriter, her kriterin ağırlığı ayrı sütunda olsun. Puanlar girildiğinde ağırlıklı toplam otomatik hesaplansın.`],
      ["tip", `Çıktıyı ilk seferde mükemmel isteme. Önce iskeleti al, sonra "3. bölümü genişlet", "grafiği çubuk yerine çizgi yap" gibi adımlarla ilerle.`]
    ],
    q: [
      { q: "Ağırlıklı puanlamayı otomatik hesaplayan bir değerlendirme aracı için en uygun çıktı?", o: ["Sohbette düz metin", "Formüllü bir hesap tablosu", "Bir e-posta"], a: 1, e: "Hesaplamalı ve tekrar kullanılacak işler için formüllü tablo en uygun çıktıdır." }
    ]
  },
  {
    id: "m5l5", t: "Hafıza: seni tanıması", min: 4,
    b: [
      ["p", `Hafıza özelliği açıkken Claude, sohbetlerden senin hakkında kalıcı bilgiler (rolün, projelerin, tercihlerin) çıkarır ve sonraki sohbetlerde kullanır. Böylece her seferinde kendini tanıtmak zorunda kalmazsın.`],
      ["list", [
        `**Açıkça söyle:** "Bunu hatırla: tüm raporlarda tutarları KDV hariç ve TL olarak yaz."`,
        `**Düzelt:** "Artık o projede değilim, bunu güncelle."`,
        `**Unuttur:** "X konusunu unut."`,
        `**Sorgula:** "Benim hakkımda ne biliyorsun?"`
      ]],
      ["warn", `Hafızaya neyin girdiğini bil. Çok gizli ticari bilgileri sohbete yazmadan önce şirket politikanı düşün; ayarlardan hafızayı yönetebilir veya kapatabilirsin.`],
      ["tip", `Hafıza "genel sen" içindir; belirli bir işin detaylı kuralları ise **proje talimatında** daha iyi durur.`]
    ],
    q: [
      { q: "Tüm raporlarda geçerli bir format tercihini kalıcı yapmanın en kolay yolu?", o: ["Her sohbette tekrar yazmak", "'Bunu hatırla' diyerek hafızaya kaydettirmek veya proje talimatına eklemek", "Hiçbir yolu yok"], a: 1, e: "Kalıcı tercihler hafızaya veya proje talimatına konur." }
    ]
  },
  {
    id: "m5l6", t: "Bağlayıcılar ve beceriler", min: 5,
    b: [
      ["p", `**Bağlayıcılar** (connectors), Claude'u kullandığın uygulamalara bağlar: Google Drive, takvim, e-posta, Notion, Slack ve daha fazlası. Böylece "Drive'daki geçen yılın temizlik sözleşmesini bul ve yeni teklifle karşılaştır" gibi işler mümkün olur.`],
      ["p", `**Beceriler** (skills), belirli bir işi her seferinde aynı kalitede yapmak için paketlenmiş talimat setleridir. Örneğin "şirket formatında sözleşme inceleme" ya da "aylık satın alma raporu" bir beceri olabilir; sen sadece işi verirsin, model kuralları beceriden alır.`],
      ["list", [`**Tekrar eden iş** + **sabit kurallar** = beceri adayı`, `**Veri başka uygulamada** = bağlayıcı adayı`, `İkisi birlikte: "Drive'daki teklifleri al, karşılaştırma becerimle değerlendir."`]],
      ["warn", `Bağlayıcı yetkileri gerçek verilere erişim demektir. Şirket hesaplarını bağlamadan önce BT/güvenlik politikasını kontrol et.`]
    ],
    q: [
      { q: "Her ay aynı formatta hazırladığın satın alma raporu için en uygun araç?", o: ["Her ay sıfırdan prompt", "Bir beceri (skill) veya proje talimatı", "Web araması"], a: 1, e: "Sabit kurallı, tekrar eden işler beceri veya proje talimatına dönüştürülmelidir." }
    ]
  },
  {
    id: "m5l7", t: "Zamanlanmış görevler ve uzun işler", min: 4,
    b: [
      ["p", `Claude artık sadece soru-cevap değil, **iş devralan** bir asistan olarak da çalışabilir: çok adımlı bir araştırmayı yürütmek, dosyalar üretmek, belirli saatlerde tekrar eden görevleri çalıştırmak.`],
      ["list", [
        `**Zamanlanmış görev:** "Her pazartesi 08:30'da emtia fiyatları ve döviz kurlarındaki haftalık değişimi özetle."`,
        `**Uzun görev:** "Bu 5 tedarikçinin web sitelerini, sertifikalarını ve haberlerini tara; her biri için 1 sayfalık profil hazırla."`,
        `**Takip görevleri:** "Cuma günü bana bu sözleşmenin imza durumunu hatırlat."`
      ]],
      ["tip", `İş devrederken **bitti tanımını** net ver: "Çıktı, 5 profil ve 1 karşılaştırma tablosundan oluşan bir doküman olsun."`]
    ],
    q: [
      { q: "Bir işi uzun süre çalışacak bir asistana devrederken en kritik bilgi?", o: ["İşin ne zaman ve hangi çıktıyla 'bitmiş' sayılacağı", "Emojiler", "Modelin adı"], a: 0, e: "Net 'bitti' tanımı, uzun görevlerin doğru yerde ve doğru çıktıyla bitmesini sağlar." }
    ]
  }
  ]
}
];
