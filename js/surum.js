/* Sürümler ve yenilikler (en yeni en üstte).
   Yeni sürüm çıkarırken yalnızca buraya, listenin en üstüne bir kayıt eklemek yeter: önbellek sürümü
   de buradan gelir, açık olan uygulamalar yeni sürümü görüp "Güncelleme hazır" der.
   Liste JSON biçiminde ve işaretlerin arasında durur; güncelleme denetimi bu dosyanın sunucudaki
   halini okur. */

const SURUMLER = /*SURUMLER*/[
{
  "surum": "2.15.5",
  "tarih": "2026-12-20",
  "baslik": "Çamın altında",
  "notlar": ["🎁 Çamın altındaki kırmızı kutuda küçük bir sürpriz var." ]
},
{
  "surum": "2.15.4",
  "tarih": "2026-12-20",
  "baslik": "Kıvrılan kuyruklar",
  "notlar": [
    "🐾 Luna, Vesper ve Güçlü otururken kuyrukları artık patilerinin önüne geçmeden yanlarına kıvrılıyor."
  ]
},
{
  "surum": "2.15.3",
  "tarih": "2026-12-20",
  "baslik": "Yıldızların altında",
  "notlar": [
    "🎄 Karlı yamaca ışıklı bir ev, süslü bir çam ve altı hediye geldi. Kırmızı kutunun sürprizi yakında açıklanacak.",
    "✨ Gece Kuzey Yıldızı’na dokununca evin ışıkları değişiyor. Noel Baba ara sıra gökyüzünden geçiyor.",
    "🐾 Luna, Vesper ve Güçlü’nün çizgileri karda daha belirgin. Soğukta nefeslerini bile görebilirsin."
  ]
},
{
  "surum": "2.15.2",
  "tarih": "2026-12-20",
  "baslik": "Her yer yılbaşı",
  "notlar": [
    "🎄 20 Aralık – 2 Ocak arası Luna baştan sona Yılbaşı görünümünde: karlı lacivert gece, kartların üstünde kar, yağan kar taneleri. Önceki görünümün 3 Ocak'ta kendiliğinden geri gelir; istersen Ayarlar → Görünüm'den hemen değiştirebilirsin.",
    "❄️ Ana sayfada kar artık kartların önünden de süzülüyor: ışıltılı taneler ve kar kristalleri, hafif bir rüzgârla. Sahnede de kar biraz daha sık yağıyor.",
    "🪟 Mini pencere de süslendi: uyuyan kedilerin başında Noel şapkası, çerçevede kar ve yanıp sönen ışıklar, köşede yıldızlı bir çam. Mini pencere renklerine 🎄 Yılbaşı eklendi."
  ]
},
{
  "surum": "2.15.1",
  "tarih": "2026-12-20",
  "baslik": "Yılbaşı süsleri erken geldi",
  "notlar": [
    "🎄 20 Aralık'tan 2 Ocak'a kadar sahne her temada süslü: koca yıldızlı çam ağacı ve altında hediyeler, Noel şapkalı kediler, ışıklı ev.",
    "❄️ Karlı lacivert renkler ve yağan kar için Ayarlar → Görünüm'den 🎄 Yılbaşı'yı seçebilirsin.",
    "🔧 Luna artık sitedeki ayrı sayfaları kendine çevirmiyor; güvenli onarım sayfası gerektiğinde gerçekten açılıyor."
  ]
},
{
  "surum": "2.15",
  "tarih": "2026-12-19",
  "baslik": "Yılbaşı geldi",
  "notlar": [
    "🎄 Ayarlar → Görünüm'de yeni bir tema: Yılbaşı. Karlı bir kış gecesi; Noel kırmızısı, altın ve çam yeşili. Kartların üstünde kar var, arkada kar taneleri yağar.",
    "🌲 Sahne de süslenir: koca yıldızlı, ışıl ışıl bir çam ağacı ve altında hediyeler. Luna, Vesper ve Güçlü Noel şapkalarını takar; evin çatısı ışıklanır, bacası tüter. Gece arada bir Noel Baba kızağıyla gökten geçer 🦌",
    "🌙 Yılbaşı temasında uyarılar dolunaylı gece kartında gelir; takvimin halkaları altın olur.",
    "🔧 Ayarlar'daki sayaç uyarısının \"Durdur\" düğmesi artık yerine sığıyor; geniş ekranlarda evin çatısı da tam görünüyor."
  ]
},
{
  "surum": "2.14.7",
  "tarih": "2026-11-03",
  "baslik": "Uyarılar yeni kartlarında",
  "notlar": [
    "🌙 Bütün uyarılar artık Luna'nın kendi kartlarında: açık temada zambaklar, koyu temada mor bahçe, zambak temasında dolunay.",
    "📘 TYT'ye ya da AYT'ye geçerken kart sayaçtaki süreyi gösterir; kaydetmek istersen önce Bitir'e basabilirsin.",
    "🗑️ Silme uyarıları pembe kartta gelir. Vazgeç'e basınca hiçbir şey değişmez; açık pencere ve yazdıkların yerinde kalır."
  ]
},
{
  "surum": "2.14.6",
  "tarih": "2026-10-29",
  "baslik": "Tablette mini pencere kararmıyor",
  "notlar": [
    "🛠️ Android tablette mini pencere kapkara görünüyordu; düzeldi. Tablette görüntü hep akar; ortadaki tuş hep ⏸ görünür ama her basışta sayacı başlatır ya da durdurur, pencerede de sayacın durumu yazar.",
    "📱 Telefonda her şey aynı: tuş sayaçla birlikte ⏸ / ▶ olur."
  ]
},
{
  "surum": "2.14.5",
  "tarih": "2026-10-29",
  "baslik": "Akıcı ve keskin mini pencere",
  "notlar": [
    "⏱️ Mini penceredeki saniyeler tam zamanında, düzenli akar ve Luna'daki büyük sayaçla hep aynı saniyeyi gösterir.",
    "🔍 Mini pencere iki kat çözünürlükte çizilir: yazılar ve kediler daha keskin."
  ]
},
{
  "surum": "2.14.4",
  "tarih": "2026-10-29",
  "baslik": "Mini pencerede anında ▶",
  "notlar": [
    "⏯ Mini pencerede ⏸'a basınca sayaç durur ve tuş hemen ▶ olur; beklemek yok."
  ]
},
{
  "surum": "2.14.3",
  "tarih": "2026-10-29",
  "baslik": "Mini pencerenin tuşu daha çabuk doğru",
  "notlar": [
    "⏯ Mini pencerenin ortasındaki tuş, durdurunca bir iki saniye içinde ▶'a, başlatınca ⏸'ya döner. Pencere açılınca da 2-3 saniyede doğru simgeyi gösterir.",
    "▶ Bazı tabletlerde ▶'a basınca sayaç başlamayabiliyordu; düzeldi."
  ]
},
{
  "surum": "2.14.2",
  "tarih": "2026-10-29",
  "baslik": "Mini pencerede doğru tuş, kararma yok",
  "notlar": [
    "⏯ Mini pencerenin ortasındaki tuş artık sayaçla aynı: sayaç çalışırken ⏸, dururken ▶ gösterir.",
    "🛠️ Pencere hiç kararmaz: görüntü, pencere açıldıktan birkaç saniye sonra ve pencereye kesin ulaştıktan sonra bekletilir; tablet dönünce ya da pencere büyüyüp küçülünce yeniden gönderilir."
  ]
},
{
  "surum": "2.14.1",
  "tarih": "2026-10-29",
  "baslik": "Mini pencere artık kararmıyor",
  "notlar": [
    "🛠️ Tablette mini pencere sayaç başlamadan açılınca kapkara görünüyordu; düzeldi. Pencerenin görüntüsü artık hep akar.",
    "⏯ Mini penceredeki tuşa her basış sayacı çevirir: çalışıyorsa durdurur, duruyorsa başlatır. Sayaç dururken pencerede küçük bir ⏯ simgesiyle \"ile devam\" yazar."
  ]
},
{
  "surum": "2.14",
  "tarih": "2026-10-29",
  "baslik": "Mini pencereden durdur, başlat",
  "notlar": [
    "⏯ Video izlerken Luna'ya girip çıkmana gerek yok: mini pencereye bir kez dokun, ortada çıkan ▶ ile sayacı başlat, ⏸ ile durdur. Sayaç dururken pencerede \"▶ ile devam\" yazar.",
    "🎬 Önce mini pencereyi aç, YouTube'da videonu aç, sonra ▶'a bas: süre tam o an başlar. Video açıkken sayaç arkada saymaya devam eder; Tam odak açık olsa da mini pencere izinli sayılır.",
    "🔇 Mini pencereden başlatınca hiç ses çıkmaz, izlediğin video bölünmez. Pencereyi kapatmak sayacı durdurmaz; yalnızca ⏸ durdurur.",
    "💻 Bilgisayardaki mini pencerede de saatin yanında kendi düğmesi var."
  ]
},
{
  "surum": "2.13.3",
  "tarih": "2026-10-28",
  "baslik": "Kediler \"anne\" diyor",
  "notlar": [
    "🐾 Luna, Vesper ve Güçlü artık sana adınla değil \"anneciğim\", \"annem\" diye sesleniyor; Güçlü kendi bebek diliyle \"anneciim\" diyor.",
    "💬 Üçünün de söyleyecekleri çoğaldı: 87 yeni cümle. Luna'nın karşılamaları, mola ve uyku cümleleri, Vesper'in sakin gece cümleleri ve Güçlü'nün minik sözleri."
  ]
},
{
  "surum": "2.13.2",
  "tarih": "2026-10-28",
  "baslik": "İlerleme sadeleşti",
  "notlar": [
    "📈 İlerleme sekmesinde kullanılmayan bölümler kaldırıldı: Güçlü yönlerin, Gelişim fırsatları, Öneriler, Saatlere göre verim, Haftalık zaman çizelgesi, Günlük çalışma, Dersler ve Haftanın günleri. Hafta grafiği, gün gün çalışmaların, Yıldız haritası, Rozetler ve notların yerinde; kayıtların silinmedi."
  ]
},
{
  "surum": "2.13.1",
  "tarih": "2026-10-28",
  "baslik": "Küçük düzeltmeler",
  "notlar": [
    "🧹 Plan sekmesinin altındaki Görevler bölümü kaldırıldı; daha önce yazdığın görevler silinmedi, yalnızca görünmüyor.",
    "💬 Telefon yan çevrilince Luna'nın konuşma balonu artık kediyi ve saati kapatmıyor; yanına geçiyor.",
    "📅 Bugün için plan yokken Bugün kartı süre yazmıyor, \"Bugün için henüz plan yok\" diyor.",
    "🏅 Telefon yan çevrilince rozet penceresi tek ekrana sığıyor; \"Teşekkürler\" kaydırmadan görünüyor."
  ]
},
{
  "surum": "2.13",
  "tarih": "2026-10-27",
  "baslik": "Konu Takibi yenilendi",
  "notlar": [
    "📚 Plan sekmesinde yepyeni Konu Takibi: TYT ve Sayısal AYT'nin bütün konuları ders ders, sırasıyla burada (247 konu).",
    "✓ Her konunun yanında bir kutu: bir dokunuş ✓ bitti (üstü çizilir), bir daha − yarım, bir daha boş. ✎ ile konuya kendi notunu yazabilirsin.",
    "🗓️ Günlük, haftalık ya da aylık plan eklerken bitirdiğin konular listede artık çıkmıyor; yarım olanların yanında (yarım) yazıyor. Konu yerine 📝 Deneme, ✏️ Test çözümü ya da 🔀 Karma test de seçebilirsin.",
    "🌙 Kapakta gece zambak bahçesinde uyuyan beyaz bir kedi, ortasında toplam ilerlemen. Her dersin kartında kendi piksel çizimi var: kütüphanede kitap okuyan baykuş, tahtanın başında kedi, AYT Fizik'te kara delik...",
    "💾 Eski işaretlerin yerinde: daha önce tamam dediğin konular bitti, çalışıyorum dediklerin yarım olarak duruyor; iki cihaz eşitlenince en son yaptığın değişiklik geçerli."
  ]
},
{
  "surum": "2.12.4",
  "tarih": "2026-10-27",
  "baslik": "Sayaç Zambak pembesinde",
  "notlar": [
    "🌸 Zambak temasında sayacın halkası, piksel rakamları ve \"SERBEST ODAK\" / \"TYT GERİ SAYIM\" yazısı temanın pembesinde. Sayacın tasarımı, piksel yazıları, üstteki seçim ve kart eskisi gibi; molada halka yine yeşil."
  ]
},
{
  "surum": "2.12.3",
  "tarih": "2026-10-27",
  "baslik": "Pembe sayaç",
  "notlar": [
    "🌸 Zambak temasında sayaç artık zambağın pembesinde: halka, saat, \"TYT GERİ SAYIM\" / \"SERBEST ODAK\" yazısı, Serbest · Geri sayım · TYT · AYT seçimi ve geri sayım kutuları pembe tonlarda. Kartın dışındaki altın yazılar yerinde; molada halka yine yeşil."
  ]
},
{
  "surum": "2.12.2",
  "tarih": "2026-10-27",
  "baslik": "Güne dokun, pastası hemen altında",
  "notlar": [
    "📊 Bir gün kaç ders çalıştıysan grafikte o gün o kadar ayrı renkli sütun var: 4 ders çalıştıysan 4 sütun. Sütunlar haftanın tamamı ekrana sığacak kadar kendiliğinden inceliyor.",
    "👆 Grafikte bir güne dokununca pastası artık grafiğin hemen altında açılıyor: ders ders ve konu konu saat, dakika, saniye, yüzdeler ve konuların durumu. Aynı güne ya da ×'e dokununca kapanıyor.",
    "✨ Dar ekranlarda ders adları artık ikiye bölünmüyor."
  ]
},
{
  "surum": "2.12.1",
  "tarih": "2026-10-27",
  "baslik": "Her ders kendi sütununda",
  "notlar": [
    "📊 Haftanın grafiği yenilendi: altta günler, solda saat. Her günün üstünde o gün çalıştığın her ders için ayrı bir sütun var, üstünde dersin harfi (M Matematik, F Fizik, T Türkçe). Sayaç çalışırken sütun canlı canlı uzuyor.",
    "👆 Bir güne dokun: altında o günün pastası açılıyor. Hangi dersten, hangi konudan saat, dakika, saniye ne kadar çalıştığın, yüzdesi, bitirdiğin ve eksik kalan konular orada.",
    "📋 Gün gün listesi artık sade: her gün tarihi, toplamı ve çalıştığın derslerle; ayrıntısı dokununca açılıyor."
  ]
},
{
  "surum": "2.12",
  "tarih": "2026-10-27",
  "baslik": "Haftan grafikte",
  "notlar": [
    "📊 İlerleme'nin en üstünde haftanın grafiği: pazartesiden pazara her gün bir sütun, her sütun o gün çalıştığın derslerin renklerine bölünüyor. Bugünün sütunu parlıyor.",
    "🥧 Altında pasta: bu hafta hangi dersten saat, dakika, saniye ne kadar çalıştığın ve yüzdesi. Üstte haftanın toplamı; ‹ ile geçen haftalara da bakabilirsin.",
    "⏱️ Gün gün çalışmaların artık saniyesine kadar yazıyor: günün toplamı, ders ders ve konu konu süreler. Sayaç çalışırken İlerleme'deysen bugünün süreleri saniye saniye ilerliyor.",
    "🎨 Aşağıdaki Günlük çalışma grafiğinin sütunları da derslerin renklerine bölündü."
  ]
},
{
  "surum": "2.11.1",
  "tarih": "2026-10-27",
  "baslik": "Süre sayaçta, kayıt İlerleme'de",
  "notlar": [
    "⏱️ Çalış ekranında artık tek bir süre var: sayacın kendisi. Bugün kartındaki konuların yanındaki dakikalar, toplam saat ve saat şeridi kalktı; Plan sekmesinde de süre yazmıyor. Çalıştığın konunun yanında küçük bir nokta yanıyor, o kadar.",
    "📋 İlerleme sekmesinin en üstünde Gün gün çalışmaların: her gün tarihiyle alt alta, o gün toplam ne kadar çalıştığın, hangi dersten kaç saat kaç dakika, hangi konuları bitirdiğin ve hangilerinin eksik kaldığı. Oturum bitince kendiliğinden yazılır; en yeni gün en üstte, \"Daha eski günler\" ile geriye gidersin.",
    "💾 Hiçbir kayıt silinmedi; eski günlerin hepsi listede."
  ]
},
{
  "surum": "2.11",
  "tarih": "2026-10-27",
  "baslik": "Günün özeti İlerleme'de",
  "notlar": [
    "👆 Bugün kartında bir konuya dokununca sayaç o konu için hemen başlar (kronometre, kendiliğinden durmaz). Başka konuya dokununca ana sayaç hiç durmadan devam eder, süre konulara kendiliğinden ayrılır; hesap yapmana gerek yok.",
    "⏱️ Çalışırken konuların süresi dakika dakika yanlarında artıyor; sayaçta yalnızca toplam süre görünür.",
    "✅ Oturum bitince toplamı ve ders ders süreleri görürsün: \"Toplam 1 sa: Matematik 40 dk · Fizik 20 dk\".",
    "📋 İlerleme sekmesinin en üstünde Günün özeti: tarih, o gün toplam ne kadar çalıştığın, hangi dersten kaç saat kaç dakika, hangi konuları bitirdiğin, hangilerinin eksik kaldığı ve hangi saatlerde çalıştığın. ‹ ile önceki günlerin özeti de orada."
  ]
},
{
  "surum": "2.10.1",
  "tarih": "2026-10-27",
  "baslik": "Her konunun yanında sınavı ve dersi",
  "notlar": [
    "🎯 Planındaki her konunun altında artık hangi sınavın hangi dersi olduğu yazıyor: Problemler · TYT Matematik, Türev ve Uygulamaları · AYT Matematik, Optik · TYT Fizik, Paragraf · TYT Türkçe.",
    "✅ Konu listeleri tek tek gözden geçirildi: her konu doğru derste ve doğru sınavda (2027 YKS'de konu kapsamı değişmedi; yeni müfredat 2028'den itibaren). Soru sayıları da ÖSYM'nin yapısıyla aynı."
  ]
},
{
  "surum": "2.10",
  "tarih": "2026-10-27",
  "baslik": "Bitmeyenler kaybolmuyor",
  "notlar": [
    "↪️ Bir günün işaretlenmemiş konuları ertesi sabah kendiliğinden bugünün planına geçiyor; yanında \"↪ dünden\" yazıyor, Luna da sana söylüyor. Gece 05:00'e kadar o gün hâlâ seninsin, gece çalışırken hiçbir şey kaymaz.",
    "📅 Haftalık görünümde kalan konular kendi gününün altında \"eksik kaldı\" diye duruyor; haftanın başında kaç konunun ertesi güne geçtiği yazıyor. Böylece neyin kaldığını hep görürsün.",
    "▶️ Başla'ya bastığında bir konu seçmediysen bugünün ilk bitmemiş konusu seçiliyor; başka bir şeye çalışıyorsan Bugün kartında ona dokunman yeter.",
    "🧹 Tekrar listesi kalktı; oturum sonundaki \"zorlandığın yer\" kutusu da. Eski yazdıkların silinmedi.",
    "🌙 Sticker defterinde artık yalnızca Ay Işığı var: siyah kapaklı, beyaz zambaklı. Bütün stickerlar onda; öbür defterler şimdilik kilitli ve saklı."
  ]
},
{
  "surum": "2.9.3",
  "tarih": "2026-10-26",
  "baslik": "Halka sade hâline döndü",
  "notlar": [
    "⭕ Bugün kartındaki halka yine sade: üzerindeki minik kedi şimdilik kaldırıldı."
  ]
},
{
  "surum": "2.9.2",
  "tarih": "2026-10-26",
  "baslik": "Güçlü hiç durmadan yürüyor",
  "notlar": [
    "🐈 Halkanın ucundaki minik Güçlü artık hiç uyumuyor: durmadan adım atıyor. Planından bir şey bitirdikçe halka boyunca yeni yerine yürüyor, orada da yürümeye devam ediyor."
  ]
},
{
  "surum": "2.9.1",
  "tarih": "2026-10-26",
  "baslik": "Daha sade Bugün, daha kolay haftalık plan",
  "notlar": [
    "🧡 Bugün kartı sadeleşti: yalnızca bugünün dersleri ve konuları, yanlarında çalıştığın süre ve bitirince işaretleyeceğin kutu. Altında tek düğme: ＋ Plan ekle.",
    "👆 Bir konuya dokununca sayaç o konuya sayar; oturum kendiliğinden başlamaz, sayaçta konu yazmaz. Sayaç çalışırken başka konuya dokunursan süre ikisine doğru bölünür, sayaç sıfırlanmaz.",
    "✅ Çalıştığın konuyu işaretleyince oturum biter, süre o günün çalışmasına yazılır.",
    "🐈 Halkanın ucunda minik Güçlü yürüyor: planından bir şey bitirdikçe halka boyunca yeni yerine gider, varınca kıvrılıp uyur.",
    "⏱️ Sayaç çalışırken de bugünün planı sayacın hemen altında görünüyor; müzik de onun altında.",
    "🗓️ Haftalık plan tek ekranda: haftanın yedi günü alt alta, her günün yanında ＋. Eklerken yalnızca ders ve konu seçersin; listede olmayanı \"Kendim yazayım\" ile yazarsın."
  ]
},
{
  "surum": "2.9",
  "tarih": "2026-10-26",
  "baslik": "Günün programı hep gözünün önünde",
  "notlar": [
    "📋 Çalış ekranındaki Bugün kartı artık günün programın: Plan'da o güne yazdığın dersler ve konular sayacın hemen altında duruyor, aşağı kaydırmana gerek yok.",
    "▶️ Bir konuya dokununca sayaç o konuyla kronometre olarak başlar ve sen bitirene kadar sayar. 2 saat diye düşünüp 2 saat 10 dakika çalışırsan o 10 dakika da sayılır; çalıştığın süre konunun yanına yazılır.",
    "⭕ Halka artık planının yüzde kaçını bitirdiğini gösteriyor; bir konuyu bitirince kutusunu işaretlemen yeter.",
    "🕊️ Plan yazarken süre sorulmuyor, çalışman bir saate bağlı değil. Planda olmayan bir derse çalıştıysan o da \"Plan dışı\" diye görünür.",
    "🎧 Müzik ve odak sesleri Bugün kartının hemen altına geldi.",
    "🗂️ Ders kutucukları ve oturum listesi Bugün kartından kalktı. Oturumların İlerleme sekmesinde duruyor; uygulama dışında çalıştığını Takvim'den o güne ekleyebilirsin."
  ]
},
{
  "surum": "2.8.1",
  "tarih": "2026-10-25",
  "baslik": "Ders seçince yalnızca onun konuları",
  "notlar": [
    "📝 Plan maddesi eklerken bir ders seçince konu listesinde artık yalnızca o dersin konuları çıkıyor; başka derslerin arasında kaydırmana gerek yok.",
    "🧲 Fizik seçince TYT Fizik ve AYT Fizik konularının hepsi bir arada geliyor; Matematik, Kimya ve diğer derslerde de TYT ve AYT konuları birlikte.",
    "🔁 Önce konuyu seçersen ders kendiliğinden seçiliyor ve liste o derse daralıyor; dersi değiştirince eski dersin konusu temizleniyor."
  ]
},
{
  "surum": "2.8",
  "tarih": "2026-10-25",
  "baslik": "Hazal'ın Küçük Dünyası",
  "notlar": [
    "🏡 Yeni: Hazal'ın Küçük Dünyası. Çalış sekmesindeki karta dokun; yıldızlı pencerenin önünde Luna, Vesper ve Güçlü'nün birlikte dinlendiği odan açılır.",
    "🏅 Bugüne kadar kazandığın bütün rozetler odanı süslüyor: duvarda çerçeveler, kitaplıkta kupalar, madalyalar ve kitaplar. Bir rozete dokununca kartı açılır; yeni rozetler kendiliğinden eklenir, hiçbiri silinmez.",
    "🪴 Planından günün ilk maddesini bitirince odana bir eşya gelir, günün planı tamamen bitince bir tane daha: lavanta, minder, yıldız lambası, mum, kedi yatağı ve daha fazlası. Yerlerini sen seçersin; şimdiye kadarki emeğin de odanı ilk açışında hediye olarak bekliyor.",
    "💌 Çağan'dan mektup kutusu: mektuplar kendi gününde ya da emeğin bir eşiğe varınca açılır; açtıklarını istediğin zaman yeniden okursun.",
    "🔥 Seri rozetleri artık doğru sayılıyor; hak ettiğin seri rozetleri gelecek.",
    "⚡ Luna daha hızlı açılıyor; geri tuşu açık pencereyi, defteri ya da odayı kapatıyor, başka sekmedeysen Çalış'a dönüyor. Uygulama yanlışlıkla kapanmıyor.",
    "📒 Sticker defterinin sayfa ve yapıştırma sesleri artık çalıyor; takvimde iPhone ve iPad'de dokunuşların boşa gitmesi giderildi."
  ]
},
{
  "surum": "2.7.2",
  "tarih": "2026-10-24",
  "baslik": "Göz almayan açılış",
  "notlar": [
    "🌙 Luna açılırken artık parlak açık lila bir ekran yok: koyu bir alacakaranlık moru zeminde kedi yumuşakça parlıyor, altında \"Luna\" ve küçük noktalar; uygulama hazır olunca usulca kayboluyor. Gece gözünü almaz.",
    "📱 Telefonun kendi açılış rengi de koyulaştı; telefon bunu kendisi güncellediği için bir gün kadar sürebilir."
  ]
},
{
  "surum": "2.7.1",
  "tarih": "2026-10-24",
  "baslik": "Yeni ayraç",
  "notlar": [
    "🎀 Sticker defterinin ayracı yenilendi: sırttan, sayfaların arasından sarkan saten bir kurdele; her defterin kendi renginde. Defter kapanırken artık geriden gelmiyor, kapakla birlikte kayıyor.",
    "📚 Defterin kenarındaki sayfa yığını da kapak açılıp kapanırken onunla aynı anda belirip kayboluyor.",
    "💖 Takvime çok özel bir gün eklendi; zamanı gelince görürsün."
  ]
},
{
  "surum": "2.7",
  "tarih": "2026-10-24",
  "baslik": "Takvim ve sticker defteri",
  "notlar": [
    "📅 Yeni Takvim sekmesi: telli, pembe ve yıldızlı bir masa takvimi. Bir güne dokun, en üstteki \"Güne not al\" ile doğum günlerini, buluşmaları yaz; istersen her yıl tekrarlasın, bir gün önce de haber vereyim.",
    "📝 Denemelerini takvimden planla: Deneme sekmesinde de görünür, sonucunu girince analizine katılır. O gün ve bir gün önce sana hatırlatırım.",
    "📒 Sticker defteri: beş zambaklı defter, gerçek bir defter gibi sayfa sayfa çevriliyor. 216 sticker arasından birine dokun, uçup güne yapışsın.",
    "🌈 Sticker yapıştırdığın gün, stickerın rengine boyanır; son kullandığın stickerlar da tek dokunuşla elinin altında.",
    "🗓️ Her günün sayfasında o günün planı ve çalışman da var; unuttuğun bir çalışmayı geçmiş bir güne ekleyebilirsin."
  ]
},
{
  "surum": "2.6.4",
  "tarih": "2026-10-23",
  "baslik": "Daha akıcı müzik",
  "notlar": [
    "🎧 Şarkının ilerleme çubuğu artık saniyede bir zıplamıyor, akıp gidiyor; şarkı değişince kapak ve şarkı adı yumuşakça beliriyor, aynı kapak yeniden yüklenip titremiyor.",
    "⚡ Bir listeye dokunduğun an şarkıları yüklenmeye başlıyor; daha önce açtığın listeye dönünce şarkılar beklemeden geliyor. Yüklenirken boş ekran yerine şarkı satırlarının taslağı görünüyor.",
    "🎵 Listede çalan şarkının yanında küçük ses çubukları oynuyor, böylece hangisinin çaldığını hemen görüyorsun."
  ]
},
{
  "surum": "2.6.3",
  "tarih": "2026-10-23",
  "baslik": "Daha sağlam Luna",
  "notlar": [
    "📅 Gece duraklatıp sabah devam ettiğin oturum artık ikiye ayrılıyor: dünkü kısım düne, bugünkü kısım bugüne yazılıyor; bugünün hedefi doğru doluyor.",
    "🔔 Luna arka planda kapanıp yeniden açılsa da süre bitince alarm sesi çalar; ekrana bir kez dokunman yeter.",
    "🎯 Sıfırladığın oturumun hedefi bir sonraki oturuma taşınmıyor, başka bir plan maddesi yanlışlıkla işaretlenmiyor.",
    "🔄 Yedekleri birleştirirken sildiğin kayıtlar geri gelmiyor; başka cihazda düzelttiğin oturum yeni hâliyle geliyor.",
    "📚 Silinmiş ya da öbür moddaki bir derse ait oturum, kaynak ve dosya düzenlenince başka derse kaymıyor; alan seçerken kullandığın dersler silinmiyor.",
    "☁️ Dosya yüklerken, kamera ya da dosya seçici açıkken güncelleme sayfayı yenilemiyor; Drive eşitlemesi yeni yüklenen dosyayı silmiyor.",
    "🗓️ Ana ekrandaki plan 8 maddeden uzunsa kalanlara bağlantı var; hata defterinde öğrenilen soru sayısı doğru sayılıyor; rehberdeki müzik anlatımı güncellendi."
  ]
},
{
  "surum": "2.6.2",
  "tarih": "2026-10-23",
  "baslik": "Müzikte oynatıcı yukarıda",
  "notlar": [
    "🎧 Müzik bölümünde Luna oynatıcısı ve şarkı listesi artık en üstte, kütüphanendeki çalma listeleri altında. Aşağıdan bir liste seçince oynatıcı ekranın yukarısında kaldıysa yumuşakça oraya kayar."
  ]
},
{
  "surum": "2.6.1",
  "tarih": "2026-10-22",
  "baslik": "Şiir için küçük düzeltmeler",
  "notlar": [
    "⭐ Yıldız artık parmağını kaldırınca açılıyor; sayfayı kaydırırken yanlışlıkla açılmıyor. Ders sırasında dokunulursa da dersini bölmüyor.",
    "⏰ Şiir açıkken ders biterse 'Süre doldu' uyarısı şiirin üstünde görünüyor.",
    "📱 Telefon yan çevrildiğinde şiir ve zambak ekrana tam sığıyor.",
    "✨ 'Baştan' dedikten sonra da Luna'nın sözü geliyor; klavyeyle açınca boşluk tuşu sayacı başlatmıyor, Esc yalnızca şiiri kapatıyor.",
    "🔤 İnternetsiz açılışta da uygulamanın yazı tipleri yerinde kalıyor."
  ]
},
{
  "surum": "2.6",
  "tarih": "2026-10-22",
  "baslik": "Sana bir şiir ve Zambak teması",
  "notlar": [
    "🌸 Eşeğin sana bir şiir bıraktı 💜 İlk açılışta kendiliğinden gelir; sonra Çalış ekranındaki 'Şiiri aç' ile istediğin zaman yeniden okuyabilirsin.",
    "⭐ Geceleri sahnenin gökyüzünde altın renkli bir yıldız parlıyor. O sizin yıldızınız: dokununca şiir yeniden açılır.",
    "🌺 Ayarlar → Görünüm'e yeni bir tema geldi: Zambak. Lacivert gökyüzü, altın başlıklar ve gökkuşağı renkli düğmeler.",
    "🖼️ Şiirdeki resmin tamamını açabilirsin; telefonuna kaydetmek için 'Telefona kaydet'e dokun ya da resme basılı tut."
  ]
},
{
  "surum": "2.5",
  "tarih": "2026-10-14",
  "baslik": "Sana bir mektup ve birçok küçük düzeltme",
  "notlar": [
    "💜 Çalış ekranına sana özel bir mektup eklendi. 'Mektubu aç' deyince açılır, istediğin zaman tekrar okuyabilirsin.",
    "🛟 Yedek yükleme artık güvenli: bozuk bir dosya ya da dolu depolama yüzünden hiçbir verin kaybolmaz; işlem ya tam uygulanır ya hiç.",
    "⏱️ Ayarlardaki geri sayım dakikası artık seçtiğin süreyle aynı; düzenleyince saat:dakika:saniye seçimini sessizce silmiyor.",
    "🔕 Güncelleme kartı odak ekranında saatin üstüne binmiyor; oturum bitince yeniden görünür.",
    "✍️ Küçük yazı ve dil düzeltmeleri: iPhone kurulum metni, 'Güncelle' düğmesi, gün sonu kutlaması, kılavuzdaki eski anlatımlar ve alt yazı düzeltildi.",
    "🗓️ YKS günü geldiğinde Luna artık '0 gün' demiyor, o güne özel bir söz söylüyor."
  ]
},
{
  "surum": "2.4.17",
  "tarih": "2026-10-10",
  "baslik": "Spotify atlama ve sarma kontrolleri",
  "notlar": [
    "🎧 Seçtiğin şarkı artık çalma listesiyle birlikte başlar. İleri ve geri düğmeleri listedeki komşu şarkıyı seçer. Sarma komutu uygulanmadığında aynı Luna cihazına yeniden gönderilir. Geciken yanıtlar ve kopan bağlantılar için toparlanma düzeltmeleri dahildir."
  ]
},
{
  "surum": "2.4.16",
  "tarih": "2026-10-10",
  "baslik": "Spotify bağlantı ve sarma düzeltmesi",
  "notlar": [
    "🎧 Art arda sararken son seçilen konum uygulanır. Geciken eski yanıtlar sarma konumunu değiştirmez. iPad ses engelinde Sesi aç ile tekrar denenebilir; takılan işlemler düğmeleri kilitlemez. Oturum yenileme ve kopan bağlantının toparlanması düzeltildi."
  ]
},
{
  "surum": "2.4.15",
  "tarih": "2026-10-10",
  "baslik": "Tek Premium müzik paneli",
  "notlar": [
    "🎧 Albüm kapağı, seçilebilir şarkılar ve ileri–geri sarma tek Premium panelinde. Müzik bölümü açılınca oynatıcı önceden hazırlanır ve aynı bağlantı kullanılır. Spotify’ın ağ ve ses yükleme süresi cihaz bağlantısına bağlıdır."
  ]
},
{
  "surum": "2.4.14",
  "tarih": "2026-10-10",
  "baslik": "Spotify oynatıcı ve şarkı listesi",
  "notlar": [
    "🎧 Spotify’ın kendi kapaklı oynatıcısı ve altındaki şarkı listesi tek pencerede. Ayrı mor Luna oynatıcısı kaldırıldı; oynatma Spotify penceresinde devam eder."
  ]
},
{
  "surum": "2.4.13",
  "tarih": "2026-10-10",
  "baslik": "Açık ve geniş Spotify penceresi",
  "notlar": [
    "🎧 Spotify’ın kendi penceresi açık ve daha uzun. En alttaki mor şarkı listesi kaldırıldı; üstteki Luna oynatıcısı korundu. Şarkı seçimindeki tekrarlanan ses hazırlığı kaldırıldı ve oynatma tuşlarından sonra durum hemen yenileniyor."
  ]
},
{
  "surum": "2.4.12",
  "tarih": "2026-10-10",
  "baslik": "Geniş müzik paneli ve hızlı seçim",
  "notlar": [
    "🎧 Şarkı seçimi ve oynatma kontrolleri tek geniş panelde birleşti. Seçilen şarkı bilgisi hemen görünür; eski konum güncellemeleri ileri sarmayı geri almaz. Spotify’ın kendi penceresi açılır bölümde büyütüldü."
  ]
},
{
  "surum": "2.4.11",
  "tarih": "2026-10-10",
  "baslik": "Spotify şarkı seçimi açıklaması",
  "notlar": [
    "🎧 Şarkı satırından seçim ve Spotify liste önizlemesi birbirinden ayrıldı. Dinlemek istediğin şarkıyı listeden seçip Luna oynatıcısında kontrol edebilirsin."
  ]
},
{
  "surum": "2.4.10",
  "tarih": "2026-10-10",
  "baslik": "Listeden tek tek şarkı seçimi",
  "notlar": [
    "🎧 Kendi listendeki şarkılar ayrı satırlar halinde görünür. Dokunduğun şarkı doğrudan Luna oynatıcısına aktarılır; pembe kaydırma çubuğu ve oynatma düğmeleriyle kontrol edilir. Spotify’ın erişim vermediği listeler için açıklama gösterilir."
  ]
},
{
  "surum": "2.4.9",
  "tarih": "2026-10-10",
  "baslik": "Spotify’da istediğin şarkıyı seç",
  "notlar": [
    "🎧 Spotify listesi Luna oynatıcısı açıkken de görünür. Alttaki pencereden seçtiğin şarkı Luna oynatıcısına aktarılır; liste açmak artık otomatik olarak ilk şarkıyı başlatmaz."
  ]
},
{
  "surum": "2.4.8",
  "tarih": "2026-10-10",
  "baslik": "Spotify şarkı kaydırma ve tatlı düğmeler",
  "notlar": [
    "🎧 Pembe kaydırma çubuğuyla şarkıda istediğin saniyeye git. Geçen ve toplam süre gösterilir; yuvarlak önceki, sonraki ve oynat/duraklat düğmeleri mor ve lavanta temalarıyla uyumludur."
  ]
},
{
  "surum": "2.4.7",
  "tarih": "2026-10-09",
  "baslik": "Spotify kütüphanesi",
  "notlar": [
    "🎧 Kaydedilen ve oluşturulan Spotify listeleri oynatıcının üstüne taşındı. İlk 50 listenin ardından Daha fazla liste ile devam edilebilir. Liste yükleme hataları ve yanlış hesap durumu daha açık gösterilir."
  ]
},
{
  "surum": "2.4.6",
  "tarih": "2026-10-09",
  "baslik": "Spotify oynatıcı görünürlük düzeltmesi",
  "notlar": [
    "🎧 Şarkı adı, sanatçı ve süre yazılarının gece temasında kaybolması düzeltildi. Spotify kartı ve metinleri seçilen temaya birlikte uyum sağlar."
  ]
},
{
  "surum": "2.4.5",
  "tarih": "2026-10-09",
  "baslik": "Spotify hesabınla Luna içinde dinle",
  "notlar": ["🎧 Spotify hesabınla güvenli giriş, kendi çalma listelerin ve Luna içinde Premium oynatıcı eklendi. Oynatıcıyı açarak şarkıları başlatabilir, duraklatabilir ve değiştirebilirsin."]
},
{
  "surum": "2.4.4",
  "tarih": "2026-10-09",
  "baslik": "Sade sayaç ve günlük çizelge",
  "notlar": [
    "⏱️ Sayaç altındaki ders ve oturum hedefi alanları kaldırıldı. Plandan başlatınca ders bağlantısı korunur.",
    "⌛ Geri sayım için üç kutu: saat, dakika, saniye. 1 saniyeden 23 saat 59 dakika 59 saniyeye kadar süre seçilebilir. Başlamış sayaçta süre değişmez.",
    "🗓️ Günlük plan artık çalışma, hedef süre ve durum sütunları olan bir çizelge. Tamamlanma yüzdesi, haftalık/aylık görünüm ve soru günlüğü korunur."
  ]
},
{
  "surum": "2.4.3",
  "tarih": "2026-10-09",
  "baslik": "Lavanta, dengeli sayaç ve soru günlüğü",
  "notlar": [
    "🪻 Lavanta ve pembe görünüm; gece temasında sakin yıldızlar. Sayaç halkası pembe.",
    "⏱️ Sayaç çemberi büyütüldü; rakamlar telefon, tablet ve küçük yatay pencerede çembere göre ölçeklenir.",
    "🗓️ Plan hedefleri saat olarak girilir (1,5 saat gibi). Hedef soru alanı kaldırıldı; her maddenin ders veya genel plan için olduğu açıklandı.",
    "✍️ Plan → Günlük içinde soru günlüğü: gün, ders, konu ve çözülen soru sayısı. Kayıtları düzenleyebilir, silebilir ve yedekleyebilirsin; çalışma süresini değiştirmez.",
    "📳 Sesten bağımsız titreşim denemesi ve cihaz desteğine göre yardım. Gerçek miyav kayıtları korunur."
  ]
},
{
  "surum": "2.4.2",
  "tarih": "2026-10-08",
  "baslik": "TYT, AYT ve Luna'nın bitiş miyavları",
  "notlar": [
    "⏱️ Çalış ekranında Serbest kronometre, TYT (165 dk), AYT (180 dk) ve kendi süreni girebildiğin geri sayım bir arada. 25/35/60 dakika kısayolları kaldırıldı.",
    "🐈 Süre dolunca eklenen üç gerçek kedi kaydından seçtiğin miyav çalar. Beş doğal ses bölümü ve beş titreşim ritmi Ayarlar'dan seçilip denenebilir; sesler çevrimdışı da saklanır.",
    "📳 Titreşim destekleyen cihazlarda çalışır. iPhone/iPad'de ses ve ekrandaki bitiş uyarısı kullanılır; arka planda askıya alınan uygulamanın uyarısı gecikebilir.",
    "🛠️ Duraklatma ve yeniden açmada sınav süresi korunur. Erken bitirmede süre doldu alarmı çalmaz; biten oturum ikinci kez kaydedilmez."
  ]
},
{
  "surum": "2.4.1",
  "tarih": "2026-10-08",
  "baslik": "Geri sayım, kronometre ve kesintisiz rozetler",
  "notlar": [
    "⏳ Pomodoro yerine 1–900 dakika arasında ayarlanabilir geri sayım; 25, 35 ve 60 dakika kısayolları.",
    "⏱️ Kronometre bir saatten sonra saat, dakika ve saniyeyi gösterir.",
    "⭐ 1 saatten 15 saate kadar 15 kesintisiz çalışma rozeti; duraklatılan parçalar birbirine eklenmez.",
    "🛠️ Güvenli güncelleme ve açılış onarımı korunur."
  ]
},
{
  "surum": "2.4",
  "tarih": "2026-10-08",
  "baslik": "Planlarını sen yazıyorsun",
  "notlar": [
    "🗓️ Plan sekmesinde günlük, haftalık ve aylık planlar var. Rastgele program yok: maddeleri sen eklersin, işaretlersin, bitmeyenleri tek dokunuşla sonraki güne taşırsın.",
    "💬 Akşam Luna günün planına bakıyor: yüzde kaçını bitirdiğini söylüyor ve küçük bir sonraki adım öneriyor. O akşam açmadıysan ertesi sabah anlatıyor.",
    "🏠 Ana ekrandaki Bugünün planı artık senin maddelerini gösteriyor; derse bağlı maddeye dokununca çalışma başlıyor.",
    "🛟 Bir güncelleme bu cihazda açılamazsa Luna kendiliğinden çalışan bir önceki sürümle açılıyor. Kayıtların ve ayarların yerinde kalıyor.",
    "🌙 Gökyüzü, Luna ve yıldızlar tek bir hata yüzünden kaybolmuyor; bozuk bir dosya artık yayınlanamıyor."
  ]
},
{
  "surum": "2.3.8",
  "tarih": "2026-10-07",
  "baslik": "Kurulum adımları cilalandı",
  "notlar": [
    "📱 iPad'de Paylaş düğmesinin yeri daha net (+ düğmesinin hemen solunda); Daha Fazla ve Eylemleri Düzenle de anlatılıyor.",
    "🤖 Android'de Chrome'un yeni menü adı (Yükle ve kısayol oluştur) ve Firefox'un adımları güncellendi.",
    "⏳ Kurulum sayfası, sen düğmeye dokunduktan sonra yeni sürüm gelse de yarıda yenilenmiyor.",
    "⬇️ iPhone'daki mavi ok artık yazıların üstüne binmiyor; Bağlantıyı kopyala düğmesi kesilmeyen bağlantıyı kopyalıyor.",
    "🔔 Güncelleme sırasında çalışan sayacın bildirimi kapanmıyor."
  ]
},
{
  "surum": "2.3.7",
  "tarih": "2026-10-07",
  "baslik": "Güvenli güncelleme ve açılış onarımı",
  "notlar": [
    "🛠️ Güncelleme dosyaları aynı sürümün doğrulamasından geçmeden etkinleşmez. Eksik veya karışık indirme eski çalışan sürümün yerini almaz.",
    "🔄 Açılış tamamlanamazsa boş ekran yerine yeniden deneme ve onarım bağlantısı gösterilir; çalışma kayıtları silinmez.",
    "📦 Sayfa ve kod dosyaları sürüm numarasıyla eşleştirilir."
  ]
},
{
  "surum": "2.3.5",
  "tarih": "2026-10-07",
  "baslik": "Üç kediye beslenme replikleri ve uygulama içi Spotify",
  "notlar": [
    "🐟 Luna, Vesper ve Güçlü için toplam 60 yeni beslenme repliği; her karakterin son 19 sözü tekrar edilmez.",
    "🐾 Sahnedeki kediler sırayla beslenir, yemek bitince kendi sözlerini söyler. Yemek sürerken tekrar dokunmak balık harcamaz.",
    "🎧 Spotify listeleri ve şarkıları Luna içindeki resmi oynatıcıda açılır; bunun için Client ID gerekmez. Hesap girişi ve tam dinleme Spotify koşullarına bağlıdır."
  ]
},
  {
    "surum": "2.3.3",
    "tarih": "2026-10-07",
    "baslik": "Tabletlerde kurulum düzeltildi",
    "notlar": [
      "📱 iPad: adımlar iPad'e göre yazıldı (Paylaş sağ üstte, gerekirse Daha Fazla). Yatay ekranda kart ve adımlar yan yana duruyor, üst kısım artık kesilmiyor.",
      "🤖 Android tabletler artık bilgisayar sanılmıyor. Samsung Internet, Firefox ve Edge için kendi menü adımları eklendi.",
      "⚡ Luna'yı yükle'ye erken dokunulursa birkaç saniye beklenir; yükleme penceresi aynı dokunuşla açılır.",
      "🏠 Ana ekran simgesi yanlışlıkla yer imi olarak eklendiyse sayfa bunu fark edip nasıl düzeltileceğini anlatıyor.",
      "🔔 Bildirimlerde yine renkli Luna simgesi görünüyor, sürüm numarası da doğru gösteriliyor.",
      "🔗 Paylaşılan bağlantıda kedili önizleme çıkıyor; kurulum sayfası yeni sürüm gelince kendini yeniliyor."
    ]
  },
  {
    "surum": "2.3.2",
    "tarih": "2026-10-07",
    "baslik": "iPad ve iPhone kurulumu düzeltildi",
    "notlar": [
      "📱 iPhone ve iPad kurulum adımları artık beklemeden görünür. Safari → Paylaş → Ana Ekrana Ekle ile kurulur; varsa Web Uygulaması Olarak Aç seçeneği açılır.",
      "⚡ Kurulum ekranı uygulama dosyalarını ve dış yazı tiplerini beklemeden hazırlanır. Ana ekran simgesi kurulum bağlantısından eklenmiş olsa da uygulama açılır.",
      "🔔 Bildirimlerde şeffaf kedi simgesi kullanılır; eski Luna bildirimleri güncellemede temizlenir.",
      "💜 Mor kurulum sayfası, yükleme isteği kabul edilince kapanmaz ve uygulamanın içini tarayıcıda açmaz. Kurulumdan sonra ana ekrandaki Luna simgesinden açılır.",
      "📲 Bildirime dokununca varsa ana ekrandan açılmış Luna penceresi tercih edilir. Kurulum simgeleri çevrimdışı önbelleğe eklendi.",
      "🐾 Son mobil mini pencere, beş tema ve karakter iyileştirmeleri korunur. Başarısız dış pencere açılışları temizlenir.",
      "✍️ Geliştiren: Çağan Sezer Karaman."
    ]
  },
  {
    "surum": "2.3",
    "tarih": "2026-10-07",
    "baslik": "Yeni kurulum sayfası",
    "notlar": [
      "💜 Luna'nın bağlantısı artık lila bir kurulum sayfası açıyor: ortada Luna, altında \"Luna'yı yükle\". Android ve bilgisayarda tek dokunuşla yüklenir, iPhone ve iPad'de adımları gösterir.",
      "🎁 Uygulamanın içi yalnızca yüklenince görünür; tarayıcıda açan biri sadece kurulum sayfasını görür.",
      "🔗 Bağlantı WhatsApp gibi uygulamalarda Luna'nın simgesiyle paylaşılır."
    ]
  },
  {
    "surum": "2.2",
    "tarih": "2026-10-07",
    "baslik": "Mini pencere iPad'de, Luna daha sevecen",
    "notlar": [
      "🐾 Mini pencere: Android'de ve Safari'de dokununca sayaç köşede küçük bir pencerede kalır. iPad'deki Luna uygulamasında düğme, Luna'yı YouTube'un yanında küçük pencerede kullanmayı adım adım anlatıyor; sayaç orada da durmadan akar.",
      "😊 Luna \"Bugün nasılsın?\" diye sorduğunda tek dokunuşla cevap verebilirsin; ona göre sana bir şey söylüyor.",
      "💬 Luna, Vesper ve Güçlü için yeni cümleler; sabah ayrı, akşam ayrı hal hatır. Gece sadece uykulu sözler.",
      "🌙 Vesper akşam bir kez gelir, bazen Luna'nın yanına kıvrılıp uyur. Kediler daha az ve yerinde konuşur.",
      "🛠️ Odak, hatırlatma ve bildirim düzeltmeleri; güncellemeler artık çok daha küçük iniyor."
    ]
  },
  {
    "surum": "2.1.7",
    "tarih": "2026-10-07",
    "baslik": "Luna · Birlikte çalışıyoruz",
    "notlar": [
      "✍️ Geliştiren: Çağan Sezer Karaman.",
      "🐾 Luna, Vesper ve Güçlü için daha duygulu konuşmalar, yeni piksel yüz ifadeleri, canlı yürüyüş ve oyun tepkileri. Konuşma balonu konuşan kediyi takip eder; saat ve tarih görünür kalır.",
      "🌙 Vesper akşam hava karardığında gelir; Güçlü sevecen bebek diliyle konuşur. Gece uyku repliğinden sonra çalışma çağrısı yapılmaz.",
      "🎧 Spotify, YouTube, ChatGPT ve Gemini bağlantıları cihazın desteklediği şekilde kurulu uygulamaya yönlenir; uygun durumda web bağlantısı kullanılır.",
      "🔔 Bildirim logosu ve küçük rozet düzeltildi. Eksik hedef, yarım oturum ve uzun aralar için farklı, seyrek hatırlatmalar ve test bildirimi eklendi.",
      "💤 Küçük yatay mini pencerede uyuyan üç kedinin görseli; yanında saat, tarih, hava durumu, çalışma süresi ve ilerleme çubuğu bulunur. Görsel çevrimdışı da açılır.",
      "🎨 Ayarlar’dan beş mini pencere teması seçilebilir: güneşli Sıcak krem, Lavanta dalları, yaz çiçekli Adaçayı, kalpli Gül kurusu, yıldızlı ve hilalli Gece mavisi. Seçim kaydedilir ve açık pencereye uygulanır.",
      "↗️ Büyük uygulama içi kart kaldırıldı. Destekleyen tarayıcıda ayrılmadan önce Mini pencere’ye dokunulur; Luna’ya dönünce kapanır. Web sürümü alta alındığında kendiliğinden dış pencere açamaz.",
      "📌 Mini pencere oturumunda arka plandaki süre korunur. İzin varsa bildirimde bitiş saati gösterilir; canlı saniye sayacı değildir. Uygulama tamamen kapalıyken güvenilir hatırlatma için ek bildirim altyapısı gerekir.",
      "🛠️ Gece yarısını geçen oturumlar, günlük hedef hesapları, telefon düğme yerleşimleri, Türkçe sayılar, yedek tarihleri ve kurulum ekranı düzeltildi."
    ]
  },
  {
    "surum": "2.1.1",
    "tarih": "2026-10-06",
    "baslik": "Luna artık halini hatırını soruyor",
    "notlar": [
      "🐾 İlk tanışma korunur; sonraki açılışlarda Luna her gün halini hatırını sorar.",
      "😾 Az çalışılan akşamlarda tatlı sitem, hedef tamamlanınca gururlu replikler.",
      "🌙 Gece Luna: Anneciğim, hadii uyuyalım!",
      "🔔 Odak oturumunda tekrarlanan çıkışlara, izin verilen uygulamalar hariç, seyrek hatırlatmalar. Bildirim için izin ve tarayıcı desteği gerekir; uygulama tamamen kapalıyken garanti edilmez."
    ]
  },
  {
    "surum": "2.1",
    "tarih": "2026-10-06",
    "baslik": "Luna artık telefonunda bir uygulama",
    "notlar": [
      "🐱 Yeni simge: ana ekranda mor yıldızların arasındaki beyaz kedi. Adı da kısaca Luna.",
      "📲 Tarayıcıdan açınca adım adım kurulum ekranı çıkıyor; iPhone'da Paylaş → Ana Ekrana Ekle, Android'de tek dokunuş. Bir kere kurman yeterli.",
      "🔔 Yeni sürüm gelince bildirim ve simgede küçük bir rozet görüyorsun. Dokunup güncelliyorsun, hiçbir şey indirmeden kaldığın yerden devam ediyorsun.",
      "💾 Her şey yazarken kaydediliyor; uygulamayı kapatsan da yarım kalan notun bir dahaki açılışta seni bekliyor.",
      "📅 YKS tarihi ÖSYM açıklayınca kendiliğinden güncellenecek; geri sayım ve plan ona göre ayarlanıyor. İstersen kendi tarihini de seçebilirsin.",
      "✍️ Oturum bitince kaç soru çözdüğünü yazabiliyorsun; ana sayfada bugün kaç soru çözdüğün görünüyor.",
      "📚 Kitaplık artık Notlar; dosyaların Kütüphane'de. Ders videolarını da ekleyip uygulamanın içinde izleyebiliyorsun.",
      "🧡 Yavru kedinin adı Güçlü, hep öyle kalacak.",
      "🛠️ Küçük ekranlarda daha derli toplu ayarlar ve birçok ufak düzeltme."
    ]
  },
  {
    "surum": "2.0",
    "tarih": "2026-10-06",
    "baslik": "Güncellemeler artık uygulamanın içinde",
    "notlar": [
      "🔄 Ayarlar'a Güncellemeler bölümü geldi: yeni sürüm çıkınca haber veriyorum, tek dokunuşla güncellenip yenileniyor. Verilerin, ayarların ve sayacın olduğu gibi kalıyor.",
      "✨ Güncellemeden sonraki ilk açılışta neler değiştiğini bu pencerede görüyorsun.",
      "📲 Luna'yı tarayıcıdan açınca ana ekrana ekleme rehberi çıkıyor; Android'de tek dokunuşla yükleniyor.",
      "🐾 Tam odakta izinli uygulamalar: YouTube, ChatGPT, Gemini ya da Spotify'a hangi yoldan geçersen geç, dönüşte \"Neredeydin?\" diye soruyorum. Seçersen sayaç hiç durmamış gibi devam ediyor.",
      "📱 Telefonda daha rahat: odak ekranındaki düğmeler küçük ekranlara sığıyor, grafiklerde dokununca değer görünüyor, küçük dokunma alanları büyüdü.",
      "⌨️ Android klavyesinde Notlar ve Kütüphane aramasında harfler artık çoğalmıyor; arama daha hızlı.",
      "📝 Bir pencerede yazdıkların, yanlışlıkla dışarı dokununca kaybolmuyor; önce soruyorum. Sevgilinden notlar yazarken kaydediliyor.",
      "🎯 Sahnedeki küçük sayaca dokununca odak ekranına geri dönüyorsun.",
      "🛠️ Uzak tarihli sınavlar (KPSS gibi) listede ve geri sayımda görünüyor; ondalıklar virgüllü; çevrimdışı PDF, dar ekran ve yatay ekran düzeltmeleri."
    ]
  },
  {
    "surum": "1.3",
    "tarih": "2026-10-05",
    "baslik": "Daha sağlam",
    "notlar": [
      "Sayaç dolarken açık olan not, kart ya da deneme penceresi artık kaybolmuyor; oturum penceresi o kapanınca geliyor.",
      "Duraklatılmış oturum duraklattığın anda bitiyor; uygulama kapalıyken mola bitince kendiliğinden oturum yazılmıyor.",
      "Depolama dolarsa uyarıyorum; iki sekme açıkken veriler birbirinin üstüne yazılmıyor.",
      "Drive'a yükleme yarıda kalırsa dosya cihazda kalıyor, hiçbir şey kaybolmuyor.",
      "Kaynakçada tireli isimler ve kitap bölümleri doğru yazılıyor.",
      "Üniversite modunda devamsızlık saati, ikinci vize notu ve geçmiş dönem ortalaması düzeldi."
    ]
  },
  {
    "surum": "1.2",
    "tarih": "2026-10-05",
    "baslik": "Üniversite, KPSS ve yüksek lisans",
    "notlar": [
      "Eğitim modu: YKS'den sonra üniversite, KPSS ya da yüksek lisans. YKS verilerin silinmiyor, her modun kendi ders listesi var.",
      "Dönem ekranı: dersler, haftalık program, sınav ve ödev takvimi, devamsızlık, not ortalaması ve GANO, telefon takvimine aktarma.",
      "Telefonda daha derli toplu ekranlar, daha hızlı açılış ve daha az pil kullanımı."
    ]
  },
  {
    "surum": "1.1",
    "tarih": "2026-10-04",
    "baslik": "Kitaplık büyüdü",
    "notlar": [
      "Tam odak ve izinli uygulamalar; yavru kedinin adı artık Güçlü.",
      "Depo: ders fotoğrafları ve PDF'ler, uygulama içinde PDF görüntüleyici, isteğe bağlı Google Drive.",
      "Hata defteri: yanlış yaptığın soruların fotoğrafı ve aralıklı yeniden çözme.",
      "Kaynaklar: makale arama, DOI ve ISBN ile ekleme, APA 7 / Vancouver / IEEE kaynakça.",
      "Tanılama bölümü: bir şey çalışmazsa nedenini gösteriyor."
    ]
  },
  {
    "surum": "1.0",
    "tarih": "2026-10-04",
    "baslik": "Luna ile Çalış",
    "notlar": [
      "Luna, canlı gökyüzü, gerçek ay ve güneş, mevsimler ve özel günler.",
      "Pomodoro ve serbest sayaç, sade odak ekranı.",
      "YKS planı ve konu takibi, deneme netleri, notlar ve bilgi kartları.",
      "İlerleme raporu, rozetler, Spotify ve ortam sesleri."
    ]
  }
]/*SURUMLER*/;

if (typeof window !== 'undefined') { window.SURUMLER = SURUMLER; }


