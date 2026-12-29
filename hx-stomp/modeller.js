// Model listesi (HX Stomp 3.80 kılavuzu) ve DSP payları (benvesco.com, 3.80.0 tablosu).
// Satır biçimi: ad | dayandığı cihaz | DSP mono (amfide Preamp) | DSP stereo (amfide Amp) | not. Boş DSP: tabloda yok.
const KATEGORI = [
  { id: 'bas-amp', ad: 'Bas amfileri', kisa: 'Bas amp', renk: 'amp', dsp: ['Preamp', 'Amp'], veri: `
Ampeg SVT Nrm|Ampeg SVT, normal kanal|24.87|35.56|Rock basın temel sesi. Kalın alt, hırlayan orta. Drive 5'ten sonra dişleri çıkar
Ampeg SVT Brt|Ampeg SVT, bright kanal|24.73|35.47|Nrm'in üst orta ve tizi öne çıkan hali. Pena ve yoğun miks için
Ampeg SVT-4 PRO|Ampeg SVT-4 PRO|21.80|22.00|Modern, tok, dahili 9 bant EQ'lu. Tam amfi olarak SVT'den çok daha az DSP yer
Ampeg B-15NF|Ampeg B-15NF Portaflex|15.08|28.29|Motown ve stüdyo sıcaklığı. Yumuşak atak, yuvarlak alt
US Dripman Nrm|Fender Bassman (Silverface)|22.00|33.33|Lambalı, açık karakterli Fender. Erken rock ve indie
Woody Blue|Acoustic 360|11.00|14.67|70'ler fusion ve funk. Variamp ile orta frekans oyması, belirgin homurtu
Agua Sledge|Aguilar Tone Hammer|13.33|13.33|Senin gerçek Tone Hammer'ının modeli. Pedal zincirdeyken ikisini üst üste kullanma
Agua 51|Aguilar DB51|25.20|25.33|Hi-fi temiz, geniş alt, cam gibi üst. Slap ve modern pop
Mandarin Bass 200|Orange AD200 MkIII|18.00|29.33|Tüylü, kalın İngiliz lambası. Stoner ve garage
Cali Bass|MESA/Boogie M9 Carbine|15.64|15.29|Sıkı, hızlı, modern. Beş ve altı telli için temiz alt
Cali 400 Ch1|MESA/Boogie Bass 400+, kanal 1|16.76|27.52|Lambalı Mesa'nın sakin kanalı
Cali 400 Ch2|MESA/Boogie Bass 400+, kanal 2|16.76|27.52|Daha kazançlı, sıcak kırılan kanal
G Cougar 800|Gallien-Krueger GK 800RB|14.67|20.40|Kuru, tok, hızlı transistör vuruşu. 80'ler rock, punk, pena
Del Sol 300|Sunn Coliseum 300|4.80|10.33|En ucuz bas amfisi. Dahili grafik EQ, temizden pusluya
Busy One Ch1|Pearce BC-1, kanal 1|9.67|10.67|Temiz, ayrıntılı preamp. Dahili limiter
Busy One Ch2|Pearce BC-1, kanal 2|9.33|10.67|Aynı preamp'in kazançlı kanalı
Busy One Jump|Pearce BC-1, iki kanal birden|18.33|18.67|İki kanalı karıştır: temiz alt, kirli üst` },
  { id: 'gitar-amp', ad: 'Gitar amfileri', kisa: 'Gitar amp', renk: 'amp', dsp: ['Preamp', 'Amp'], veri: `
US Deluxe Nrm|Fender Deluxe Reverb, normal|13.55|29.63|Clean için ilk durak. Pedalla çok iyi geçinir
US Deluxe Vib|Fender Deluxe Reverb, vibrato|19.55|33.61|Biraz daha parlak Deluxe
US Double Nrm|Fender Twin Reverb, normal|16.01|30.99|Kırılmayan, geniş clean
US Double Vib|Fender Twin Reverb, vibrato|18.76|33.32|Twin'in parlak kanalı
US Super Nrm|Fender Super Reverb, normal|17.33|29.33|3.80 ile geldi. Blues clean
US Super Vib|Fender Super Reverb, vibrato|20.00|33.33|3.80 ile geldi. Daha açık tiz
US Princess|Fender Princeton Reverb|20.00|33.33|Küçük, tatlı, erken kırılan clean
US Small Tweed|Fender Champ|15.83|16.12|Küçük amfi kiri. Kayıtta büyük duyulur
Tweed Blues Nrm|Fender Bassman, normal|16.08|31.01|Blues ve roots kırılması
Tweed Blues Brt|Fender Bassman, bright|16.08|30.99|Aynı amfinin parlak girişi
Fullerton Nrm|Fender 5C3 Tweed Deluxe, normal|16.00|37.33|Gevşek, tüylü tweed
Fullerton Brt|Fender 5C3 Tweed Deluxe, bright|16.00|37.33|Tweed'in parlak girişi
Fullerton Jump|Fender 5C3 Tweed Deluxe, jumped|21.33|37.33|İki giriş köprülü, en dolu tweed
GrammaticoLG Nrm|Grammatico LaGrange, normal|18.67|39.00|Butik tweed, geniş dinamik
GrammaticoLG Brt|Grammatico LaGrange, bright|18.67|39.00|Parlak girişi
GrammaticoLG Jmp|Grammatico LaGrange, jumped|24.67|39.00|Köprülü girişi
Grammatico GSG|Grammatico GSG100|29.33|41.33|D-style akıcı lead. Pahalı bir blok
Jazz Rivet 120|Roland JC-120|10.31|17.15|Steril, buz gibi clean. Pedal platformu, en ucuz clean amfi
Mail Order Twin|Silvertone 1484|22.27|33.35|Garage ve lo-fi
Soup Pro|Supro S6616|18.28|19.41|Kutu gibi, ortası öne çıkan erken rock
Stone Age 185|Gibson EH-185|19.24|33.79|Vintage caz ve blues
Voltage Queen|Victoria Vintage Queen|21.87|34.80|Sıcak, kolay kırılan butik
Divided Duo|÷13 JRT 9/15|16.16|28.73|Vox ile Fender arası
Interstate Zed|Dr Z Route 66|14.05|28.17|Sıkı, tok, dinamik
Derailed Ingrid|Trainwreck Express|18.80|33.67|Tuşeye çok duyarlı lead
Essex A15|Vox AC-15|14.80|27.32|Çan gibi, küçük Vox
Essex A30|Vox AC-30 Top Boost|16.05|30.32|Jangle ve U2 tarzı parlaklık
A30 Fawn Nrm|Vox AC-30 Fawn, normal|13.23|25.73|Daha koyu, erken Vox
A30 Fawn Brt|Vox AC-30 Fawn, bright|13.43|25.83|Parlak erken Vox
Matchstick Ch1|Matchless DC30, kanal 1|14.53|28.67|Rafine Vox tarzı
Matchstick Ch2|Matchless DC30, kanal 2|13.67|27.67|Daha tok kanal
Matchstick Jump|Matchless DC30, jumped|21.67|35.87|İki kanal birden
WhoWatt 100|Hiwatt DR-103|19.96|35.05|Sert, temiz, devasa. Bas için de denenir
Mandarin 80|Orange OR80|17.89|34.77|Kalın, tüylü İngiliz
Mandarin Rocker|Orange Rockerverb 100 MkIII|17.89|38.33|Modern Orange distortion
MOO)))N T Nrm|Sunn Model T, normal|22.67|35.33|Doom duvarı
MOO)))N T Brt|Sunn Model T, bright|21.33|35.33|Daha açık doom
MOO)))N T Jump|Sunn Model T, jumped|25.33|38.00|En kalın hali
Brit J45 Nrm|Marshall JTM-45, normal|17.97|32.37|Yumuşak ilk Marshall
Brit J45 Brt|Marshall JTM-45, bright|17.93|32.37|Parlak girişi
Brit Trem Nrm|Marshall JTM-50, normal|20.87|35.33|Klasik rock ritim
Brit Trem Brt|Marshall JTM-50, bright|20.87|35.33|Klasik rock lead
Brit Trem Jump|Marshall JTM-50, jumped|24.80|39.20|Köprülü girişi
Brit Plexi Nrm|Marshall Super Lead 100, normal|17.57|36.05|Koyu Plexi
Brit Plexi Brt|Marshall Super Lead 100, bright|22.83|36.80|Klasik rock denince akla gelen ses
Brit Plexi Jump|Marshall Super Lead 100, jumped|27.24|41.23|En dolu Plexi, pahalı
Brit P75 Nrm|Park 75, normal|17.57|32.51|Plexi'nin agresif kuzeni
Brit P75 Brt|Park 75, bright|17.57|32.51|Parlak girişi
Brit 2203|Marshall JCM800 100W|26.00|37.33|80'ler hard rock, 100 W
Brit 2204|Marshall JCM800 50W|24.61|35.41|80'ler hard rock, 50 W. Önüne Scream 808 koy
Placater Clean|Friedman BE-100, clean|14.00|27.33|Modern, tok clean
Placater Dirty|Friedman BE-100, BE/HBE|24.67|37.33|Modifiye Marshall. Hem ritim hem lead
Cartographer|Ben Adrian Cartographer|22.13|34.00|Orange ile Marshall arası
German Xtra Blue|Bogner Ecstasy 101B, mavi|22.67|36.00|3.80 ile geldi. Crunch
German Xtra Red|Bogner Ecstasy 101B, kırmızı|26.67|38.67|3.80 ile geldi. Akıcı lead
German Mahadeva|Bogner Shiva|23.35|37.69|Kalın, kremamsı lead
German Ubersonic|Bogner Überschall|19.35|34.97|Yıkıcı alt frekanslı high gain
Cali Texas Ch1|MESA/Boogie Lone Star, clean|20.00|33.33|Pahalı duyulan clean
Cali Texas Ch2|MESA/Boogie Lone Star, drive|24.00|37.33|Dolgun blues rock lead
Cali IV Rhythm 1|MESA/Boogie Mark IV, kanal I|19.00|34.67|Mark serisi clean
Cali IV Rhythm 2|MESA/Boogie Mark IV, kanal II|19.00|34.67|Mark serisi crunch
Cali IV Lead|MESA/Boogie Mark IV, lead|21.00|36.67|Prog lead. Cali Q Graphic ile birlikte kullan
Cali Rectifire|MESA/Boogie Dual Rectifier|23.67|35.63|2000'ler ağır ritim duvarı
Archetype Clean|PRS Archon, clean|17.67|30.73|Temiz ve tok, pedal sever
Archetype Lead|PRS Archon, lead|21.00|34.00|Sıkı, modern lead
ANGL Meteor|ENGL Fireball 100|22.87|33.33|Kuru, isabetli metal
Solo Lead Clean|Soldano SLO-100, clean|19.20|33.84|Rock clean
Solo Lead Crunch|Soldano SLO-100, crunch|19.20|33.84|80 ve 90'lar crunch
Solo Lead OD|Soldano SLO-100, overdrive|23.41|38.08|Şarkı söyleyen lead
EV Panama Blue|EVH 5150III 100, mavi|29.33|40.00|3.80 ile geldi. Crunch
EV Panama Red|EVH 5150III 100, kırmızı|38.67|49.33|3.80 ile geldi. En pahalı amfilerden biri
PV Panama|Peavey 5150|20.39|34.57|Metal ritmin standardı
PV Vitriol Clean|Peavey Invective, clean|29.33|41.33|Pahalı modern clean
PV Vitriol Crunch|Peavey Invective, crunch|35.33|49.33|Çok DSP ister
PV Vitriol Lead|Peavey Invective, lead|35.33|49.33|Djent. Çok DSP ister
Revv Gen Purple|Revv Generator 120, kanal 3|26.67|38.67|Sıkı, modern gain
Revv Gen Red|Revv Generator 120, kanal 4|26.67|38.67|Daha dolu, daha kazançlı
Das Benzin Mega|Diezel VH4, mega|21.33|33.33|Alman işi kalın ritim
Das Benzin Lead|Diezel VH4, lead|24.67|40.00|Alman işi lead
Line 6 Litigator|Line 6 özgün|22.47|22.67|Dumble esintili. İyi ses, düşük DSP
Line 6 Ventoux|Line 6 özgün|24.00|24.00|Orange ve Tweed karışımı
Line 6 Elmsley|Line 6 özgün|24.00|41.33|Kenarda kırılan butik
Line 6 Elektrik|Line 6 özgün|18.83|23.93|Yırtıcı high gain
Line 6 Doom|Line 6 özgün|19.40|30.53|Koyu ve ağır
Line 6 Epic|Line 6 özgün|23.01|27.93|Uzayan lead
Line 6 2204 Mod|Line 6 özgün|24.40|27.67|Sıcak modifiye JCM800
Line 6 Fatality|Line 6 özgün|23.99|29.13|Kontrollü metal
Line 6 Badonk|Line 6 özgün|22.00|21.67|Kalın djent, düşük DSP
Line 6 Clarity|Line 6 özgün (Catalyst)|22.00|22.67|Catalyst serisinin clean kanalı
Line 6 Aristocrat|Line 6 özgün (Catalyst)|31.33|31.33|Boutique kırılma
Line 6 Carillon|Line 6 özgün (Catalyst)|30.00|30.00|Class A çanı
Line 6 Voltage|Line 6 özgün (Catalyst)|34.00|34.00|Rock crunch
Line 6 Kinetic|Line 6 özgün (Catalyst)|30.00|30.00|Lead odaklı
Line 6 Oblivion|Line 6 özgün (Catalyst)|35.33|36.00|En kazançlı Catalyst` },
  { id: 'bas-cab', ad: 'Bas kabinleri', kisa: 'Bas cab', renk: 'cab', veri: `
8x10 SVT AV|Ampeg SVT-810AV|3.33|6.67|Buzdolabı. Rock ve metalin varsayılanı
4x10 Garden|Eden D410XLT|3.33|6.67|Açık üst orta, net atak. Slap ve modern
4x10 Ampeg Pro|Ampeg PR-410HLF|3.33|6.67|Tok alt, dengeli orta
6x10 Cali Power|MESA/Boogie PowerHouse|3.33|6.67|Geniş ve gür
1x15 Ampeg B-15|Ampeg B-15|3.33|6.67|Yuvarlak ve sıcak. Motown, reggae
2x15 Brute|MESA/Boogie EV 2x15|3.33|6.67|Derin, ağır, yavaş atak
2x15 US Dripman|Fender Bassman JBL D130|3.33|6.67|Vintage, parlak konili 15'lik
1x12 Epicenter|Epifani Ultralight|3.33|6.67|Küçük, düzgün, hi-fi. Akor ve melodi` },
  { id: 'gitar-cab', ad: 'Gitar kabinleri', kisa: 'Gitar cab', renk: 'cab', veri: `
Soup Pro Ellipse|Supro S6616, 6x9"|3.33|6.67|Kutu gibi orta
1x8 Small Tweed|Fender Champ|3.33|6.67|Küçük, dar bant
1x10 US Princess|Fender Princeton Reverb|3.33|6.67|Tatlı clean
1x12 Fullerton|Fender 5C3 Tweed Deluxe|3.33|6.67|Tweed
1x12 Grammatico|Grammatico LaGrange|3.33|6.67|Butik tweed
1x12 US Deluxe|Fender Deluxe Oxford|3.33|6.67|Clean için güvenli seçim
1x12 Open Cast|Özel arkası açık, EVM12L|3.33|6.67|Sıkı ve düz
1x12 Open Cream|Özel arkası açık, G12M-65|3.33|6.67|Yumuşak orta
1x12 Cali EXT|MESA/Boogie Extension EVM12L|3.33|6.67|Kapalı, güçlü
1x12 Cali IV|MESA/Boogie MkIV Combo|3.33|6.67|Lead
1x12 Blue Bell|Vox AC-15 Blue Alnico|3.33|6.67|Çan gibi tiz
2x12 Blue Bell|Vox AC-30 Fawn Blue Alnico|3.33|6.67|Jangle
2x12 Silver Bell|Vox AC-30TB Silver Alnico|3.33|6.67|Parlak Vox
2x12 Match H30|Matchless DC30 G12H-30|3.33|6.67|Tok
2x12 Match G25|Matchless DC30 G12M|3.33|6.67|Yumuşak
2x12 Double C12N|Fender Twin C12N|3.33|6.67|Geniş clean
2x12 Interstate|Dr Z Z Best V30|3.33|6.67|Güçlü orta
2x12 Jazz Rivet|Roland JC-120|3.33|6.67|Düz, soğuk clean
2x12 Mail C12Q|Silvertone 1484|3.33|6.67|Garage
2x12 Mandarin30|Orange V30|3.33|6.67|Sıkı crunch
4x10 Tweed P10R|Fender Bassman P10R|3.33|6.67|Blues. Vintage bas için de denenir
4x10 US Super|Fender Super Reverb|3.33|6.67|3.80 ile geldi
4x12 WhoWatt|Hiwatt AP Fane|3.33|6.67|Sert ve net
4x12 Greenback20|Marshall Basketweave G12M-20|3.33|6.67|Erken kırılan
4x12 Greenback25|Marshall Basketweave G12M-25|3.33|6.67|Klasik rock. Eski fabrika preset'lerinde en çok kullanılan cab
4x12 Greenback30|Marshall Basketweave G12H-30|3.33|6.67|Biraz daha sıkı alt
4x12 1960A T75|Marshall 1960A G12T-75|3.33|6.67|Oyuk orta, 80'ler
4x12 Blackback30|Park 75 G12H-30|3.33|6.67|Kalın vintage
4x12 Brit V30|Marshall 1960AV V30|3.33|6.67|Öne çıkan üst orta
4x12 Cali V30|MESA/Boogie 4FB V30|3.33|6.67|Modern metalin standardı
4x12 Mandarin EM|Orange Eminence|3.33|6.67|Koyu
4x12 MOO)))N T75|Sunn G12T-75|3.33|6.67|Doom
4x12 Cartog Guv|Modifiye Lee Jackson, Eminence Governor|3.33|6.67|3.80 ile geldi
4x12 Cartog C90|Modifiye Lee Jackson, Mesa C90|3.33|6.67|3.80 ile geldi
4x12 Uber T75|Bogner Uberkab G12T-75|3.33|6.67|Geniş metal
4x12 Uber V30|Bogner Uberkab V30|3.33|6.67|Sıkı metal
4x12 XXL V30|ENGL XXL V30|3.33|6.67|Büyük kutu, derin alt
4x12 SoloLead EM|Soldano Eminence|3.33|6.67|3.80 ile geldi` },
  { id: 'mic', ad: 'Mikrofonlar', kisa: 'Mic', renk: 'cab', veri: `
57 Dynamic|Shure SM57|||Üst orta vurgusu. Pena ve atak için
421 Dynamic|Sennheiser MD 421|||Bas için ilk denemen gereken: dolu ve net
7 Dynamic|Shure SM7B|||Yumuşak tiz, dengeli
906 Dynamic|Sennheiser e906|||Gitar kabini için
30 Dynamic|Heil PR 30|||Geniş bant dinamik
40 Dynamic|Heil PR 40 (bas cab)|||Derin alt, açık üst
52 Dynamic|Shure Beta 52A (bas cab)|||Oyuk orta, büyük alt
112 Dynamic|AKG D112 (bas cab)|||Alt vuruşu belirgin
D6 Dynamic|Audix D6 (bas cab)|||Hazır EQ'lu gibi: alt ve tık sesi
88 Dynamic|Beyerdynamic M88TG (bas cab)|||Doğal ve tok
121 Ribbon|Royer R-121|||Koyu, yumuşak. Sert tizleri alır
160 Ribbon|Beyerdynamic M 160|||Net ribbon
4038 Ribbon|Coles 4038|||Çok koyu ve vintage
84 Ribbon|AEA R84|||Geniş ve sıcak
414 Cond|AKG C414|||Ayrıntılı ve açık
47 Cond FET|Neumann U47 FET|||Stüdyo bas kabininin klasiği
67 Cond|Neumann U67|||Sıcak kondenser` },
  { id: 'drive', ad: 'Drive, distortion, fuzz', kisa: 'Drive', renk: 'drive', veri: `
Obsidian 7000|Darkglass B7K Ultra|10.51|19.80|Modern metal ve prog bas. Blend ile temiz alt korunur
ZeroAmp Bass DI|Tech 21 SansAmp Bass Driver DI V1|9.33|16.67|Hazır rock bas sesi. Amfisiz çalışır
Regal Bass DI|Noble Preamp Bass DI|10.00|18.00|Lambalı DI rengi. Kir değil, ağırlık ekler
Ampeg Scrambler|Ampeg Scrambler Bass Overdrive|16.67|31.67|Blend'li bas overdrive. Karakterli ama pahalı
Clawthorn Drive|Wounded Paw Battering Ram|17.87|34.33|Overdrive, fuzz ve oktav bir arada
Kinky Boost|Xotic EP Booster|6.80|12.13|Hep açık boost. Tona dolgunluk verir
Deranged Master|Dallas Rangemaster|6.93|12.33|Tiz boost
Minotaur|Klon Centaur|11.40|21.67|Şeffaf boost. Solo öne çıkarma
Teemah!|Paul Cochrane Timmy|7.40|13.67|Ayrı bas ve tiz ayarlı düşük gain
Heir Apparent|Analogman Prince of Tone|10.00|20.00|Üç modlu Bluesbreaker tarzı
Tone Sovereign|Analogman King of Tone|20.00|38.00|İki kanal birden, pahalı
Alpaca Rogue|Way Huge Red Llama (mod)|10.67|19.33|Tüylü, amfi gibi kırılan
Compulsive Drive|Fulltone OCD|5.95|10.77|Dinamik overdrive. Basta altı çok kaybettirmez
Dhyana Drive|Hermida Zendrive|8.67|15.67|Vokal gibi lead
Horizon Drive|Horizon Precision Drive|16.00|29.33|Metal sıkılaştırıcı, dahili gate
Valve Driver|Chandler Tube Driver|12.71|24.37|Bas ve tiz ayarlı lamba kiri
Top Secret OD|DOD OD-250|6.13|11.04|Yalın overdrive
Prize Drive|Nobels ODR-1|20.00|38.00|Alt frekansı koruyan yeşil OD. Pahalı
Scream 808|Ibanez TS808|7.33|13.44|High gain önünde sıkılaştırıcı
Pillars|EarthQuaker Plumes|10.67|20.00|Açık karakterli TS
Hedgehog D9|Maxon SD9|5.77|10.43|Keskin distortion
Stupor OD|BOSS SD-1|7.71|14.47|Asimetrik klasik overdrive
Deez One Vintage|BOSS DS-1 (Japon)|11.60|21.87|Oyuk orta, 80'ler
Deez One Mod|BOSS DS-1 (Keeley)|11.60|21.87|Daha dolu DS-1
Ratatouille Dist|Pro Co RAT (LM308)|11.33|21.33|Vintage RAT
Vermin Dist|Pro Co RAT|5.99|10.79|Ucuz RAT. Paralel yolda bas için çok iyi
Vital Dist|EarthQuaker Life, distortion|20.67|40.00|Oktavlı distortion, pahalı
Vital Boost|EarthQuaker Life, boost|7.33|12.67|Tek düğmeli boost
KWB|Benadrian Kowloon Walled Bunny|10.73|20.07|Diyot seçmeli distortion
Legendary Drive|Carvin VLD1 Legacy|21.33|41.33|Preamp gibi lead, pahalı
Swedish Chainsaw|BOSS HM-2|7.33|13.33|İsveç death metal testeresi
Arbitrator Fuzz|Arbiter Fuzz Face|6.35|11.72|60'lar fuzz
Pocket Fuzz|Jordan Boss Tone|6.67|12.00|Cızırtılı, küçük fuzz
Bighorn Fuzz|EHX Ram's Head Big Muff '73|10.67|20.00|Uzayan, yumuşak fuzz
Triangle Fuzz|EHX Big Muff Pi|10.00|18.79|Klasik Muff. Basta paralel kullan
Dark Dove Fuzz|EHX Russian Big Muff|13.33|25.33|Alt frekansı bol Muff. Basçı favorisi
Ballistic Fuzz|Euthymia ICBM|16.00|29.33|Kalın Muff türevi
Industrial Fuzz|Z.Vex Fuzz Factory|12.79|23.47|Osilasyonlu, kontrolsüz
Tycoctavia Fuzz|Tycobrahe Octavia|6.81|12.57|Üst oktavlı fuzz
Wringer Fuzz|Modifiye BOSS FZ-2|15.76|24.57|Duvar gibi fuzz
Thrifter Fuzz|Line 6 özgün|12.00|22.73|Notch ayarlı ikinci el karakteri
Xenomorph Fuzz|Subdecay Harmonic Antagonizer|13.33|24.67|Synth fuzz
Megaphone|Megafon|4.55|6.87|Dar bant efekt
Bitcrusher|Line 6 özgün|6.73|12.20|Dijital bozulma` },
  { id: 'dinamik', ad: 'Compressor ve gate', kisa: 'Dynamics', renk: 'dyn', veri: `
LA Studio Comp|Teletronix LA-2A|7.71|14.40|Bas için ilk seçim. Yavaş, müzikal, neredeyse hatasız
Rochester Comp|Ashly CLX-52 (Billy Sheehan ile)|6.00|12.00|Tam kontrollü bas kompresörü. Sıkı, rock
3-Band Comp|Line 6 özgün|5.33|10.67|Alt, orta ve üstü ayrı sıkıştırır. Yoğun mikste bas için güçlü
Ampeg Opto Comp|Ampeg Opto Comp|8.00|12.67|Üç düğme ve Blend. Kolay
Kinky Comp|Xotic SP Compressor|7.13|13.47|Mix'li, şeffaf. Slap ve funk
Deluxe Comp|Line 6 özgün|2.33|3.96|En ucuz tam donanımlı kompresör
Red Squeeze|MXR Dyna Comp|11.96|16.31|Belirgin sıkma. Country ve funk gitar
Noise Gate|Line 6 özgün|3.87|2.16|Yumuşak gate. Drive'dan önce
Hard Gate|Line 6 özgün|1.55|2.91|Aç ve kapa eşiği ayrı. Metal
Horizon Gate|Horizon Precision Drive gate|4.00|6.67|Tek düğmeli hızlı gate
Autoswell|Line 6 özgün|2.40|2.87|Atağı yok eder, volüm pedalı etkisi
Feedbacker|Line 6 özgün|29.33|35.79|Yapay feedback. Tek ve pahalı` },
  { id: 'eq', ad: 'EQ', kisa: 'EQ', renk: 'eq', veri: `
Parametric|Line 6 özgün|3.25|3.36|Tam kontrol: üç bant, Low Cut ve High Cut. Çoğu iş için yeter
Simple EQ|Line 6 özgün|1.71|2.17|Üç bant, en ucuz. Solo boost için ideal
Low and High Cut|Line 6 özgün|2.67|3.00|Dipteki uğultuyu ve üstteki cızırtıyı keser
Low/High Shelf|Line 6 özgün|2.89|3.61|Geniş alt ve üst dokunuş
Tilt|Line 6 özgün|2.67|3.00|Tek düğmeyle koyu ya da parlak
10 Band Graphic|MXR 10-Band|2.43|3.55|Görerek EQ. 31 Hz bandı beş ve altı telli için işe yarar
Cali Q Graphic|MESA/Boogie Mark IV Graphic EQ|2.84|3.99|V şekli için klasik beş bant
Acoustic Sim|Line 6 özgün|9.33|16.67|Elektro gitarı akustiğe benzetir` },
  { id: 'mod', ad: 'Modulation', kisa: 'Mod', renk: 'mod', veri: `
70s Chorus|BOSS CE-1|6.92|12.56|Kalın, sıcak. Bas için güvenli chorus
Chorus|Line 6 özgün|4.49|7.31|Her ayarı açık, ucuz
PlastiChorus|Modifiye Arion SCH-Z|7.33|13.67|Tatlı dönüş hissi
Ampeg Liquifier Chorus|Ampeg Liquifier|12.00|22.67|Bas için tasarlanmış çift chorus
Trinity Chorus|Dytronics Tri-Stereo||10.12|80'ler stüdyo genişliği. Yalnız stereo
4-Voice Chorus|Line 6 özgün|5.33|6.67|Ucuz ve geniş
Script Mod Phase|MXR Phase 90|3.07|4.69|Tek düğmeli phaser. Funk bas
Pebble Phaser|EHX Small Stone|5.33|9.33|Koyu, derin phaser
Ubiquitous Vibe|Shin-ei Uni-Vibe|3.92|6.23|60'lar döner his
FlexoVibe|Line 6 özgün|3.33|4.67|Esnek vibe
Deluxe Phaser|Line 6 özgün|4.07|6.93|Her ayarı açık phaser
Gray Flanger|MXR 117 Flanger|9.93|18.31|Jet sesi
Harmonic Flanger|A/DA Flanger|9.19|16.75|Derin tarama
Courtesan Flange|EHX Deluxe Electric Mistress|9.35|16.92|Yumuşak, parıltılı
Dynamix Flanger|Line 6 özgün|5.20|7.07|Zarfa duyarlı
Optical Trem|Fender optik tremolo|2.28|2.97|Klasik amfi tremolosu
60s Bias Trem|Vox AC-15 tremolo|3.07|4.68|Yumuşak dalga
Tremolo/Autopan|BOSS PN-2|1.93|2.60|Stereo gezinme
Harmonic Tremolo|Line 6 özgün|3.33|4.67|Alt ve üst sırayla
Bleat Chop Trem|Lightfoot Labs Goatkeeper|1.60|2.27|Desenli kesik tremolo
Bubble Vibrato|BOSS VB-2|7.01|12.65|Pitch vibrato
Vibe Rotary|Fender Vibratone||13.43|Döner hoparlör
122 Rotary|Leslie 122||13.35|Org tarzı
145 Rotary|Leslie 145||13.45|Biraz daha sert Leslie
Triple Rotary|Yamaha RA-200||17.33|Üç rotorlu, geniş
Retro Reel|Line 6 özgün|6.67|13.33|Bant dalgalanması
Double Take|Line 6 özgün|17.07|18.80|İkinci çalan etkisi
Poly Detune|Line 6 özgün|48.00||Bütçenin yarısı
AM Ring Mod|Line 6 özgün|3.37|4.61|Robotik
Pitch Ring Mod|Line 6 özgün|10.67|7.60|Notayı izleyen ring mod` },
  { id: 'delay', ad: 'Delay', kisa: 'Delay', renk: 'delay', veri: `
Simple Delay|Line 6 özgün|4.43|6.07|Temiz tekrar. 223 fabrika preset'inin 36'sında
Transistor Tape|Maestro Echoplex EP-3|8.25|15.55|Sıcak bant. Mikste yer kaplamaz
Adriatic Delay|BOSS DM-2, Adrian mod|8.73|16.48|Koyu analog
Bucket Brigade|BOSS DM-2|7.52|13.93|Analog, kısa tekrar
Elephant Man|EHX Deluxe Memory Man|8.03|14.09|Modülasyonlu analog
Cosmos Echo|Roland RE-201 Space Echo|14.13|25.60|Çok kafalı bant. Dub
Ducked Delay|TC Electronic 2290|3.81|5.97|Çalarken geri çekilir. Solo için akıllı seçim
Vintage Digital|Line 6 özgün|5.24|9.52|80'ler rack delay
Dual Delay|Line 6 özgün|4.48|9.33|Sol ve sağ ayrı süre
Ping Pong|Line 6 özgün|2.62|5.47|En ucuz stereo delay
Mod/Chorus Echo|Line 6 özgün|4.43|8.37|Tekrarlara chorus
Multitap 4|Line 6 özgün|7.34|15.29|Dört vuruş
Multitap 6|Line 6 özgün|9.43|19.64|Altı vuruş
Sweep Echo|Line 6 özgün|6.37|12.09|Süpürülen filtre
Reverse Delay|Line 6 özgün|5.33|9.33|Ters tekrar
Vintage Swell|Line 6 özgün|5.40|9.73|Atağı silinen tekrar
Pitch Echo|Line 6 özgün|9.60|16.80|Her tekrarda pitch
Harmony Delay|Line 6 özgün|8.63|17.97|Diyatonik tekrar
Adriatic Swell|Line 6 özgün|8.53|14.93|Swell'li analog
Multi Pass|Line 6 özgün|7.33|8.67|Filtreli çoklu tekrar
Heliosphere|Line 6 özgün|16.00|29.33|Delay ve reverb tek blokta
Poly Sustain|Line 6 özgün|53.33|62.49|Notayı dondurur, bütçenin yarısı
Glitch Delay|Line 6 özgün|8.67|13.33|Kes yapıştır tekrar
Euclidean Delay|Line 6 özgün|14.00|14.00|Ritim deseni
ADT|Line 6 özgün|14.67|24.00|Yapay çift kayıt
Crisscross|Line 6 özgün|10.67|12.00|Çapraz stereo
Tesselator|Line 6 özgün|6.67|8.67|Yığılan tekrar
Ratchet|Line 6 özgün|6.67|8.67|Hızlanan bölünme` },
  { id: 'reverb', ad: 'Reverb', kisa: 'Reverb', renk: 'reverb', veri: `
Dynamic Ambience|Line 6 özgün|13.33|14.00|Yeni nesilin en ucuzu. Basa hava verir, çamurlaştırmaz
Dynamic Room|Line 6 özgün|21.33|21.33|Gerçekçi oda
Dynamic Hall|Line 6 özgün|20.67|20.67|Geniş salon
Dynamic Plate|Line 6 özgün|24.00|24.00|Vokal ve lead plate
Dynamic Bloom|Line 6 özgün|28.00|28.00|Yavaş açılan
Shimmer|Line 6 özgün|24.00|24.00|Oktavlı parıltı
Hot Springs|Line 6 özgün|21.33|21.33|Yay reverb
Nonlinear|Line 6 özgün|30.67|34.00|80'ler gate reverb
Glitz|Line 6 özgün|11.33|13.67|Modülasyonlu, uzun
Ganymede|Line 6 özgün|10.00|17.67|Ambient için en ucuz özgün reverb
Searchlights|Line 6 özgün|16.67|17.33|Dönen uzay
Plateaux|Line 6 özgün|13.33|16.67|Pitch kaydırmalı
Double Tank|Line 6 özgün|18.33|19.00|Zengin plate` },
  { id: 'pitch', ad: 'Pitch ve synth', kisa: 'Pitch', renk: 'pitch', veri: `
Boctaver|BOSS OC-2|5.33|10.67|Basçının oktavı. Tek nota, orta pozisyonda çal
Simple Pitch|Line 6 özgün|7.07|13.33|Tek aralık, cent ayarlı
Dual Pitch|Line 6 özgün|9.47|18.67|İki aralık
Pitch Wham|DigiTech Whammy|6.13|8.80|Pedalla kaydırma. EXP 1'e kendiliğinden atanır
Twin Harmony|Eventide H3000|8.80|17.07|Tona göre iki ses armoni
3 OSC Synth|Line 6 özgün|8.71|18.13|Üç osilatör, temiz tek nota ister
Poly Pitch|Line 6 özgün|53.33|62.48|Akorda çalışır. Preset başına bir tane
Poly Wham|Line 6 özgün|53.33|62.48|Akorlu whammy
Poly Capo|Line 6 özgün|48.00|56.23|Sanal akort değiştirme
12 String|Line 6 özgün|50.67|59.36|On iki telli etkisi
3 Note Generator|Line 6 özgün|9.67|9.67|Sabit pad akoru
4 OSC Generator|Line 6 özgün|10.00|10.00|Drone üreteci` },
  { id: 'filter', ad: 'Filter', kisa: 'Filter', renk: 'filter', veri: `
Mutant Filter|Mu-Tron III|2.39|3.51|Klasik envelope filter. Funk bas için ilk seçim
Mystery Filter|Korg A3|2.41|3.48|90'lar tarzı, daha ince ayar
Autofilter|Line 6 özgün|3.73|5.67|Attack, decay ve frekans tam kontrol
Asheville Pattrn|Moog MF-105M MuRF|12.33|17.00|Desenli filtre dizisi` },
  { id: 'wah', ad: 'Wah', kisa: 'Wah', renk: 'filter', veri: `
Teardrop Bass Q|Dunlop 105Q (mod)|4.00|4.00|3.80 ile geldi. Alt frekansı koruyan bas wah'ı
UK Wah 846|Vox V846|3.80|3.99|Klasik gitar wah'ı
Teardrop 310|Dunlop Cry Baby Fasel 310|3.80|3.99|Tok Cry Baby
Fassel|Dunlop Cry Baby Super|1.71|3.99|Yuvarlak
Weeper|Arbiter Cry Baby|1.71|3.99|Vintage
Chrome|Vox V847|1.71|3.99|Parlak
Chrome Custom|Modifiye Vox V847|1.71|3.99|Daha dolu V847
Throaty|RMC Real McCoy 1|1.71|3.99|Gırtlaktan
Vetta Wah|Line 6 özgün|1.71|3.99|Temiz tarama
Colorful|Colorsound Wah-fuzz|1.71|3.99|Dar ve keskin
Conductor|Maestro Boomerang|1.71|3.99|70'ler` },
  { id: 'diger', ad: 'Volume, looper, send', kisa: 'Diğer', renk: 'util', veri: `
Volume Pedal|Line 6 özgün|0.47|0.61|EXP 2'ye kendiliğinden atanır
Gain|Line 6 özgün|0.47|0.68|Temiz seviye bloğu. Solo boost için en ucuz yol
Pan|Line 6 özgün||0.69|Sağ sol dengesi
Stereo Width|Line 6 özgün||1.47|Stereo genişliği. 0'da mono
Stereo Imager|Line 6 özgün|3.61|6.67|Monodan yapay genişlik
1 Switch Looper|Line 6 özgün|7.04|7.04|Tek tuşlu looper. Mono 60 sn, stereo 30 sn
Shuffling Looper|Line 6 özgün|10.67|16.00|Loop'u dilimleyip karıştırır
Send|Harici çıkış|||SEND jakına sinyal gönderir
Return|Harici giriş|||RETURN jakından sinyal alır
FX Loop|Send ve Return birlikte|||Harici pedalı zincirin istediğin yerine koyar` },
];
KATEGORI.forEach(k => {
  k.liste = k.veri.trim().split('\n').map(s => {
    const [ad, temel, m, st, not] = s.split('|');
    return { ad, temel, m: m ? +m : null, st: st ? +st : null, not, kat: k.id, renk: k.renk };
  });
  delete k.veri;
});
const MODEL = {};
KATEGORI.forEach(k => k.liste.forEach(x => { MODEL[x.ad] = x; }));
const LEGACY = [
  ['Distortion', 'Tube Drive, Screamer, Overdrive, Classic Dist, Heavy Dist, Colordrive, Buzz Saw, Facial Fuzz, Jumbo Fuzz, Fuzz Pi, Jet Fuzz, L6 Drive, L6 Distortion, Sub Oct Fuzz, Octave Fuzz, Bronze Master, Killer Z'],
  ['Dynamics', 'Tube Comp, Red Comp, Blue Comp, Blue Comp Treb, Vetta Comp, Vetta Juice, Boost Comp'],
  ['Modulation', 'Pattern Tremolo, Panner, Bias Tremolo, Opto Tremolo, Script Phase, Panned Phaser, Barberpole, Dual Phaser, U-Vibe, Phaser, Pitch Vibrato, Dimension, Analog Chorus, Tri Chorus, Analog Flanger, Jet Flanger, AC Flanger, 80A Flanger, Frequency Shift, Ring Modulator, Rotary Drum, Rotary Drum/Horn, Tape Eater, Warble-Matic, Random S&H, Sweeper'],
  ['Delay', 'Ping Pong, Dynamic, Stereo, Digital, Dig w/Mod, Reverse, Lo Res, Tube Echo, Tape Echo, Sweep Echo, Echo Platter, Analog Echo, Analog w/Mod, Auto-Volume Echo, Multi-Head, Bubble Echo, Phaze Eko'],
  ['Reverb', "Plate, Room, Chamber, Hall, Echo, Tile, Cave, Ducking, Octo, '63 Spring, Spring, Particle Verb"],
  ['Pitch/Synth', 'Bass Octaver, Smart Harmony, Octi Synth, Synth O Matic, Attack Synth, Synth String, Growler, Buzz Wave, Rez Synth, Seismik Synth, Analog Synth, Synth Lead, String Theory, Synth FX, Saturn 5 Ring Mod, Synth Harmony, Double Bass'],
  ['Filter', 'Voice Box, V Tron, Q Filter, Seeker, Obi Wah, Tron Up, Tron Down, Throbber, Slow Filter, Spin Cycle, Comet Trails'],
];
