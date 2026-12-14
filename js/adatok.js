/* Adamkó Apartmanház – az oldal adatai.
   Forrás: adamkoapartman.hu (Rólunk, Apartmanjaink, Szolgáltatásaink, Árak, Kedvezmények, Programok, Galéria, Kapcsolat, ÁSZF), 2026. november.
   Ellentmondások és régi adatok: lásd az ELLENŐRIZNI jelű megjegyzéseket. */

window.ADATOK = {

  /* ---------- Galéria: a kliens saját fotói (a régi oldal galériája + két csúszkakép) ---------- */
  galeria: [
    {f:'38341_img_3758_59_60_balancer', c:'kert', a:'Az apartmanház esti fényekben, csillagos ég alatt'},
    {f:'60184_drm00143k', c:'kert', a:'Kültéri medence napozóágyakkal, a háttérben a Pécsi-tó'},
    {f:'00948_dsc_4926', c:'apartman', a:'Világos nappali étkezővel és nagy ablakokkal'},
    {s:'bg7', c:'kornyek', a:'A saját stég a Pécsi-tavon, horgászbotokkal'},
    {f:'80679_drm00130-hdrk', c:'wellness', a:'Wellness rész jakuzzival és pihenőágyakkal'},
    {f:'17744_drm00284k', c:'kert', a:'Medence a napvitorla alatt, mögötte az apartmanház'},
    {f:'72346_dsc_4943', c:'apartman', a:'Hálószoba beépített szekrénnyel'},
    {f:'87795_drm00082k', c:'kert', a:'Kerti jakuzzi fa teraszon, pálmákkal'},
    {f:'99436_dji_0213k', c:'kornyek', a:'A tópart és a stégek madártávlatból'},
    {f:'79697_dsc_4928-3', c:'apartman', a:'Étkező és konyha'},
    {f:'16215_dsc_2186', c:'wellness', a:'Pihenőrész nyugágyakkal a wellness részben'},
    {f:'59509_dji_0201k', c:'kert', a:'Az apartmanház és a kert madártávlatból'},
    {f:'81921_dsc_4799-2', c:'apartman', a:'Konyha étkezőpulttal, kilátással a kertre'},
    {f:'18015_drm00110k', c:'kert', a:'Kalózhajós játszótér és trambulin a kertben'},
    {f:'35106_drm00281k', c:'kert', a:'Jakuzzi a teraszon'},
    {f:'01935_dsc_4811m', c:'apartman', a:'Hálószoba erkélyajtóval'},
    {f:'90632_dji_0212k', c:'kert', a:'A medence felülről, napozóágyakkal'},
    {f:'61370_drm00113k', c:'kert', a:'Pergola kerékpárokkal és pingpongasztallal'},
    {s:'bg9', c:'kert', a:'Játszótér csúszdával a kertben'},
    {f:'06381_drm00209k', c:'kert', a:'Fedett medence napozóágyakkal'},
    {f:'95098_dsc_4837', c:'kert', a:'Medence a ház előtt, napozóágyakkal'},
    {f:'47752_dsc_4803m2', c:'apartman', a:'Konyha, mögötte lépcső az emeletre'},
    {f:'04754_dsc_4904', c:'wellness', a:'Infraszauna a wellness részben'},
    {f:'87935_dsc_4857', c:'kornyek', a:'Lounge-sarok a tóra néző teraszon'},
    {f:'44714_dsc_4813m', c:'apartman', a:'Hálószoba franciaággyal'},
    {f:'85883_dsc_5344m', c:'kert', a:'Kerti jakuzzi a fa teraszon'},
    {f:'32207_dsc_4819', c:'apartman', a:'Fürdőszoba zuhanykabinnal'},
    {f:'91102_dsc_4832', c:'kert', a:'A medence és a napozóágyak a ház előtt'},
    {f:'63537_dsc_4931', c:'apartman', a:'Nappali étkezővel, lépcső az emeletre'},
    {f:'46655_dsc_4912', c:'wellness', a:'Pihenőágyak a wellness részben'},
    {f:'61532_dsc_5350', c:'kornyek', a:'Tóparti terasz pálmákkal és babzsákokkal'},
    {f:'33283_dsc_4805', c:'apartman', a:'Konyhapult kávéfőzővel és nyitott polcokkal'},
    {f:'28762_dsc_4869', c:'kert', a:'Kalózhajós játszótér, mögötte trambulin'},
    {f:'77754_dsc_4944', c:'apartman', a:'Erkély, rálátással a medencére'},
    {f:'52802_dsc_4905', c:'wellness', a:'Pihenősarok és zuhany a wellness részben'},
    {f:'76206_dsc_4947m', c:'apartman', a:'Hálószoba nagy gardróbszekrénnyel'},
    {f:'93401_dsc_4888', c:'kert', a:'Bográcsozó a kertben'},
    {f:'65915_dsc_5352', c:'kert', a:'Fedett kerti étkező hosszú asztalokkal'},
    {f:'67315_dsc_4958-2', c:'apartman', a:'Két hálószoba erkélyajtóval'},
    {f:'52651_dsc_5338m', c:'kornyek', a:'Kilátás a kertből a Pécsi-tóra'},
    {f:'75821_dsc_4917', c:'wellness', a:'Beltéri jakuzzi nagy ablakokkal'},
    {f:'01688_dsc_4932', c:'apartman', a:'Konyha hűtővel és mikrohullámú sütővel'},
    {f:'50401_dsc_4839', c:'kert', a:'Pálmák és napozóágyak a medence mellett'},
    {f:'73522_dsc_4940', c:'apartman', a:'Hálószoba erkéllyel, kilátás a kertre'},
    {f:'71304_dsc_4872', c:'kert', a:'Mászóvár hintával és csúszdával'},
    {f:'57685_dsc_4950', c:'apartman', a:'Fürdőszoba üveg zuhanykabinnal'},
    {f:'86212_dsc_4860', c:'kornyek', a:'Lounge-terasz a tóparton'},
    {f:'82217_dsc_4855', c:'kert', a:'Sétány a kerten át a tópart felé'},
    {f:'07453_dsc_4816', c:'apartman', a:'Erkély a fák és a medence felé'},
    {f:'94684_dsc_4913', c:'wellness', a:'A wellness rész fagerendás mennyezettel'},
    {f:'62071_dsc_5348m', c:'kert', a:'Jakuzzi a napvitorla alatt, a tó mellett'},
    {f:'24413_dsc_4821m', c:'apartman', a:'Zuhanyzó mozaikcsempével'},
    {f:'62185_dsc_4867', c:'kert', a:'Kalózhajós játszótér, háttérben a tó'},
    {f:'98464_dsc_4922', c:'kert', a:'Árnyékos terasz napvitorlával'},
    {f:'09293_dsc_4879', c:'kert', a:'Kerékpártároló és pingpongasztal a pergola alatt'},
    {f:'99589_dsc_5364', c:'kornyek', a:'A fedett étkezőpavilon a tóparton'},
    {f:'05126_dsc_4884', c:'kert', a:'A kalózhajó a fenyők között'},
    {f:'48638_dsc_4878', c:'kert', a:'Az apartmanház a kert felől'},
    {f:'16995_dsc_5341', c:'kert', a:'Kerti jakuzzi virágládákkal'},
    {f:'12077_dsc_4882', c:'kert', a:'Kerti sétány a pergolához'},
    {f:'07601_dsc_4827', c:'kert', a:'Az apartmanház és a fedett medence'},
    {f:'34140_dsc_5353', c:'kert', a:'A fedett étkező belülről'}
  ],
  galeriaFulek: [['mind','Mind'],['kert','Kert és medence'],['wellness','Wellness'],['apartman','Apartmanok'],['kornyek','Tópart']],

  /* ---------- Árak (Árak oldal). A forrás évszámai keverednek (2026/2027) és a felújított rész
     csütörtök–szombati főszezonja júl. 1-jével indul, a többi jún. 1-jével. ELLENŐRIZNI ---------- */
  arak: [
    {cim:'Elő- és utószezon', al:'máj. 1–31. · szept. 1–30.', sorok:[['Minden nap', 8500, 6000]]},
    {cim:'Főszezon · felújított épületrész', al:'jún. 1 – aug. 31.', sorok:[['Vasárnap–szerda', 16000, 12000],['Csütörtök–szombat', 18000, 13000]]},
    {cim:'Főszezon · régi épületrész', al:'jún. 1 – aug. 31.', sorok:[['Vasárnap–szerda', 14500, 10500],['Csütörtök–szombat', 16000, 12000]]}
  ],
  /* A régi oldal 2 / 4 / 6 fős minimumait az ügyfél új típusaihoz (2 / 2–4 / 4–6 fős) rendeltük. ELLENŐRIZNI */
  minimum: [
    ['2 fős apartman', '1 felnőtt + 1 gyerek', 'éjszakánként, apartmanonként'],
    ['2–4 fős apartman', '2 felnőtt', 'éjszakánként, apartmanonként'],
    ['4–6 fős apartman', '2 felnőtt + 2 gyerek', 'éjszakánként, apartmanonként']
  ],
  /* Apartmantípusok (az ügyfél 2026. decemberi szövege); a sorrend egyezik a minimum listával */
  tipusok: [
    ['2', 'Tökéletes választás pároknak, romantikus kikapcsolódáshoz vagy rövidebb pihenéshez.'],
    ['2–4', 'Egy külön hálószobával és nappalival, ideális párok vagy kisebb családok számára.'],
    ['4–6', 'Két külön hálószobával és nappalival, kényelmes elhelyezést biztosítva nagyobb családoknak vagy baráti társaságoknak.']
  ],
  /* Érkezés: 14–17 óra között személyesen, 17 után önálló átvétellel, előre utalással (ügyfél, 2026-12-02) */
  tudnivalok: [
    ['Érkezés', 'Az érkezés napján 14 és 17 óra között foglalható el a szállás. 17 óra után is érkezhet: ilyenkor önállóan veszi át a szállást, a szállásdíj előre utalásával.'],
    ['Távozás', 'A távozás napján 10 óráig kérjük elhagyni az apartmant.'],
    ['Minimum', 'Apartmanjaink 2 éjszakától foglalhatók.'],
    ['Előleg', 'A foglalást 30% előleggel fogadjuk el, 3 munkanapon belüli utalással. Lemondáskor a foglaló nem jár vissza.'],
    ['Lemondás', 'Az érkezést megelőző 7. nap 12:00 óráig lehetséges.'],
    ['Fizetés', 'Készpénz, bankkártya (a helyszínen), átutalás és SZÉP kártya. Az ár az idegenforgalmi adót nem tartalmazza.'],
    ['Korábbi érkezés', 'Korábbi vagy későbbi érkezés és távozás előzetes egyeztetéssel, szabad hely függvényében.'],
    ['FOO fesztivál', 'A Fishing on Orfű fesztivál idejére áraink nem érvényesek.']
  ],

  /* ---------- Szolgáltatások (díjmentes) ---------- */
  ingyenes: ['Kerékpárhasználat','Nyitott és fedett medence','Napágyak','Saját stég','Horgászati lehetőség','Törölköző','Játszótér','Grillezés','Bográcsozás','Szabadtéri játékok','Wifi a recepció környékén','Wellness rész','Kenu'],

  /* ---------- Programok (Programok oldal) ---------- */
  programok: [
    {t:'Családi programok', i:['Strandok: Aquapark és szabadstrand','Családi séták','Könnyed családi kerékpártúrák','Egynapos kerékpártúra-útvonalak','Lovaskocsizás és lovaglás: Tekeres, Rácz tanya, Bános','Állatsimogatás','Orfűi Tájház és Kemencés Udvar']},
    {t:'Játszóterek és sport', i:['Tekeresi játszótér a gátnál','Játszótér a focipályánál, a faluközpontban','Minigolf','Tenisz']},
    {t:'Barlangtúrák', i:['Abaligeti cseppkőbarlang: a 466 méteres főág gyalogosan, kényelmesen bejárható, óránként induló vezetéssel (az utolsó zárás előtt egy órával). 10–13 °C, 97% páratartalom, a légúti és allergiás panaszokra jótékony. Időtartam: 1 óra.','Mészégető-források barlangja','Trió- és Szuadó-barlang']},
    {t:'Természetjárás', i:['Desztináció körtúra: Orfű, Abaliget, Husztót és Kovácsszénája','Sárkány körtúra','Válogatott természeti látnivalók a Kelet-Mecsek Tájvédelmi Körzetből'], km:[['Orfű – Mánfa',19],['Orfű – Melegmányi-vízesés',20],['Orfű – Tekeres',14],['Orfű – Kovácsszénájai-rétek',16],['Orfű – Kovácsszénájai-horgásztó – Abaliget',18],['Orfű – Abaliget',27],['Orfű – Hetvehely',23],['Orfű – Jakabhegy I.',20],['Orfű – Jakabhegy III.',22],['Orfű – Éger-völgy',20],['Orfű – Remeterét',21],['Orfű – Pálos-rom – Remeterét',25]]},
    {t:'Vízisport', i:['Vitorlázás','Szörfözés','Kajak-kenu']},
    {t:'A szomszédban', i:['Orfű Fitt Jurtatábor, közvetlenül a ház mellett:','Sárkányhajó bérlése kormányossal','Indiánkenu','Tengeri kajak','Nordic walking bot bérlése','Kerékpárkölcsönzés']},
    {t:'Horgászat', hal:[['Pécsi-tó','2 200 Ft / nap · 11 000 Ft / hét'],['Orfűi-tó','2 500 Ft / nap · júl. 1 – szept. 30., 4:30–22:00'],['Kovácsszénája-tó','napijegy csónakkal 2 600 Ft · partról 2 300 Ft'],['Abaligeti horgásztó','1 000 Ft / nap, a halak megvásárolhatók · éjszakai horgászat 1 500 Ft']]},
    {t:'30 km-en belül', i:['Pécs, a kultúra városa: Zsolnay Múzeum, Dzsámi, Széchenyi tér, Bazilika, városnéző séta','Magyarhertelendi termálfürdő','Bikali Élménybirtok','Mecsextrém Park','Abaliget: cseppkőbarlang és Denevérmúzeum','Termálfürdő Magyarhertelenden és Sikondán, 10 km-en belül']}
  ]
};

window.ASZF=[
{
"n": 1,
"t": "A szolgáltató adatai",
"i": [
"Név — Adamkó Kft.",
"Cím — 7677 Orfű Dollár út 34.",
"Telefon — +36 30 45 39 216",
"E-mail cím — adamkoapartman@gmail.com",
"Web — www.adamkoapartman.hu"
]
},
{
"n": 2,
"t": "Szerződő fél",
"i": [
"A Szolgáltató által nyújtott szolgáltatásokat a Vendég veszi igénybe.",
"Amennyiben a szolgáltatásokra vonatkozó megrendelést a Vendég közvetlenül a Szolgáltatónak küldi meg, úgy a Vendég lesz a Szerződő fél. A Szolgáltató és a Vendég együttesen, amennyiben a feltételek teljesülnek, szerződéses felekké válnak (továbbiakban Felek).",
"Amennyiben a szolgáltatásokra vonatkozó megrendelést a Vendég megbízásából egy harmadik személy (továbbiakban Szervező) továbbítja a Szolgáltató felé, a szolgáltatások nyújtásának feltételeit a Szolgáltató és a Szervező közötti megállapodás szabályozza. Ebben az esetben a Szolgáltató nem köteles vizsgálni, hogy a harmadik személy jogszerűen képviseli-e a Vendéget."
]
},
{
"n": 3,
"t": "A szerződés létrejötte, a foglalás módja, módosítása, értesítési kötelezettség",
"i": [
"A Vendég szóbeli vagy írásbeli ajánlatkérésére a Szolgáltató minden esetben írásbeli ajánlatot küld. Amennyiben az ajánlat elküldésétől számított 24 órán belül nem érkezik konkrét rendelés, úgy a Szolgáltató ajánlati kötöttsége megszűnik.",
"Szóban leadott foglalás, megállapodás, módosítás, vagy annak a Szolgáltató általi szóbeli visszaigazolása nem szerződés értékű.",
"A szállás-szolgáltatás igénybevételéről szóló Szerződés meghatározott időtartamra szól.",
"Ha a Vendég a meghatározott időtartam lejárta előtt véglegesen elhagyja a szobát, a Szolgáltató jogosult a Szerződésben kikötött szolgáltatás teljes ellenértékére. A lejárati idő előtt megüresedett szobát a Szolgáltató jogosult újra értékesíteni.",
"A szállás-szolgáltatás igénybevételének Vendég által kezdeményezett meghosszabbításához a Szolgáltató előzetes hozzájárulása szükséges. Ebben az esetben a Szolgáltató kikötheti a már teljesített szolgáltatás díjának megtérítését.",
"A Szerződés módosításához és/vagy kiegészítéséhez a Felek által aláírt írásbeli megállapodás szükséges. A Szerződő fél minden esetben írásban köteles jelezni minden, a megrendeléséhez illetve a Szolgáltató visszaigazolásához képest kért változást.",
"Mindettől eltérés lehetséges eseti megállapodás megkötésével, ebben az esetben a Felek közötti jogviszonyt az eseti megállapodás határozza meg."
]
},
{
"n": 4,
"t": "Lemondási feltételek",
"i": [
"Amennyiben az apartman ház ajánlatában más feltételt nem határozott meg, a szállás-szolgáltatás kötbérmentes lemondására az érkezés dátuma előtti 7. napig van lehetőség.",
"A Vendég a Szolgáltató visszaigazolásának megküldését követően az érkezés dátumát megelőző 6. naptól a 2. napig terjedő időszakban a foglalását a foglalás összértékének 30%-ának de legalább 1 napi árnak megfelelő mértékű kötbér ellenében módosíthatja vagy mondhatja le.",
"Ha a Vendég a Szolgáltató visszaigazolásának megküldését követően az érkezés dátumát megelőző 24 órán belül lemondja a foglalását, vagy a Vendég értesítés nélküli távolmaradása esetén a Szolgáltató a foglalás összértékének 100%-ának megfelelő mértékű kötbérre jogosult.",
"Korábbi távozás esetén a fennmaradó költség 100%-a felszámításra kerül."
]
},
{
"n": 5,
"t": "A szolgáltató az alábbiakban felsorolt szolgáltatásokat nyújtja vendégei részére",
"i": [
"apartman szolgáltatás",
"kültéri élményfürdő",
"kerékpárkölcsönzés",
"szabadtéri gépkocsi parkoló őrzés nélkül, kamera megfigyelő rendszerrel",
"kenu bérlés",
"wellnes rész használat (időszakosan üzemel)",
"Az apartman ház szolgáltatásait minden Vendég csak a saját felelősségére veheti igénybe. A nem rendeltetésszerű használatból bekövetkezett kárért az Adamkó Kft. felelősséget nem vállal."
]
},
{
"n": 6,
"t": "A szolgáltatás minősége",
"i": [
"A Szolgáltató a hatályos jogszabályi rendelkezésekben előírt követelményeknek megfelelő minőségű szolgáltatást nyújt, a tőle elvárható legmagasabb szakmai színvonalon."
]
},
{
"n": 7,
"t": "A szolgáltatás igénybevételének módja, feltételei",
"i": [
"A Vendég az érkezés napján a szobát 14:00 órától foglalhatja el. Az utazás napján az apartman szobát 10:00 óráig, kell elhagyni.",
"Az apartman ház foglaltságának függvényében, térítés ellenében biztosítja a korai érkezés, illetve a késői elutazás lehetőségét egyeztetés alapján.",
"A korai érkezés és a késői elutazás esetén felszámított díj a szoba használaton felül tartalmazza a wellness részleg valamint a belső parkoló használatát is a korai érkezés időpontjától illetve a késői elutazás megadott időpontjáig.",
"Amennyiben a Vendég a meghatározott érkezési napon nem érkezik meg 18 óráig, és ennél későbbi érkezését előre nem jelzi, ez a Vendég értesítés nélküli távolmaradásának minősül, és a Szolgáltató a foglalás összértéke 100%-ának megfelelő mértékű kötbérre jogosult. A Szolgáltató jogosult ezen Vendég foglalását törölni."
]
},
{
"n": 8,
"t": "Árak",
"i": [
"A Vendég a szolgáltatások áráról mindig tájékoztatást kaphat a szolgáltatásnyújtás megkezdése előtt az apartman ház recepcióján.",
"A Szolgáltató a meghirdetett árait előzetes bejelentés nélkül megváltoztathatja. A szálloda aktuális árai az apartman ház honlapján ( http://www.adamkoapartman.hu) találhatók.",
"Az árak közlésekor a Szolgáltató megjelöli az árak adótartalmának (ÁFA, IFA) ajánlattételkor érvényes, törvény által szabályozott mértékét. A közzétett árak tartalmazzák a törvényben meghatározott ÁFA-t, nem tartalmazzák azonban az idegenforgalmi adót, amit a helyszínen kell megfizetni. A Szolgáltató a hatályos adó-törvény (ÁFA, IFA) módosulása miatti többletterheket, előzetes értesítés mellett, áthárítja a Szerződő félre.",
"A vendég a megrendelt szolgáltatások teljes ellenértékének megfizetésére köteles abban az esetben is ha az apartman házba nem érkeznek a szerződésben foglaltak szerint.",
"A Szolgáltató fenntartja magának a jogot bármely számítási, szerkesztési illetve nyilvánvaló tévedés miatti árváltoztatásra vagy egyéb módosításra."
]
},
{
"n": 9,
"t": "Ajánlatok, kedvezmények",
"i": [
"Az aktuális ajánlatok, kedvezmények, promóciók az apartman ház weboldalán kerülnek meghirdetésre.",
"A meghirdetett kedvezmények mindig egyéni szobafoglalásra vonatkoznak, kivéve, ha a kifejezetten mást kommunikál a Szolgáltató.",
"A meghirdetett kedvezmények nem vonhatók össze semmilyen más kedvezménnyel. Kivétel ez alól, ha az adott ajánlatban erre vonatkozó információt közöl a Szolgáltató.",
"A kedvezményes árak mindig a foglaltság függvényében érvényesek.",
"Ajánlatkérés, foglalás esetén a Vendég kötelessége előre jelezni, amennyiben kedvezményre jogosító kártyával, utalvánnyal, stb. rendelkezik."
]
},
{
"n": 10,
"t": "Háziállatok",
"i": [
"Az apartman ház állatbarát."
]
},
{
"n": 11,
"t": "Fizetés módja, garancia",
"i": [
"A megrendelt szolgáltatások ellenértéke fizethető a helyszínen készpénzzel, bankkártyával, SZÉP kártyával, átutalással, az apartman házba való érkezés napján.",
"Átutalás esetén – amennyiben a szolgáltatóval kötött megállapodás másként nem rendelkezik – a megrendelt szolgáltatások ellenértékét a Vendég köteles legalább két banki munkanappal az érkezés előtt az apartman ház bankszámlájára átutalni.",
"Az egyéni szobafoglalás garantálásához 30 %, kiemelt időszakokban 50 %, de legalább 1 napi szállásdíj megfizetése szükséges előlegként, mely történhet banki átutalással, készpénz befizetéssel, SZÉP kártyás fizetéssel."
]
},
{
"n": 12,
"t": "A szerződés teljesítésének elutasítása, a szolgáltatási kötelezettség megszűnése",
"i": [
"A Szolgáltató jogosult a szállásszolgáltatásra szóló Szerződést azonnali hatállyal felmondani, így a szolgáltatások nyújtását megtagadni, ha:",
"a Vendég nem rendeltetésszerűen használja a rendelkezésre bocsátott szobát, illetve a létesítményt,",
"a Vendég a szálláshely biztonságával, rendjével, annak alkalmazottaival kifogásolhatóan, durván viselkedik, alkohol, vagy drogok befolyása alatt áll, fenyegető, sértő, vagy más elfogadhatatlan viselkedést tanúsít,",
"a Vendég fertőző betegségben szenved,",
"a Szerződő fél nem teljesíti a Szerződésben meghatározott előlegfizetési kötelezettségét a meghatározott időpontig.",
"Amennyiben a felek közötti Szerződés „vis major” okokból nem teljesül, a szerződés megszűnik."
]
},
{
"n": 13,
"t": "Vendég betegsége",
"i": [
"Amennyiben a szállás-szolgáltatás igénybevételének időtartama alatt a Vendég megbetegszik, és maga nem képes saját érdekében eljárni, a Szolgáltató orvosi segítséget kér a vendég részére az egészségügyi ellátást végző helyi intézmények valamelyikénél."
]
},
{
"n": 14,
"t": "Elhelyezési garancia",
"i": [
"Amennyiben a Szolgáltató a Szerződésben szereplő szolgáltatásokat saját hibájából (pl. túltöltés, ideiglenes üzemeltetési problémák, stb.) nem tudja biztosítani, a Szolgáltató köteles a Vendég elhelyezéséről haladéktalanul gondoskodni.",
"A Szolgáltató köteles: a Szerződésben szereplő szolgáltatásokat, az abban visszaigazolt áron, az ott kikötött időtartamra – vagy az akadályoztatás megszűntéig – egy másik, ugyanazon vagy magasabb kategóriájú szálláshelyen biztosítani/felajánlani. A helyettesítő szálláshely biztosításának valamennyi többletköltsége a Szolgáltatót terheli",
"ingyenes transzfert biztosítani a Vendég részére a felajánlott helyettesítő szálláshelyre való költözéshez, és az esetleges későbbi visszaköltözéshez",
"Amennyiben a Szolgáltató ezen kötelezettségeinek maradéktalanul eleget tesz, illetve, ha a Vendég a számára felajánlott helyettesítő szálláslehetőséget elfogadta, utólagos kártérítési igénnyel a Szerződő fél nem élhet."
]
},
{
"n": 15,
"t": "A szerződő fél jogai",
"i": [
"A Szerződés értelmében a Vendég jogosult a megrendelt szoba, valamint a szálláshely azon létesítményeinek rendeltetésszerű használatára, melyek beletartoznak a szokásos szolgáltatási körbe, és nem esnek speciális feltételek hatálya alá.",
"A Vendég a Szolgáltató által nyújtott szolgáltatások teljesítésével kapcsolatban panasszal élhet a szálláshelyen való tartózkodás időtartama alatt. A Szolgáltató ezen időszakban hozzá írásban igazoltan eljuttatott (vagy általa jegyzőkönyvbe felvett) panasz kezelésére vállal kötelezettséget.",
"A Vendég panasztételi joga a szálláshelyről történt elutazásakor megszűnik."
]
},
{
"n": 16,
"t": "A szerződő fél kötelezettségei",
"i": [
"A Vendég érkezéskor köteles az apartman ház bejelentő lapot valós adataival kitölteni, szobánként egy személy fényképes igazolványát (személyi igazolvány vagy vezetői engedély vagy útlevél) a recepciósnak bemutatni.",
"A Szerződő fél köteles a Szerződésben megrendelt szolgáltatások ellenértékét a Szerződésben meghatározott időpontig és módon kiegyenlíteni.",
"A Szolgáltató irányába megrendelést 18 év alatti személy nem kezdeményezhet szülői engedély nélkül. A szállodában tartózkodó vendég köteles gondoskodik arról, hogy a felelőssége alá tartozó 14 év alatti gyermek csak felnőtt felügyelete mellett tartózkodjon a Szolgáltató apartman ház, annak lakóegységeiben, közösségi tereiben."
]
},
{
"n": 17,
"t": "A szerződő fél kártérítési felelőssége",
"i": [
"A Vendég mindazon károkért és hátrányokért felelős, melyeket a Szolgáltató vagy harmadik személy a Vendég, vagy kísérője, vagy az ő felelőssége alá tartozó más személyek hibájából elszenved. E felelősség akkor is fennáll, amennyiben a károsultnak jogában áll kárának megtérítését közvetlenül a Szolgáltatótól igényelni."
]
},
{
"n": 18,
"t": "A szolgáltató jogai",
"i": [
"Amennyiben a Vendég az igénybevett, vagy a Szerződésben megrendelt, de igénybe nem vett kötbérköteles szolgáltatások díjának megfizetésére vonatkozó kötelezettségének nem tesz eleget, a Szolgáltatót követelései biztosítására zálogjog illeti meg a vendégnek azon személyes tulajdontárgyain, amelyeket az apartman házba magával vitt."
]
},
{
"n": 19,
"t": "A Szolgáltató kötelezettsége",
"i": [
"A Szolgáltató köteles:",
"a szerződés alapján megrendelt szállást és egyéb szolgáltatásokat az érvényes előírások, szolgáltatás sztenderdek szerint teljesíteni",
"a Vendég írásos panaszát kivizsgálni és a probléma kezeléséhez szükséges lépéseket megtenni, melyet köteles írásban is rögzíteni."
]
},
{
"n": 20,
"t": "A szolgáltató kártérítési felelőssége",
"i": [
"A Szolgáltató felelősséget vállal minden olyan, a Vendéget ért kárért, mely a létesítményein belül, a Szolgáltató, vagy annak alkalmazottai hibájából következett be.",
"A Szolgáltató felelőssége nem terjed ki azokra a káreseményekre, amelyek a Szolgáltató alkalmazottainak és vendégeinek körén kívül eső elháríthatatlan ok miatt következtek be, vagy azokat a vendég maga okozta.",
"A Szolgáltató kijelölhet olyan helyeket az apartman házban, ahová Vendég nem léphet be. Az ilyen helyeken történt esetleges kárért, sérülésért a Szolgáltató felelősséget nem vállal.",
"A Vendégnek az őt ért kárt azonnal jelentenie kell az apartman házban, és minden szükséges adatot az apartman ház rendelkezésére kell bocsátania, amely a káreset körülményeinek tisztázásához, esetleg a rendőrségi jegyzőkönyv felvételéhez/rendőrségi eljáráshoz szükséges.",
"A Szolgáltató felelősséget vállal azért a kárért is, amelyet a megszálló Vendég dolgainak elvesztése, elpusztulása vagy megsérülése folytán szenved el, abban az esetben, ha a Vendég a Szolgáltató által kijelölt, illetőleg általában erre rendelt helyen, vagy amelyeket a Szolgáltató olyan alkalmazottjának adott át, akit dolgai átvételére jogosultnak tarthatott.",
"Értéktárgyakért, értékpapírokért és készpénzért a Szolgáltató csak akkor felelős, ha a dolgot megőrzésre kifejezetten átvette, vagy a kár olyan okból következett be, amelyért az általános szabályok szerint felelősséggel tartozik. Ebben az esetben a bizonyítás a Vendéget terheli.",
"A kártérítés mértéke a Szerződés szerinti napi szobaár összegének az ötvenszerese, kivéve, ha a kár ennél kevesebb."
]
},
{
"n": 21,
"t": "Titoktartás",
"i": [
"A Szolgáltató a Vendég vagy a Szervező által önkéntes adatszolgáltatás keretében rendelkezésére bocsátott személyes adatokat bizalmasan kezeli, kizárólag az egyes Vendégek és Szervezők azonosításához, illetve a szerződés teljesítéséhez, a sikeres teljesítéshez szükséges mértékben használja fel.",
"A Vendég és a Szervező tudomásul veszi, hogy a Szolgáltató a Vendéggel és a Szervezővel szemben fennálló igényének érvényesítése érdekében a Vendég és a Szervező személyes adatait felhasználhatja, valamint a jogszabály által feljogosított szervek részére a Vendég és a Szervező személyes adatait átadhatja.",
"A Szolgáltató a Szerződésben foglalt kötelezettsége teljesítése során köteles a személyes adatok védelméről és a közérdekű adatok nyilvánosságáról szóló 1992. évi LXIII. Törvény, és az adatvédelemmel kapcsolatos vonatkozó jogszabályok rendelkezéseinek - és amennyiben ezt a Szerződő fél a Szolgáltató tudomására hozta - a Szerződő fél vonatkozó belső szabályainak megfelelően eljárni.",
"A Szolgáltató az Adatkezelési Nyilatkozatában meghatározottak szerint jár el."
]
},
{
"n": 22,
"t": "Vis major",
"i": [
"Azon ok, vagy körülmény (például; háború, tűz, árvíz, időjárásbeli viszontagság, áramhiány, sztrájk bekövetkezése), amely felett a fél nem bír ellenőrzéssel (vis major), bármely felet felmentik a Szerződésből eredő kötelességeik teljesítése alól, amíg ezen ok vagy körülmény fennáll. A felek egyetértenek abban, hogy minden tőlük telhetőt megtesznek, hogy ezen okok és körülmények bekövetkeztének lehetőségét a lehető legalacsonyabb szintre szorítsák, és az ezáltal okozott kárt vagy késedelmet a lehető leghamarabb helyrehozzák."
]
},
{
"n": 23,
"t": "A felek jogviszonyában alkalmazandó jog, eljáró bírósága",
"i": [
"A szolgáltatási szerződésből eredő bármely jogvita lefolytatására a szolgáltatás helye szerinti jog az irányadó és a szolgáltatás helye szerinti hatáskörrel rendelkező bíróság az illetékes. A Szolgáltató és a Szerződő fél közötti jogviszonyra a magyar jogszabályok rendelkezései az irányadóak."
]
}
];

/* ---------- Adatkezelési tájékoztató (az ajánlatkérő űrlaphoz és a térképhez) ----------
   ELLENŐRIZNI élesítés előtt: a tárhelyszolgáltató neve és címe (5. pont), a megőrzési idő (4. pont),
   és hogy az Adamkó Kft. adatai (cégjegyzékszám, adószám) kellenek-e a tájékoztatóba. */
window.ADATKEZELES=[
{"n":1,"t":"Az adatkezelő","i":[
"Név — Adamkó Kft.",
"Cím — 7677 Orfű, Dollár utca 34.",
"Telefon — +36 30 453 9216",
"E-mail cím — adamkoapartman@gmail.com",
"Web — www.adamkoapartman.hu"
]},
{"n":2,"t":"Milyen adatokat kezelünk","i":[
"Az ajánlatkérő űrlapon megadott adatokat: név, e-mail cím, telefonszám, az érkezés dátuma, az éjszakák száma, a felnőttek és a gyermekek száma, a választott apartmantípus, valamint a megjegyzésben megadott információk.",
"A tömeges, automatizált küldés kiszűrésére az űrlap küldésekor az IP-cím egyirányúan titkosított lenyomatát legfeljebb 1 órán át tároljuk. Magát az IP-címet nem mentjük el."
]},
{"n":3,"t":"Az adatkezelés célja és jogalapja","i":[
"Cél: az Ön kérésére ajánlat készítése, a foglalás egyeztetése és a kapcsolattartás.",
"Jogalap: a szerződés megkötését megelőzően, az Ön kérésére megtett lépések (GDPR 6. cikk (1) bekezdés b) pont). Az IP-lenyomat kezelésének jogalapja a weboldal biztonságos működéséhez fűződő jogos érdekünk (GDPR 6. cikk (1) bekezdés f) pont)."
]},
{"n":4,"t":"Meddig őrizzük az adatokat","i":[
"Ha az ajánlatból nem lesz foglalás, az ajánlatkérést legkésőbb egy év elteltével töröljük.",
"Ha foglalás lesz belőle, az adatokat a szerződés teljesítéséhez szükséges ideig, illetve a számviteli és a szálláshely-szolgáltatásra vonatkozó jogszabályokban előírt ideig őrizzük."
]},
{"n":5,"t":"Ki fér hozzá az adatokhoz","i":[
"Az ajánlatkérést kizárólag az Adamkó Kft. látja. Az adatokat nem adjuk el, és harmadik félnek csak akkor adjuk át, ha ezt jogszabály kötelezővé teszi.",
"Az űrlap tartalmát a weboldal e-mailben továbbítja a fenti e-mail címre. A leveleket a Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Írország) Gmail szolgáltatása tárolja, a weboldalt a tárhelyszolgáltató szervere futtatja. Mindketten adatfeldolgozóként járnak el."
]},
{"n":6,"t":"Az Ön jogai","i":[
"Kérhet tájékoztatást arról, milyen adatát kezeljük, kérheti az adatai helyesbítését, törlését vagy kezelésének korlátozását, tiltakozhat az adatkezelés ellen, és kérheti adatai átadását (adathordozhatóság).",
"Kérését a fenti e-mail címen vagy postai úton jelezheti; legkésőbb egy hónapon belül válaszolunk.",
"Ha úgy érzi, hogy az adatkezelés sérti a jogait, panaszt tehet a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH, 1055 Budapest, Falk Miksa utca 9–11., postacím: 1363 Budapest, Pf. 9., telefon: +36 1 391 1400, e-mail: ugyfelszolgalat@naih.hu, www.naih.hu), vagy bírósághoz fordulhat."
]},
{"n":7,"t":"Sütik és a térkép","i":[
"A weboldal nem használ követő vagy hirdetési sütit, és nem méri a látogatottságot.",
"A Kapcsolat részben lévő Google-térkép csak akkor töltődik be, ha a „Térkép betöltése” gombra kattint, vagy ha a süti-ablakban engedélyezte a Google Térképet. Ekkor a böngészője kapcsolatba lép a Google szervereivel: a Google láthatja az IP-címét, és saját sütiket helyezhet el. Erről a Google adatvédelmi tájékoztatója (policies.google.com/privacy) ad részletes információt.",
"A süti-ablakban hozott döntését (engedélyezte-e a Google Térképet és mikor) a böngészője helyi tárhelyén (localStorage) őrizzük, a szerverre nem kerül. A lábléc „Süti-beállítások” gombjával bármikor módosíthatja.",
"A tartalomkezelő (admin) felület belépéskor egy, a működéséhez szükséges munkamenet-sütit használ; ez a látogatókat nem érinti."
]}
];
