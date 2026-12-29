// Cihaz kontrolleri ve kılavuz bölümleri. Kaynak: HX Stomp Owner's Manual Rev D (3.80).
const K = s => s.split('+').map(x => `<kbd>${x}</kbd>`).join('<i>+</i>');
const KONTROL = {
  lcd: { ad: 'Ana ekran', yer: 'ust', ozet: '2,4 inç renkli ekran. İki ana görünümü var: Play view ve Edit view.', satir: [
    ['Play view', 'Preset numarası ve adı, küçük sinyal şeması, sağ üstte kamera simgesiyle o anki snapshot, altta üç footswitch\'in görevi.'],
    ['Edit view', 'Blok dizisi, seçili bloğun modeli ve Knob 1-3\'e denk gelen üç parametre.'],
    ['E işareti', 'Preset adının yanındaki E, kaydedilmemiş değişiklik var demek. Preset değiştirirsen o değişiklik gider.'],
    ['Yeşil ya da kırmızı blok', 'Input ve Output bloklarında yeşil sinyal var, kırmızı çok yüksek demek. Kırmızıda o bloktan önceki seviyeyi düşür.']] },
  view: { ad: 'VIEW', yer: 'ust', ozet: 'Ana ekrana döner. Ana ekrandayken Play view ile Edit view arasında geçirir.', satir: [
    ['Bir kez bas', 'Hangi menüde olursan ol ana ekrana dönersin.'],
    ['Tekrar bas', 'Play view ve Edit view arasında geçiş.'],
    [K('VIEW+ACTION'), 'SAVE: Save Preset ekranı açılır.'],
    [K('VIEW+ACTION') + ' iki kez', 'Hızlı kayıt: aynı yere, aynı adla kaydeder.']] },
  action: { ad: 'ACTION', yer: 'ust', ozet: 'Seçili bloğun ya da menünün işlem panelini açar.', satir: [
    ['Edit view', 'Panel açılır: Copy Block (Knob 2), Paste Block (Knob 3). Panel açıkken Upper Knob bloğu taşır, tekrar ACTION bırakır.'],
    ['Panelde PAGE ▶ bir kez', 'Clear Block (Knob 1) ve Clear All Blocks (Knob 2).'],
    ['Panelde PAGE ▶ iki kez', 'Add to Favorites (Knob 1), Factory Default (Knob 2), User Default (Knob 3).'],
    ['Preset List\'te', 'Seçili snapshot\'ın adını ve LED rengini değiştirir.'],
    ['Global Settings\'te', 'Factory Settings (Knob 1): yalnız genel ayarları sıfırlar, preset\'lere dokunmaz.'],
    [K('VIEW+ACTION'), 'SAVE']] },
  upper: { ad: 'Upper Knob', yer: 'ust', ozet: 'VIEW ve ACTION arasındaki büyük düğme. Preset ve blok seçer.', satir: [
    ['Play view: çevir', 'Preset seçer.'],
    ['Play view: bas', 'Preset List açılır. Knob 1 sıralamayı değiştirir, Knob 2 snapshot seçer.'],
    ['Edit view: çevir', 'Blok seçer.'],
    ['Edit view: bas', 'Seçili bloğu açar ya da bypass eder. Bypass edilen blok yarı saydam görünür.'],
    ['Global Settings\'te çevir', 'Alt menü seçer (Ins/Outs, Preferences, Footswitches...).'],
    ['Global EQ\'da', 'Çevir: bant seçer. Bas: Global EQ\'yu açar ya da kapatır.'],
    [K('Upper Knob+Lower Knob'), 'İkisine birden bas: cihaz tamamen bypass olur. Herhangi bir tuşa basınca döner.']] },
  lower: { ad: 'Lower Knob', yer: 'ust', ozet: 'PAGE tuşlarının arasındaki büyük düğme. Blok ekler ve model değiştirir.', satir: [
    ['Boş yerde çevir', 'Yeni blok oluşturur. Saat yönünde ilk adım Favorites.'],
    ['Dolu blokta çevir', 'Aynı alt kategorideki sıradaki modele geçer.'],
    ['Bas', 'Model listesi: kategori, alt kategori, model. Gri görünen model DSP\'ye sığmıyor demektir.'],
    ['Basılı tutup çevir', 'Alt kategorileri atlayarak gezer.'],
    ['Save Preset ekranında', 'Çevirerek kaydedilecek yeri seçersin.']] },
  pagel: { ad: 'PAGE ◀', yer: 'ust', ozet: 'Bir önceki sayfa ya da bir önceki footswitch modu.', satir: [
    ['Play view', 'Footswitch modunu geri doğru değiştirir: Stomp, Scroll, Preset, Snapshot.'],
    ['Edit view', 'Önceki parametre sayfası.'],
    [K('PAGE ◀+PAGE ▶'), 'Menu açılır: Bypass Assign, Controller Assign, Command Center, Global EQ, Global Settings.']] },
  pager: { ad: 'PAGE ▶', yer: 'ust', ozet: 'Bir sonraki sayfa ya da bir sonraki footswitch modu.', satir: [
    ['Play view', 'Footswitch modunu ileri doğru değiştirir.'],
    ['Edit view', 'Sonraki parametre sayfası.'],
    [K('PAGE ◀+PAGE ▶'), 'Menu açılır.']] },
  volume: { ad: 'VOLUME', yer: 'ust', ozet: 'Ana çıkışın ve kulaklığın seviyesi.', satir: [
    ['Varsayılan', 'OUTPUT ve kulaklık birlikte değişir.'],
    ['Global Settings > Ins/Outs > Volume Control', 'Phones seçersen düğme yalnız kulaklığı kısar, sahneye giden seviye sabit kalır. Kulaklık çıkışını in-ear için kullanıyorsan bunu seç.'],
    ['İpucu', 'En iyi sinyal oranı için sahnede VOLUME yukarıda, seviye mikserde ya da Tone Hammer\'da ayarlansın.']] },
  k1: { ad: 'Knob 1', yer: 'ust', ozet: 'Ekranın altındaki soldaki düğme. Üstünde yazan parametreyi değiştirir.', satir: [
    ['Çevir', 'Parametre değeri.'],
    ['Bas', 'Değeri varsayılana döndürür. Süreli parametrelerde ms ya da Hz ile nota değeri arasında geçirir. Ekranda dikdörtgen düğme varsa onu çalıştırır.'],
    ['Basılı tut', 'O parametrenin Controller Assign sayfasına atlar.'],
    ['Basılı tutup çevir', 'Parametreyi snapshot\'lara atar. Değer köşeli parantezle ve beyaz görünür.'],
    ['Menu\'de', 'Bypass Assign']] },
  k2: { ad: 'Knob 2', yer: 'ust', ozet: 'Ekranın altındaki ortadaki düğme.', satir: [
    ['Çevir, bas, basılı tut', 'Knob 1 ile aynı davranış, ortadaki parametre için.'],
    ['Menu\'de', 'İlk sayfada Controller Assign, ikinci sayfada Global Settings.'],
    ['Preset List\'te', 'Snapshot seçer.'],
    ['ACTION panelinde', 'Copy Block']] },
  k3: { ad: 'Knob 3', yer: 'ust', ozet: 'Ekranın altındaki sağdaki düğme.', satir: [
    ['Çevir, bas, basılı tut', 'Knob 1 ile aynı davranış, sağdaki parametre için.'],
    ['Menu\'de', 'Command Center'],
    ['Save Preset ekranında', 'Kaydı onaylar.'],
    ['ACTION panelinde', 'Paste Block. Onay sorularında OK.']] },
  fs1: { ad: 'FS1', yer: 'ust', ozet: 'Soldaki footswitch. Dokunmaya duyarlıdır, LED halkası görevinin rengini gösterir.', satir: [
    ['Stomp', 'Atanmış bloğu ya da blokları açar kapar.'],
    ['Scroll', 'Önceki preset.'],
    ['Preset', 'Bank\'taki A preset\'i.'],
    ['Snapshot', 'Snapshot 1'],
    [K('FS1+FS2'), 'Preset ve Snapshot modunda önceki bank. Scroll modunda basılı tutunca Preset Up/Down ile Snapshot Up/Down arasında geçiş.'],
    ['Dokun (basmadan)', 'Stomp modunda, Edit view\'da atanmış bloğu seçer. Tekrar dokununca aynı tuştaki sonraki blok.'],
    ['2 saniye dokunarak bekle', 'Seçili bloğu bu tuşa atar (Quick Bypass Assign).']] },
  fs2: { ad: 'FS2', yer: 'ust', ozet: 'Ortadaki footswitch.', satir: [
    ['Stomp', 'Atanmış bloğu ya da blokları açar kapar.'],
    ['Scroll', 'Sonraki preset.'],
    ['Preset', 'Bank\'taki B preset\'i.'],
    ['Snapshot', 'Snapshot 2'],
    [K('FS1+FS2'), 'Önceki bank'],
    [K('FS2+FS3'), 'Sonraki bank'],
    ['2 saniye dokunarak bekle', 'Seçili bloğu bu tuşa atar.'],
    [K('FS2+FS3') + ' basılıyken aç', 'Fabrika ayarlarına döndürme. Bütün preset\'lerini siler, önce HX Edit ile yedek al.']] },
  fs3: { ad: 'FS3, TAP / TUNER', yer: 'ust', ozet: 'Sağdaki footswitch. Fabrika çıkışında tempo ve tuner.', satir: [
    ['Stomp ve Scroll: tekrarla bas', 'Tempo girer. 40 BPM altındaki vuruşlar sayılmaz, elle 20 BPM\'e inilir.'],
    ['Stomp ve Scroll: basılı tut', 'Tuner açılır. Herhangi bir tuş kapatır.'],
    ['Stomp ve Scroll: dokun', 'Tempo paneli kısa süre görünür.'],
    ['Preset', 'Bank\'taki C preset\'i.'],
    ['Snapshot', 'Snapshot 3. Bu modda tempo ve tuner kalmaz, FS4\'e taşı.'],
    ['Görevini değiştir', 'Global Settings > Footswitches > FS3 Function: TAP/Tuner, Stomp 3, Preset Up, Preset Down, Snapshot Up, Snapshot Down, All Bypass, Toggle EXP 1/2.']] },
  exp: { ad: 'EXP 1/2, FS 4/5', yer: 'arka', ozet: 'Expression pedal ya da ek footswitch girişi. FS-1\'in buraya takılır.', satir: [
    ['Tek expression pedal', 'EXP 1 olarak çalışır. Wah, Pitch Wham ve Poly Wham kendiliğinden EXP 1\'e, Volume ve Pan EXP 2\'ye atanır.'],
    ['İki tuşlu footswitch', 'Stereo (TRS) kablo ister. Tip FS4, Ring FS5 olur. Ayar: Global Settings > Preferences.'],
    ['Y kablo', 'İki expression, iki footswitch ya da birer tane.'],
    ['Tuş tipi', 'Momentary (basılıyken temas eden) olmalı. FS-1 böyledir.'],
    ['Takarken', 'Cihaz kapalıyken tak. Açıkken takmak FS 4/5 ayarını değiştirebilir.']] },
  inl: { ad: 'INPUT L/MONO', yer: 'arka', ozet: 'Basını buraya tak.', satir: [
    ['Mono enstrüman', 'Yalnız L/MONO kullan.'],
    ['Seviye', 'Global Settings > Ins/Outs > Input Level. Pasif basta Inst. Çok yüksek çıkışlı aktif basta Inst ve Line\'ı dinleyip karar ver.'],
    ['Empedans', 'Input bloğunun ikinci sayfasında In-Z. Auto, ilk bloğa göre seçer.']] },
  inr: { ad: 'INPUT RIGHT', yer: 'arka', ozet: 'Stereo kaynağın sağ kanalı.', satir: [['Kullanım', 'Klavye, stereo pedal ya da ikinci enstrüman. Tek basla boş kalır.']] },
  outl: { ad: 'OUTPUT L/MONO', yer: 'arka', ozet: 'Ana çıkış. Tone Hammer\'ın girişine buradan gidersin.', satir: [
    ['Pedal ya da amfiye', 'Normal enstrüman kablosu (TS). Global Settings > Ins/Outs > Output Level: Inst.'],
    ['Mikser ya da stagebox\'a', 'TRS\'den XLR erkeğe kablo, dengeli gider. Output Level: Line. Mikserde 48V phantom kapalı olsun.'],
    ['Tek kabloyla', 'Mono çalışırken yalnız L/MONO\'yu kullan, Output bloğunda Pan ortada kalsın.']] },
  outr: { ad: 'OUTPUT RIGHT', yer: 'arka', ozet: 'Stereo çıkışın sağ kanalı.', satir: [['Ne zaman', 'Stereo chorus, delay ve reverb\'ü miksere ya da iki amfiye stereo göndermek için.']] },
  usb: { ad: 'USB', yer: 'arka', ozet: 'HX Edit, ses kartı ve USB MIDI. USB-B girişli.', satir: [
    ['HX Edit', 'Preset düzenleme, yedek, IR yükleme, firmware güncelleme. Bilgisayara doğrudan tak, hub kullanma.'],
    ['Ses kartı', '24 bit, 96 kHz\'e kadar. Windows\'ta Line 6 ASIO sürücüsü ister. Mac 48 kHz\'de sürücüsüz çalışır.'],
    ['iPhone ve iPad', 'Sürücüsüz çalışır, uygun adaptörle bağlanır.']] },
  dc: { ad: 'DC IN', yer: 'arka', ozet: '9 V DC, 3 A. Kendi adaptörünü kullan.', satir: [['Neden', 'Çektiği akım çoğu pedal güç kaynağının tek çıkışından yüksektir. Line 6 yalnız kutudan çıkan adaptörü önerir.']] },
  guc: { ad: 'Güç anahtarı', yer: 'arka', ozet: 'Açar ve kapatır.', satir: [['Açarken basılı tutulan tuşlar', 'FS2 ve FS3 basılıyken açmak fabrika ayarına döndürür. Yedeksiz deneme.']] },
  midiin: { ad: 'MIDI IN', yer: 'sol', ozet: 'Başka cihazdan preset, snapshot, tempo ve parametre komutu alır.', satir: [['Kanal', 'Global Settings > MIDI/Tempo > MIDI Base Channel. Fabrika çıkışı 1.'], ['Komutlar', 'Kılavuz > MIDI komutları bölümündeki CC tablosu.']] },
  midiout: { ad: 'MIDI OUT/THRU', yer: 'sol', ozet: 'Komut gönderir ya da IN\'e geleni aynen iletir.', satir: [['Gönder', 'Command Center ile footswitch\'e ya da preset açılışına komut bağla.'], ['THRU', 'Global Settings > MIDI/Tempo > MIDI Thru açık olmalı.']] },
  phones: { ad: 'Kulaklık', yer: 'sol', ozet: '6,3 mm stereo kulaklık çıkışı.', satir: [['Takmadan önce', 'VOLUME\'u kıs.'], ['Ne duyulur', 'Global Settings > Ins/Outs > Phones Monitor. Normalde Main L/R.'], ['In-ear ile', 'KZ ZAS\'ı 3,5\'ten 6,3\'e stereo adaptörle doğrudan takabilirsin. Yalnız kendi sesini duyarsın.']] },
  send: { ad: 'SEND (stereo)', yer: 'sag', ozet: 'Harici pedala ya da amfiye giden çıkış. Tek stereo jak.', satir: [
    ['Tek pedal', 'Mono kabloyla Send L kullanılır.'],
    ['İki ayrı hat', 'TRS\'den iki TS\'ye Y kabloyla Send L ve Send R ayrılır.'],
    ['Path B çıkışı', 'Mixer bloğunu Path B\'ye taşırsan ikinci bir çıkış oluşur ve SEND\'den çıkar.']] },
  retl: { ad: 'RETURN / AUX IN L', yer: 'sag', ozet: 'Harici pedaldan dönen sinyalin girişi.', satir: [
    ['FX Loop bloğu', 'Pedalı zincirin tam istediğin noktasına koyar.'],
    ['Aux In', 'Global Settings > Ins/Outs > Return Type: Aux In yaparsan telefondan altyapı bağlayıp üstüne çalarsın.']] },
  retr: { ad: 'RETURN / AUX IN R', yer: 'sag', ozet: 'Dönüşün sağ kanalı ya da ikinci mono dönüş.', satir: [['Kullanım', 'Stereo pedal, stereo Aux ya da ikinci mono pedal.']] },
};
const KOMBO = [
  [K('VIEW+ACTION'), 'Save Preset ekranı. Aynı anda iki kez basarsan hızlı kayıt.'],
  [K('PAGE ◀+PAGE ▶'), 'Menu: atamalar, Command Center, Global EQ, Global Settings.'],
  [K('Upper Knob+Lower Knob'), 'Cihazı tamamen bypass eder.'],
  [K('FS1+FS2'), 'Önceki bank. Scroll modunda basılı tut: Preset ile Snapshot gezmesi arasında geçiş.'],
  [K('FS2+FS3'), 'Sonraki bank.'],
  ['İki footswitch\'e dokunup bekle', 'Stomp modunda iki tuşun atamalarını yer değiştirir. Snapshot modunda iki snapshot\'ı.'],
  ['Footswitch\'e 2 sn dokun', 'Edit view\'da seçili bloğu o tuşa atar.'],
  ['Knob 1-3 basılı tut', 'O parametrenin Controller Assign sayfası.'],
  ['Knob 1-3 basılı tutup çevir', 'Parametreyi snapshot\'lara bağlar.'],
  ['FS3 basılı tut', 'Tuner (Stomp ve Scroll modunda).'],
  [K('FS2+FS3') + ' ile aç', 'Fabrika ayarına dönüş. Her şeyi siler.'],
];
const sat = r => `<dl class="satir">${r.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const adim = r => `<ol class="adim">${r.map(x => `<li>${x}</li>`).join('')}</ol>`;
const mad = r => `<ul>${r.map(x => `<li>${x}</li>`).join('')}</ul>`;
const ipu = x => `<p class="ipucu">${x}</p>`;
const uya = x => `<p class="uyari">${x}</p>`;
const BOLUM = [
  { g: 'Başlangıç', id: 'ilk-kurulum', ad: 'İlk 10 dakika', oz: 'Kablo, seviye, ilk ses', h:
    adim(['Adaptörü tak. Bas INPUT L/MONO\'ya, OUTPUT L/MONO Tone Hammer\'a ya da miksere.', 'VOLUME kısık başlasın, sonra açarsın.',
      `${K('PAGE ◀+PAGE ▶')} ile Menu, PAGE ▶, Knob 2: Global Settings.`, 'Ins/Outs sayfasında Input Level: Inst. Output Level: Tone Hammer\'a Inst, miksere Line.',
      'VIEW ile dön. Upper Knob ile boş bir preset seç.', 'Edit view\'a geç, boş yerde Lower Knob\'u çevirip ilk bloğunu ekle.', `${K('VIEW+ACTION')} iki kez: kaydet.`, 'Bilgisayarın varsa HX Edit\'i kur ve hemen bir yedek al.']) },
  { g: 'Başlangıç', id: 'ekranlar', ad: 'Ekranlar: Play ve Edit', oz: 'Neredeyim, ne görüyorum', h:
    sat([['Play view', 'Çalarken. Preset adı, sinyal şeması ve footswitch görevleri. Upper Knob preset seçer, PAGE footswitch modunu değiştirir.'],
      ['Edit view', 'Düzenlerken. Üstte bloklar, altta üç parametre. Upper Knob blok, Lower Knob model, PAGE parametre sayfası.'],
      ['Menu', `${K('PAGE ◀+PAGE ▶')}. Knob 1 Bypass Assign, Knob 2 Controller Assign, Knob 3 Command Center. İkinci sayfada Global EQ ve Global Settings.`],
      ['Çıkış', 'Nerede olursan ol VIEW ana ekrana döndürür.']]) },
  { g: 'Başlangıç', id: 'modlar', ad: 'Footswitch modları', oz: 'Stomp, Scroll, Preset, Snapshot', h:
    '<p>Play view\'da PAGE tuşlarıyla geçilir. Aynı üç tuş, dört farklı iş yapar.</p>' + sat([
      ['Stomp', 'FS1 ve FS2 blok açar kapar, FS3 tempo ve tuner. Pedalboard gibi.'],
      ['Scroll', 'FS1 önceki, FS2 sonraki preset. FS1 ve FS2\'yi basılı tutunca snapshot gezmeye döner.'],
      ['Preset', 'FS1, FS2, FS3 bank\'taki A, B, C. FS1+FS2 önceki bank, FS2+FS3 sonraki bank.'],
      ['Snapshot', 'FS1, FS2, FS3 aynı preset\'in üç hali. Ses kesilmeden geçer.']]) +
    ipu('Sahne için en rahat düzen: Snapshot modu, FS4 TAP/Tuner, FS5 tek bir efekt. Preset\'ler sekmesindeki bütün tonlar bu düzene göre.') },
  { g: 'Düzenleme', id: 'bloklar', ad: 'Bloklarla çalışmak', oz: 'Ekle, taşı, kopyala, sil', h:
    sat([['Ekle', 'Boş yeri seç, Lower Knob\'u çevir.'], ['Model değiştir', 'Lower Knob\'u çevir. Basarsan listeden seçersin.'], ['Aç kapa', 'Upper Knob\'a bas.'],
      ['Taşı', 'ACTION, Upper Knob ile yerini seç, ACTION.'], ['Kopyala', 'ACTION, Knob 2. Hedefte ACTION, Knob 3. Başka preset\'e de yapıştırılır, DSP yeterse.'],
      ['Sil', 'ACTION, PAGE ▶, Knob 1. Hepsini silmek için Knob 2, sonra Knob 3.'], ['Favorites', 'ACTION, PAGE ▶ iki kez, Knob 1. En çok 128 ayarlı blok saklanır. Boş blokta Lower Knob\'u sağa çevirince ilk sırada gelir.'],
      ['User Default', 'ACTION, PAGE ▶ iki kez, Knob 3. O model artık hep senin ayarınla açılır. Knob 2 fabrika ayarına döndürür.']]) +
    ipu('Bir preset\'te en çok 8 işlem bloğu olur. Input ve Output bu sayıya girmez.') },
  { g: 'Düzenleme', id: 'kaydetme', ad: 'Kaydetme ve düzenleme', oz: '126 preset, 42 bank', h:
    adim([`${K('VIEW+ACTION')}: Save Preset ekranı.`, 'Knob 1 imleci, Knob 2 harfi değiştirir. PAGE ile Delete ve Insert.', 'Lower Knob ile kaydedilecek yeri seç.', 'Knob 3: Save.']) +
    sat([['Düzen', '42 bank, her birinde A, B, C. Toplam 126 preset. Hepsinin üstüne yazabilirsin.'], ['Sıralama', 'Preset List\'te Knob 1 preset\'i taşır. Konser sırasına göre diz.'], ['Kopya', 'Kaydederken başka yer seçersen kopyası olur. Denemeden önce kopyala.']]) +
    uya('Snapshot değişiklikleri de preset ile kaydedilir. E harfi duruyorsa kaydetmemişsindir.') },
  { g: 'Düzenleme', id: 'sinyal', ad: 'Sinyal zinciri', oz: 'Sıra, paralel yol, Split', h:
    '<p>Bas için iyi bir başlangıç sırası:</p>' + adim(['Gate (gerekiyorsa)', 'Oktav ve envelope filter: ham dinamiği görmek ister', 'Compressor', 'Drive ya da fuzz', 'Amp ve cab', 'EQ', 'Chorus, phaser', 'Delay, en sonda reverb']) +
    '<h3>Paralel yol</h3><p>Bir bloğu seç, Knob 1 (Path) ile B\'ye al. İkinci yol açılır, Split ve Mixer görünür. Kapatmak için B\'deki blokları A\'ya geri al.</p>' +
    sat([['Split Y', 'İki yola aynı sinyal. Balance A ve B.'], ['Split A/B', 'Route To ile iki yol arasındaki oran.'], ['Split Crossover', 'Freq\'in üstü Path A\'ya, altı Path B\'ye. Basta fuzz için en iyi yol.'], ['Split Dynamic', 'Threshold altı A\'ya, üstü B\'ye. Sert çalınca başka efekt.'], ['Mixer', 'A Level, A Pan, B Level, B Pan, B Polarity, Level.']]) +
    ipu('Mono blok stereo sinyali toplar. Stereo chorus\'tan sonra mono EQ koyarsan genişlik gider.') },
  { g: 'Düzenleme', id: 'giris-cikis', ad: 'Input ve Output blokları', oz: 'Gate, In-Z, seviye', h:
    sat([['Gate', 'Input bloğunda ücretsiz gate. Threshold ve Decay ile. DSP yemez.'], ['In-Z', 'Giriş empedansı. Düşük değer yumuşatır ve tizi alır, yüksek değer dolu ve sıkı. Auto ilk bloğa uyar. Aktif basta farkı az duyarsın, pasifte duyarsın.'],
      ['Kaynak', 'Main L/R, Return L/R ya da USB 5/6 (re-amp).'], ['Output Pan ve Level', 'Preset\'in toplam seviyesi. Preset\'leri birbirine eşitlemenin doğru yeri burası.'], ['Kırmızı gösterge', 'O noktaya fazla sinyal geliyor. Önceki bloğun Level\'ını düşür.']]) },
  { g: 'Ses', id: 'amfi-cab', ad: 'Amp, Preamp, Cab', oz: 'Her parametre ne yapar', h:
    sat([['Amp+Cab', 'Amfi ve kendi kabini tek blokta. Bir blok kazandırır.'], ['Amp', 'Tam amfi, kabinsiz.'], ['Preamp', 'Yalnız preamp katı, daha az DSP. Gerçek amfinin Return\'üne ya da Tone Hammer\'a giderken.'], ['Cab', 'Tek başına kabin ve mikrofon. Dual Cab iki kabini karıştırır.']]) +
    '<h3>Amfi parametreleri</h3>' + sat([['Drive', 'Preamp kazancı.'], ['Bass, Mid, Treble, Presence', 'Amfinin kendi ton devresi. Düz EQ gibi davranmaz, birbirini etkiler.'], ['Master', 'Güç katını ne kadar zorladığın. Yükseldikçe sıkışma ve kir gelir.'], ['Ch Vol', 'Yalnız seviye, tonu değiştirmez. Preset eşitlemek için bunu kullan.'],
      ['Sag', 'Düşük: sıkı ve hızlı. Yüksek: yumuşak, esneyen, uzayan.'], ['Hum ve Ripple', 'Şebeke uğultusunun tona karışması. Temiz basta azalt.'], ['Bias', 'Düşükte soğuk ve sert, sonda Class A sıcaklığı.'], ['Bias X', 'Lambaların zorlanınca davranışı. Yüksekte daha çok sıkışma.']]) +
    '<h3>Cab parametreleri</h3>' + sat([['Mic', 'Bas için 421 Dynamic, 47 Cond FET, 7 Dynamic ile başla.'], ['Distance', '1 ile 12 inç. Yakın: dolgun alt. Uzak: oda.'], ['Position', 'Koninin ortası parlak, kenarı koyu.'], ['Angle', '0° parlak, 45° yumuşak.'], ['Low Cut, High Cut', 'Basta High Cut 6 ile 9 kHz arası cızırtıyı temizler.'], ['Dual Cab Delay ve Pan', 'İki kabini sağa sola açar, gecikmeyle hizalar.']]) },
  { g: 'Ses', id: 'fx-sozluk', ad: 'Efekt parametreleri sözlüğü', oz: 'Mix, Headroom, Trails...', h:
    sat([['Mix', '%0 kuru, %100 yalnız efekt. Basta chorus %30 ile 40, delay %15 ile 25.'], ['Level', 'Bloğun çıkışı. Genelde 0.0 dB kalır.'], ['Headroom', 'Eksiye inince kir ekler, artıya çıkınca temizler. 0 orijinal pedal.'], ['Feedback', 'Tekrar sayısı.'], ['Time', 'ms ya da nota. Knob\'a basınca geçer. Notadayken TAP tempoya uyar.'], ['Speed, Rate', 'Modülasyon hızı. Hz ya da nota.'], ['Depth', 'Modülasyon derinliği.'], ['Predelay', 'Reverb başlamadan önceki boşluk. Notayı öne çıkarır.'], ['Decay', 'Reverb uzunluğu.'], ['Spread', 'Stereo açıklık.'],
      ['Low Cut, High Cut', 'Efektin alt ve üstünü keser. Basta delay ve reverb Low Cut\'ı 200 Hz civarı.'], ['Trails', 'Açıksa blok kapanınca kuyruk sürer. Kapalıysa keser.']]) +
    '<h3>Compressor</h3>' + sat([['Peak Reduction, Threshold, Sensitivity', 'Ne kadar sıkıştıracağı.'], ['Ratio', 'Eşiği aşanı ne oranda ezeceği. Basta 3:1 ve 4:1.'], ['Attack', 'Kısa: vuruşu ezer. Uzun: vuruş geçer. Slap\'te uzun tut.'], ['Release', 'Bırakma süresi. Kısa olursa pompalar.'], ['Gain, Level', 'Kaybolan seviyeyi geri verir. Açık kapalı aynı duyulana kadar ayarla.']]) },
  { g: 'Ses', id: 'dsp', ad: 'DSP bütçesi', oz: 'Neden gri görünüyor', h:
    '<p>HX Stomp\'ta tek işlemci var. Modeller sekmesindeki sayılar her bloğun ayırdığı payı gösterir, toplam yaklaşık 100.</p>' +
    sat([['Amp ve Preamp', 'Toplam en çok 2.'], ['Cab', 'En çok 2 Single Cab ya da 1 Dual Cab. IR blokları bu sınırı paylaşır.'], ['Poly efektler ve Feedbacker', 'Preset başına 1. Poly efektler bütçenin yarısını yer.'], ['Looper', 'Preset başına 1.'], ['Stereo', 'Mono\'nun yaklaşık iki katı.']]) +
    '<h3>Yer açmanın yolları</h3>' + mad(['Amp yerine Preamp kullan. SVT Nrm 35,6\'dan 24,9\'a iner.', 'Stereo sürümü yalnız gerçekten stereo çıkıyorsan seç.', 'Dynamic reverb yerine Ganymede ya da legacy Room.', 'Input bloğunun gate\'i bedava, ayrı gate bloğu koyma.', 'Tone Hammer\'a giderken amp ve cab\'e gerek yok.']) },
  { g: 'Ses', id: 'ir', ad: 'IR yükleme', oz: 'Kendi kabin sesin', h:
    adim(['Bilgisayara USB ile bağla, HX Edit\'i aç.', 'IRs sekmesine WAV ya da HIR dosyalarını sürükle.', 'Cihazda IR bloğu ekle, IR Select ile numarasını seç.']) +
    sat([['Yer', '128 IR.'], ['Biçim', 'WAV yüklenirken 48 kHz, 32 bit, mono, 2048 örneğe çevrilir.'], ['Parametreler', 'IR Select, Low Cut, High Cut, Mix, Level. Dual IR\'da Pan, Polarity, Delay.'], ['Dikkat', 'Preset başka cihaza gidince IR gitmez. Aynı numarada aynı IR olmalı.']]) },
  { g: 'Sahne', id: 'snapshots', ad: 'Snapshots', oz: 'Tek preset, üç ses', h:
    '<p>Snapshot, preset\'in o anki halinin fotoğrafıdır. Her preset\'te 3 tane var. Preset değiştirmediği için ses kesilmez, delay kuyruğu sürer.</p>' +
    sat([['Ne saklar', 'Blokların açık kapalı hali, atanmış parametre değerleri (en çok 64), Command Center değerleri, seçilirse tempo.'], ['Kur', 'Snapshot 1\'i ayarla. Snapshot 2\'ye geç, blokları değiştir. Kaydet.'], ['Parametreyi bağla', 'Knob\'a basılı tutup çevir. Artık o değer her snapshot\'ta ayrı.'], ['Kopyala', 'Kaynak tuşa dokunup beklerken hedefe kısa dokun, onayla.'], ['Yer değiştir', 'İki tuşa dokunup bekle, onayla.'], ['Ad ve renk', 'Preset List, Knob 2 ile snapshot, ACTION.'],
      ['Snapshot Edits: Recall', 'Değiştirip başka snapshot\'a geçsen de değişiklik durur. Kamera gri.'], ['Snapshot Edits: Discard', 'Geri dönünce kayıtlı hale döner. Kamera kırmızı.'], ['Bloğu dışarıda bırak', 'Bypass Assign içinde snapshot bypass kontrolünü Off yap. O blok snapshot\'tan etkilenmez.']]) },
  { g: 'Sahne', id: 'bypass', ad: 'Bypass Assign', oz: 'Bloğu tuşa bağla', h:
    '<p>Hızlı yol: Stomp modunda Edit view\'da bloğu seç, footswitch\'e 2 saniye dokun.</p>' + adim([`${K('PAGE ◀+PAGE ▶')}, Knob 1.`, 'Upper Knob ile bloğu seç.', 'Switch: FS1 ile FS5, EXP 1 ya da EXP 2. FS3, FS4, FS5 için görevleri Global Settings\'te Stomp olmalı.', 'Type: Latching (bas aç, bas kapa) ya da Momentary (basılıyken açık).']) +
    sat([['Bir tuşa birden çok blok', 'Aynı tuşa ata, birlikte açılıp kapanır. Birini önceden kapatırsan tuş ikisi arasında geçiş yapar.'], ['EXP ile', 'Pedal konumuna göre açılır. Position, Wait ve Behavior ayarı var.'], ['MIDI In', 'CC 0-63 kapatır, 64-127 açar.']]) },
  { g: 'Sahne', id: 'controller', ad: 'Controller Assign ve EXP', oz: 'Parametreyi pedala bağla', h:
    adim(['Edit view\'da parametrenin knob\'una basılı tut.', 'Controller: EXP 1, EXP 2, FS1-FS5, MIDI CC ya da Snapshot.', 'PAGE ▶: Min ve Max değerleri. Ters çalışsın istersen yerlerini değiştir.']) +
    sat([['Sınır', 'Preset başına 64 parametre.'], ['Kendiliğinden atananlar', 'Wah, Pitch Wham, Poly Wham EXP 1\'e. Volume ve Pan EXP 2\'ye.'], ['FS ile', 'Bir tuş iki değer arasında geçer. Örnek: Delay Mix %18 ve %35.'], ['Atanamayan', 'Cab mikrofon parametreleri EXP ve MIDI ile sürülmez.'], ['EXP konumu', 'Global Settings > EXP Pedals: snapshot, preset ya da global bazda hatırlanır.']]) },
  { g: 'Sahne', id: 'command', ad: 'Command Center', oz: 'MIDI, klavye kısayolu, HX komutları', h:
    `<p>${K('PAGE ◀+PAGE ▶')}, Knob 3. Komutları tuşlara, pedallara ya da preset açılışında kendiliğinden giden altı Instant yuvasına bağlarsın.</p>` +
    sat([['MIDI CC, CC Toggle', 'Başka pedalın efektini açar kapar.'], ['Bank/Prog', 'Başka cihazın preset\'ini değiştirir.'], ['Note On, MMC', 'DAW ve sampler.'], ['QWERTY Hotkey', 'USB\'den klavye tuşu gönderir. Bilgisayarda ya da iPad\'de nota sayfası çevirmek için denenir.'], ['HX Preset', 'Sonraki, önceki ya da belirli preset (01A ile 42C).'], ['HX Snapshot', 'Bas ve bırak için ayrı snapshot. Basılıyken Solo, bırakınca Ritim gibi.'], ['HX Looper', 'Play, Stop, Rec, Overdub, Play Once, Reverse, Half Speed, Undo.'], ['Instant Wait', '0 ile 1000 ms gecikme.']]) },
  { g: 'Sahne', id: 'tuner-tempo', ad: 'Tuner ve tempo', oz: 'Drop ve alt B dahil', h:
    sat([['Aç', 'FS3\'ü basılı tut. Snapshot ve Preset modunda FS4\'e TAP/Tuner ver.'], ['Output', 'Mute: sessiz akort.'], ['Type', 'Fine, Coarse ya da Strobe.'], ['Reference', '425 ile 455 Hz arası, varsayılan 440.'], ['Offsets', 'Telleri tek tek kaydır (sweetened tuning).'], ['Alt sınır', '21,83 Hz. Alt B teli (30,9 Hz) rahat okunur.'], ['Tempo', 'FS3\'e ritimle bas. Per Snapshot, Per Preset ya da Global saklanır (Global Settings > MIDI/Tempo > Tempo Select).']]) },
  { g: 'Sahne', id: 'looper', ad: 'Looper', oz: '1 Switch ve Shuffling', h:
    '<p>Looper bir bloktur. Zincire ekle, bir footswitch\'e ata.</p>' + '<h3>1 Switch Looper</h3>' + adim(['Bas: kayıt (kırmızı).', 'Bas: çalar (yeşil).', 'Bas: overdub (sarı). Her basış çalma ve overdub arasında geçer.', 'Basılı tut: son katmanı geri al. Bir daha tut: geri getir.', 'İki kez hızlı bas: durdur (beyaz).', 'Dururken basılı tut: sil.']) +
    sat([['Süre', 'Mono 60 sn, yarı hızda 120 sn. Stereo 30 ve 60 sn.'], ['Overdub', '%90 civarı: eski katmanlar yavaş yavaş söner.'], ['Yeri', 'Amfiden önce koyarsan kayıttan sonra tonu değiştirebilirsin. Sonda ise ses olduğu gibi kaydolur.']]) +
    '<h3>Shuffling Looper</h3><p>Slices seç, kaydet, çal. Loop dilimlenir ve karışık sırayla döner. Çalarken basınca sıra yeniden karışır. Mono 60 sn.</p>' },
  { g: 'Bağlantı', id: 'fs1', ad: 'Hotone FS-1 kurulumu', oz: 'FS4 ve FS5 olarak', h:
    adim(['HX Stomp kapalıyken FS-1\'i EXP 1/2 FS 4/5 jakına stereo (TRS) kabloyla tak. Mono kabloda tek tuş çalışır.', 'Global Settings > Preferences: EXP/FS Tip = FS4, EXP/FS Ring = FS5.', 'Global Settings > Footswitches: FS4 Function = TAP/Tuner, FS5 Function = Stomp 5.', 'Tuş bırakınca tetikleniyorsa Tip Polarity ve Ring Polarity\'yi Invert yap.', 'Play view\'da PAGE ile Snapshot moduna geç.']) +
    sat([['Sonuç', 'FS1, FS2, FS3 üç snapshot. FS4 tempo ve tuner. FS5 seçtiğin efekt.'], ['FS4, FS5 seçenekleri', 'TAP/Tuner, Stomp, Bank Up/Down, Preset Up/Down, Snapshot Up/Down, Next ve Previous Footswitch Mode, All Bypass, Toggle EXP 1/2.'], ['Bedeli', 'Jak dolduğu için aynı anda expression pedal takılmaz. Y kabloyla bir tuş ve bir pedal olur.']]) +
    uya('FS4\'ün fabrika görevi All Bypass. Değiştirmeden sahneye çıkarsan bastığın an bütün ses bypass olur.') },
  { g: 'Bağlantı', id: 'tone-hammer', ad: 'Tone Hammer V2 ile bağlama', oz: 'İki yol, hangisi ne zaman', h:
    '<h3>Yol 1: HX önce, Tone Hammer sonda</h3><p>Bas, HX Stomp, OUTPUT L/MONO, Tone Hammer, XLR ile FOH. En basit ve en sağlam yol. Bütün tonun son sözü Tone Hammer\'da.</p>' +
    mad(['Output Level: Inst.', 'Amp ve cab blokları kapalı ya da hiç yok. Preset\'lerde "Tone Hammer\'a" seçeneği bunu yapar.', 'Bypass\'taki ses ile preset sesi aynı seviyede olsun. HX yüksek çıkarsa Tone Hammer\'ın girişi kirlenir.', 'Chorus, delay ve reverb Tone Hammer\'dan önce kalır ve mono olur.']) +
    '<h3>Yol 2: Tone Hammer FX Loop\'ta</h3><p>SEND, Tone Hammer girişi. Tone Hammer hat çıkışı, RETURN L. HX\'e FX Loop bloğu ekle: önüne compressor, oktav, drive; arkasına chorus, delay, reverb. Çıkış HX\'in OUTPUT L ve R\'sinden stereo.</p>' +
    mad(['Send/Return seviyesi: Inst.', 'Tone Hammer\'ı FX Loop bloğuyla ayakla açıp kapatabilirsin.', 'FOH\'a TRS\'den XLR erkeğe kablo gerekir, 48V kapalı olmalı.', 'Tone Hammer\'ın XLR\'ı bu düzende efektsiz yedek hat olarak kalabilir.']) +
    ipu('Yalnız çalıyorsan Yol 1. Stereo in-ear ve bol efekt varsa Yol 2.') },
  { g: 'Bağlantı', id: '4cm', ad: 'Send, Return ve 4 kablo', oz: 'Gerçek amfinin preamp\'iyle', h:
    adim(['Bas, HX INPUT L/MONO.', 'HX SEND, amfi INPUT.', 'Amfi SEND, HX RETURN L.', 'HX OUTPUT L/MONO, amfi RETURN.']) +
    sat([['FX Loop bloğu', 'Amfinin preamp\'i zincirde bu bloğun yerindedir. Önündekiler preamp\'e girer, arkasındakiler sonra gelir.'], ['Send', 'Yalnız gönderir. Dry Thru, geçen sinyalin seviyesi.'], ['Return', 'Yalnız alır. Mix ile karıştırır.'], ['Seviye', 'Amfinin loop\'u line seviyesindeyse Return ve Output\'u Line yap.']]) +
    uya('Adında 4CM geçen fabrika preset\'leri bu kablolama olmadan ses vermez.') },
  { g: 'Bağlantı', id: 'usb', ad: 'USB ses kartı ve re-amp', oz: 'Kayıt kanalları', h:
    '<h3>HX\'ten bilgisayara</h3>' + sat([['USB 1/2', 'İşlenmiş ses, Path A.'], ['USB 3/4', 'Path B.'], ['USB 5/6', 'Kuru enstrüman (DI).'], ['USB 7/8', 'Kuru Return / Aux.']]) +
    '<h3>Bilgisayardan HX\'e</h3>' + sat([['USB 1/2', 'Main ve kulaklık. DAW çıkışı.'], ['USB 3/4', 'Send.'], ['USB 5/6', 'Input bloğu, re-amp için.'], ['USB 7/8', 'Ayrılmış.']]) +
    '<h3>Re-amp</h3>' + adim(['Kayıtta USB 1/2 ve USB 5/6\'yı iki ayrı kanala al.', 'Input bloğunda kaynağı USB 5/6 yap.', 'DAW\'da kuru kanalı USB 5/6\'ya gönder, yeni kanala USB 1/2\'yi kaydet.', 'Bitince Input\'u Main L/R\'ye geri al. Almazsan basın sesi gelmez.']) },
  { g: 'Ayarlar', id: 'global-settings', ad: 'Global Settings, tamamı', oz: 'Her sayfa, her ayar', h:
    `<p>${K('PAGE ◀+PAGE ▶')}, PAGE ▶, Knob 2. Alt menüyü Upper Knob seçer.</p><h3>Ins/Outs</h3>` +
    sat([['Input Level', 'Inst ya da Line.'], ['Output Level', 'Inst: pedal ve amfi. Line: mikser, ses kartı.'], ['Send/Return L ve R', 'Inst: pedal. Line: rack ya da line loop.'], ['Return Type', 'Return ya da Aux In.'], ['USB In 1/2 Trim', 'Bilgisayardan gelen sesin seviyesi, 0.0 dB.'], ['Phones Monitor', 'Kulaklığın dinlediği kaynak.'], ['Volume Control', 'VOLUME neyi kısar: Main ve kulaklık ya da yalnız kulaklık.']]) +
    '<h3>Preferences</h3>' + sat([['Bypass Type', 'Analog: true bypass. DSP: kuyruklar sürer.'], ['Snapshot Edits', 'Recall ya da Discard.'], ['Tempo Pitch', 'Authentic: tempo değişince pitch kayar. Transparent: kaymaz.'], ['EXP/FS Tip ve Ring', 'Jakın iki ucu: EXP ya da FS.'], ['Tip ve Ring Polarity', 'Ters çalışan tuş ve pedal için.'], ['Preset Number', '01A tarzı ya da 000-125.'], ['Snapshot Reselect', 'Aynı snapshot\'a tekrar basınca: Reload ya da Toggle Previous. İkincisi solo için çok pratik.'], ['Auto In-Z', 'First Block ya da First Enabled.'], ['Link Dual Cabs', 'İki kabinin ayarını birlikte çevirir.']]) +
    '<h3>Footswitches</h3>' + sat([['Stomp Select', 'Touch, Press ya da Both: dokunmak blok seçsin mi. Sahnede yalın ayak ya da ince tabanla istemeden seçiyorsan Press yap.'], ['FS3, FS4, FS5 Function', 'Tuşların görevi.']]) +
    '<h3>EXP Pedals</h3>' + sat([['EXP 1, EXP 2 Position', 'Per Snapshot, Per Preset ya da Global.']]) +
    '<h3>MIDI/Tempo</h3>' + sat([['MIDI Base Channel', 'Varsayılan 1.'], ['MIDI Thru', 'Açık ya da kapalı.'], ['Rx ve Tx MIDI Clock', 'Tempoyu dışarıdan al ya da dışarı ver.'], ['Tempo Select', 'Snapshot, preset ya da global.'], ['BPM', 'Elle tempo.'], ['USB MIDI', 'USB üzerinden MIDI.'], ['MIDI PC Rx ve Tx', 'Program Change alma ve gönderme.'], ['Snapshot CC Send', 'Snapshot değişince CC69 gönderir. Fabrika çıkışı Off.']]) +
    '<h3>Displays</h3>' + sat([['LED Rings', 'Dim/Bright ya da Off/Bright. Güneşte ikincisi.'], ['Tap LED', 'Yanıp sönen tempo ışığını kapatır.']]) +
    ipu('Sıfırlama: Global Settings içindeyken ACTION, Knob 1, sonra Knob 3. Preset\'ler etkilenmez.') },
  { g: 'Ayarlar', id: 'global-eq', ad: 'Global EQ', oz: 'Mekâna göre son dokunuş', h:
    '<p>Menu\'den açılır. Bütün preset\'lerin çıkışına uygulanır: üç parametrik bant, Low Cut ve High Cut. Tonu burada kurma, yalnız salonu düzelt.</p>' +
    sat([['Upper Knob', 'Çevir: bant. Bas: aç kapa.'], ['Knob 1, 2, 3', 'Freq, Q, Gain.'], ['Etkilemediği', 'Send ve USB çıkışları.'], ['Uğuldayan sahne', 'Low bandı 60 ile 90 Hz arasında tara, uğultuyu bulup 3 ile 5 dB indir.'], ['Boğuk salon', '250 Hz\'i 2 ile 3 dB indir.']]) + uya('Konserden sonra kapat. Ertesi gün bütün preset\'ler tuhaf gelirse ilk buraya bak.') },
  { g: 'Ayarlar', id: 'midi', ad: 'MIDI komutları', oz: 'CC tablosu', h:
    sat([['PC 0-125', 'Preset seçer.'], ['CC 1, CC 2', 'EXP 1, EXP 2.'], ['CC 49-53', 'FS1 ile FS5\'e basmak.'], ['CC 60', 'Looper: 0-63 Overdub, 64-127 Record.'], ['CC 61', 'Looper: 0-63 Stop, 64-127 Play.'], ['CC 62', 'Looper Play Once (64-127).'], ['CC 63', 'Looper Undo/Redo (64-127).'], ['CC 64', 'Tap Tempo (64-127).'], ['CC 65', 'Looper: 0-63 Forward, 64-127 Reverse.'], ['CC 66', 'Looper: 0-63 Full, 64-127 Half Speed.'], ['CC 68', 'Tuner aç kapa.'], ['CC 69', 'Snapshot: 0, 1, 2 doğrudan. 8 sonraki, 9 önceki.'], ['CC 70', 'Bütün cihazın bypass\'ı (iki yarı aralık, 0-63 ve 64-127).'], ['CC 71', 'Footswitch modu.'], ['CC 72', '0-63 önceki, 64-127 sonraki preset.'], ['CC 73', 'Play ve Edit view.'], ['CC 75-77', 'Knob 1, 2, 3.'], ['CC 81', '0-63 PAGE ◀, 64-127 PAGE ▶.'], ['CC 0, 3, 32', 'Ayrılmış, atama yapma.']]) },
  { g: 'Ayarlar', id: 'hx-edit', ad: 'HX Edit, yedek, firmware', oz: '3.80 güncel sürüm', h:
    '<p>28 Aralık 2026 itibarıyla son firmware 3.80 (19 Kasım 2024), son HX Edit 3.82.</p>' +
    adim(['HX Edit 3.82\'yi line6.com\'dan indir, hesabınla gir.', 'USB\'yi bilgisayara doğrudan tak.', 'File > Create Backup. Bunu her büyük değişiklikten sonra yap.', 'Güncelleme varsa HX Edit kendisi sorar ve yürütür. Kabloyu çekme.', 'Sonra FS2 ve FS3 basılıyken açıp fabrika ayarına dön.', 'File > Restore From Backup ile kendi preset\'lerini geri yükle.']) +
    sat([['3.80 ile gelenler', 'US Super Nrm ve Vib, German Xtra Red ve Blue, EV Panama Blue ve Red, dört yeni cab, Teardrop Bass Q.'], ['3.15 ve altından geçiş', 'Ekranda "Boot Failure" yazması beklenir. HX Edit\'te devam et.'], ['2.80 ve altından geçiş', 'Üç tur sürebilir, yarım saati aşabilir.'], ['Bildirilen sorun', 'M serisi Mac\'te HX Edit 3.80 bazı global ayarları yedekten eksik yükleyebiliyor. Global Settings\'i ayrıca not al.']]) },
  { g: 'Ayarlar', id: 'sorun', ad: 'Sorun giderme', oz: 'Ses yok, cızırtı, ters tuş', h:
    sat([['Hiç ses yok', 'Sırayla bak: VOLUME, tuner Mute, Input kaynağı USB 5/6\'da mı kalmış, preset 4CM mi, FX Loop bloğu boş mu, cihaz tam bypass\'ta mı.'], ['Ses var ama cılız', 'Output Level Inst iken Line girişe gidiyorsun.'], ['Cızırtı ve kırılma', 'Kırmızı bloğu bul, öncesinin Level\'ını düşür. Aktif basta Input Level\'ı Line dene.'], ['Drive çok tiz', 'Cab yok demektir. Cab ekle ya da Low and High Cut ile 6 kHz\'den kes.'], ['Model gri', 'DSP dolu. Stereo\'ları mono yap, Amp yerine Preamp seç.'], ['Tuş ters çalışıyor', 'Tip ya da Ring Polarity: Invert.'], ['FS-1\'in tek tuşu çalışıyor', 'Kablo mono. TRS kablo tak.'], ['Preset\'ler arası seviye farkı', 'Output bloğunun Level\'ı ya da amfinin Ch Vol\'u. EQ ile çözme.'], ['Uğultu', 'Aynı prizden besle, USB\'yi çıkarıp dinle, amfi Hum ve Ripple\'ını indir, Input gate aç.'], ['Oktav titriyor', 'Compressor\'ı oktavdan sonraya al, sap manyetiği, tek nota.'], ['Preset değişince boşluk', 'Normaldir. Şarkı içinde snapshot kullan.'], ['Ayarım kayboldu', 'E işareti varken preset değiştirmişsin. Alışkanlık: her değişiklikten sonra VIEW ve ACTION\'a iki kez bas.']]) },
];
const KONTROL_LISTESI = ['Yedek alındı (HX Edit)', 'Kendi adaptörü çantada', 'Global EQ kapalı', 'Output Level doğru: Tone Hammer Inst, mikser Line', 'FS4 TAP/Tuner, FS5 efekt', 'Preset seviyeleri prova odasında eşitlendi', 'TRS ve yedek enstrüman kablosu', '9V pil: Bas 1 ve Bas 2', 'Snapshot modu açık, ilk preset yüklü'];
