// data-world.js — katalog negara/liga/klub dunia V2.2 + V2.3.
// V2.3: logo asli semua klub dari infobox Wikipedia (assets/logos/<id>.png,
// fair-use, lihat CREDITS-DATA.md), bendera negara assets/flags/, pemain asli
// Wikipedia per liga di data/players/<leagueId>.js (lazy-load). Badge SVG
// prosedural di sini hanya fallback bila logo gagal dimuat. Divisi kedua Eropa
// ada di js/data-lower.js.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};

  // [nama, singkat, kota, stadion, kapasitas, warna, warna2, berdiri, idOpsional]
  var RAW = [
    // id, negara, namaLiga, koefisien, skalaFinansial, kekuatanAtas, kekuatanBawah, klub[]
    ['my-super','MY','Malaysia Super League',0.72,1.1,80,69,[
      ['Johor Darul Ta’zim','JDT','Johor Bahru','Sultan Ibrahim',40000,'#1e3a8a','#dc2626',1972,'jdt'],
      ['Selangor FC','SEL','Shah Alam','MBPJ',25000,'#b91c1c','#facc15',1936,'selangor'],
      ['Sabah FC','SAB','Kota Kinabalu','Likas',35000,'#dc2626','#ffffff',1963],
      ['Terengganu FC','TER','Kuala Terengganu','Sultan Mizan Zainal Abidin',50000,'#111827','#ffffff',1956],
      ['Kuala Lumpur City','KLC','Kuala Lumpur','Kuala Lumpur Stadium',18000,'#dc2626','#ffffff',1974],
      ['Kuching City','KCH','Kuching','Sarawak Stadium',40000,'#16a34a','#ffffff',2015],
      ['Penang FC','PEN','George Town','City Stadium',20000,'#1d4ed8','#facc15',1920],
      ['Negeri Sembilan FC','NSE','Seremban','Tuanku Abdul Rahman',45000,'#b91c1c','#111827',1923],
      ['Perak FC','PER','Ipoh','Perak Stadium',42500,'#facc15','#111827',1921],
      ['Kelantan Darul Naim','KEL','Kota Bharu','Sultan Muhammad IV',30000,'#dc2626','#ffffff',1946],
      ['PDRM FC','PDR','Selayang','Selayang Stadium',16000,'#1e3a8a','#ffffff',1990],
      ['DPMM FC','DPM','Bandar Seri Begawan','Hassanal Bolkiah',28000,'#b91c1c','#facc15',1994]]],
    ['th-thai1','TH','Thai League 1',0.74,1.2,82,70,[
      ['Buriram United','BUR','Buriram','Chang Arena',32000,'#1d4ed8','#f97316',1970,'buriram'],
      ['Bangkok United','BKK','Bangkok','Thammasat Stadium',25000,'#dc2626','#111827',1988,'bangkok'],
      ['Port FC','POR','Bangkok','PAT Stadium',12000,'#f97316','#1e3a8a',1967,'shandong'],
      ['BG Pathum United','BGP','Pathum Thani','BG Stadium',15000,'#1d4ed8','#ffffff',2006],
      ['Muangthong United','MTU','Nonthaburi','Thunderdome',15000,'#b91c1c','#111827',1989],
      ['Chiangrai United','CRU','Chiang Rai','Singha Stadium',12000,'#f97316','#111827',2009],
      ['Ratchaburi FC','RAT','Ratchaburi','Dragon Solar Park',10000,'#f97316','#ffffff',2004],
      ['Sukhothai FC','SUK','Sukhothai','Thalay Luang',8000,'#dc2626','#ffffff',2009],
      ['Nakhon Ratchasima','NKR','Nakhon Ratchasima','80th Birthday Stadium',24000,'#f97316','#111827',1999],
      ['Uthai Thani FC','UTH','Uthai Thani','Uthai Thani Stadium',6000,'#7c3aed','#ffffff',1937],
      ['Rayong FC','RAY','Rayong','Rayong Province Stadium',7500,'#dc2626','#ffffff',2009],
      ['Lamphun Warriors','LAM','Lamphun','Lamphun Stadium',6000,'#ffffff','#b91c1c',2011],
      ['Khon Kaen United','KKU','Khon Kaen','Khon Kaen Stadium',8000,'#b91c1c','#111827',2015],
      ['Nongbua Pitchaya','NBP','Nong Bua Lamphu','Pitchaya Stadium',6000,'#ec4899','#ffffff',2010],
      ['Kanchanaburi Power','KAN','Kanchanaburi','Kanchanaburi Stadium',8000,'#16a34a','#ffffff',2017],
      ['Ayutthaya United','AYU','Ayutthaya','Ayutthaya Stadium',6000,'#1d4ed8','#ffffff',2007]]],
    ['vn-vleague','VN','V.League 1',0.70,0.9,79,68,[
      ['Thep Xanh Nam Dinh','NDI','Nam Dinh','Thien Truong',30000,'#1d4ed8','#ffffff',1965],
      ['Hanoi FC','HAN','Hanoi','Hang Day',22500,'#7c3aed','#facc15',2006,'hanoi'],
      ['Cong An Ha Noi','CAH','Hanoi','Hang Day',22500,'#b91c1c','#ffffff',1956],
      ['The Cong Viettel','VIE','Hanoi','Hang Day',22500,'#dc2626','#ffffff',1954],
      ['Hai Phong FC','HAI','Hai Phong','Lach Tray',30000,'#b91c1c','#ffffff',1952],
      ['Becamex Binh Duong','BIN','Thu Dau Mot','Go Dau',18250,'#7c2d12','#facc15',1976],
      ['Hoang Anh Gia Lai','HAG','Pleiku','Pleiku Stadium',12000,'#f97316','#ffffff',2001],
      ['Dong A Thanh Hoa','THA','Thanh Hoa','Thanh Hoa Stadium',14000,'#facc15','#b91c1c',1962],
      ['Song Lam Nghe An','SLN','Vinh','Vinh Stadium',18000,'#eab308','#111827',1979],
      ['Quang Nam FC','QNA','Tam Ky','Tam Ky Stadium',15000,'#1d4ed8','#ffffff',1997],
      ['Hong Linh Ha Tinh','HLT','Ha Tinh','Ha Tinh Stadium',20000,'#b91c1c','#ffffff',2019],
      ['SHB Da Nang','DAN','Da Nang','Hoa Xuan',20000,'#f97316','#ffffff',1976],
      ['PVF-CAND','PVF','Hung Yen','PVF Stadium',6000,'#16a34a','#ffffff',2018],
      ['Ninh Binh FC','NBI','Ninh Binh','Ninh Binh Stadium',22000,'#b91c1c','#ffffff',2015]]],
    ['sg-spl','SG','Singapore Premier League',0.66,1.3,79,68,[
      ['Lion City Sailors','LCS','Singapura','Bishan Stadium',6000,'#2563eb','#ffffff',1945,'lion'],
      ['Tampines Rovers','TAM','Tampines','Our Tampines Hub',5000,'#facc15','#111827',1945],
      ['Albirex Niigata (S)','ALB','Jurong East','Jurong East Stadium',2700,'#f97316','#1e3a8a',2004],
      ['Geylang International','GEY','Bedok','Bedok Stadium',3800,'#16a34a','#ffffff',1973],
      ['Hougang United','HOU','Hougang','Hougang Stadium',3800,'#f97316','#111827',1981],
      ['Balestier Khalsa','BAL','Toa Payoh','Toa Payoh Stadium',3900,'#b91c1c','#ffffff',1898],
      ['Tanjong Pagar United','TPU','Queenstown','Queenstown Stadium',3800,'#dc2626','#ffffff',1974],
      ['Young Lions','YLI','Singapura','Jalan Besar',6000,'#dc2626','#ffffff',2002]]],
    ['ph-pfl','PH','Philippines Football League',0.60,0.6,76,64,[
      ['Kaya FC Iloilo','KAY','Iloilo','Iloilo Sports Complex',7000,'#eab308','#111827',1996,'kaya'],
      ['Dynamic Herb Cebu','CEB','Cebu','Dynamic Herb Sports Complex',5000,'#16a34a','#ffffff',2021],
      ['Stallion Laguna','STA','Binan','Binan Football Stadium',2600,'#f97316','#111827',2002],
      ['Davao Aguilas','DAV','Davao','Davao del Norte Sports Complex',6000,'#111827','#facc15',2017],
      ['United City FC','UNI','Capas','New Clark City Athletics',20000,'#111827','#ffffff',2012],
      ['Loyola FC','LOY','Manila','Rizal Memorial',12500,'#f97316','#1e3a8a',2006],
      ['Manila Digger','MAN','Manila','Rizal Memorial',12500,'#1d4ed8','#ffffff',2018],
      ['One Taguig FC','TAG','Taguig','McKinley Hill',2000,'#111827','#facc15',2023],
      ['Maharlika FC','MAH','Manila','Rizal Memorial',12500,'#7c3aed','#ffffff',2019],
      ['Mendiola FC 1991','MEN','Manila','Rizal Memorial',12500,'#b91c1c','#ffffff',1991]]],
    ['jp-j1','JP','J1 League',0.86,4.5,84,74,[
      ['Kashima Antlers','KAS','Kashima','Kashima Soccer Stadium',40500,'#b91c1c','#1e3a8a',1947],
      ['Kashiwa Reysol','KRE','Kashiwa','Sankyo Frontier',15109,'#facc15','#111827',1940],
      ['Kyoto Sanga','KYO','Kyoto','Sanga Stadium',21600,'#7c3aed','#ffffff',1922],
      ['Vissel Kobe','VIS','Kobe','Noevir Stadium',30132,'#7f1d1d','#ffffff',1966],
      ['Sanfrecce Hiroshima','SAN','Hiroshima','Edion Peace Wing',28520,'#7c3aed','#ffffff',1938],
      ['Machida Zelvia','MAC','Machida','Machida GION',15320,'#1d4ed8','#ffffff',1989],
      ['Kawasaki Frontale','KAW','Kawasaki','Todoroki',26827,'#38bdf8','#111827',1955],
      ['Urawa Red Diamonds','URA','Saitama','Saitama Stadium',63700,'#dc2626','#ffffff',1950],
      ['Cerezo Osaka','CER','Osaka','Yodoko Sakura',24481,'#ec4899','#1e3a8a',1957],
      ['Gamba Osaka','GAM','Suita','Panasonic Stadium',39694,'#1d4ed8','#111827',1980],
      ['FC Tokyo','FCT','Tokyo','Ajinomoto Stadium',49970,'#1d4ed8','#dc2626',1935],
      ['Nagoya Grampus','NAG','Nagoya','Toyota Stadium',45000,'#b91c1c','#facc15',1939],
      ['Avispa Fukuoka','AVI','Fukuoka','Best Denki Stadium',22563,'#1e3a8a','#ffffff',1982],
      ['Shimizu S-Pulse','SHI','Shizuoka','IAI Stadium',20248,'#f97316','#ffffff',1991],
      ['Albirex Niigata','ALN','Niigata','Denka Big Swan',42300,'#f97316','#1e3a8a',1955],
      ['Fagiano Okayama','FAG','Okayama','City Light Stadium',15679,'#7f1d1d','#ffffff',2004],
      ['Tokyo Verdy','VER','Tokyo','Ajinomoto Stadium',49970,'#16a34a','#ffffff',1969],
      ['Shonan Bellmare','SHO','Hiratsuka','Lemon Gas Stadium',18364,'#16a34a','#38bdf8',1968],
      ['Yokohama FC','YFC','Yokohama','Nippatsu Mitsuzawa',15454,'#38bdf8','#ffffff',1998],
      ['Yokohama F. Marinos','MAR','Yokohama','Nissan Stadium',72327,'#1d4ed8','#dc2626',1972]]],
    ['kr-k1','KR','K League 1',0.84,3.8,83,73,[
      ['Jeonbuk Hyundai Motors','JEO','Jeonju','Jeonju World Cup',42477,'#16a34a','#111827',1994],
      ['Gimcheon Sangmu','GIM','Gimcheon','Gimcheon Stadium',20000,'#b91c1c','#ffffff',1984],
      ['Daejeon Hana Citizen','DAE','Daejeon','Daejeon World Cup',40787,'#7c3aed','#ffffff',1997],
      ['Pohang Steelers','POH','Pohang','Steel Yard',17443,'#b91c1c','#111827',1973],
      ['Gangwon FC','GAN','Gangneung','Gangneung Stadium',21000,'#f97316','#111827',2008],
      ['FC Seoul','SEO','Seoul','Seoul World Cup',66704,'#b91c1c','#111827',1983],
      ['Gwangju FC','GWA','Gwangju','Gwangju Football Stadium',10000,'#facc15','#111827',2010],
      ['FC Anyang','ANY','Anyang','Anyang Stadium',17000,'#7c3aed','#ffffff',2013],
      ['Jeju SK','JEJ','Seogwipo','Jeju World Cup',35657,'#f97316','#111827',1982],
      ['Ulsan HD','ULS','Ulsan','Ulsan Munsu',44466,'#1d4ed8','#facc15',1983],
      ['Suwon FC','SUW','Suwon','Suwon Stadium',11238,'#b91c1c','#1e3a8a',2003],
      ['Daegu FC','DAG','Daegu','DGB Daegu Bank Park',12000,'#38bdf8','#ffffff',2002]]],
    ['sa-spl','SA','Saudi Pro League',0.85,9,85,72,[
      ['Al Hilal','HIL','Riyadh','Kingdom Arena',26500,'#1d4ed8','#ffffff',1957],
      ['Al Nassr','NAS','Riyadh','Al-Awwal Park',25000,'#facc15','#1e3a8a',1955],
      ['Al Ahli','AHL','Jeddah','King Abdullah Sports City',62000,'#16a34a','#ffffff',1937],
      ['Al Ittihad','ITT','Jeddah','King Abdullah Sports City',62000,'#facc15','#111827',1927],
      ['Al Qadsiah','QAD','Khobar','Prince Saud bin Jalawi',26000,'#b91c1c','#ffffff',1967],
      ['Al Taawoun','TAA','Buraidah','King Abdullah Sport City',25000,'#facc15','#b91c1c',1956],
      ['Al Shabab','SHA','Riyadh','Al-Shabab Club Stadium',15000,'#ffffff','#111827',1947],
      ['Al Ettifaq','ETT','Dammam','Ego Stadium',15000,'#16a34a','#ffffff',1945],
      ['Al Fayha','FAY','Al Majmaah','Al Majmaah Sports City',7000,'#f97316','#1e3a8a',1953],
      ['Al Fateh','FAT','Al Mubarraz','Al Fateh Stadium',11950,'#1d4ed8','#16a34a',1958],
      ['Al Riyadh','RIY','Riyadh','Prince Faisal bin Fahd',22000,'#b91c1c','#ffffff',1954],
      ['Al Khaleej','KHA','Saihat','Prince Mohamed bin Fahd',26000,'#16a34a','#facc15',1945],
      ['Damac FC','DAM','Khamis Mushait','Prince Sultan bin Abdulaziz',20000,'#b91c1c','#ffffff',1972],
      ['Al Kholood','KHO','Ar Rass','Al Hazem Club Stadium',8000,'#7c3aed','#ffffff',1970],
      ['Al Okhdood','OKH','Najran','Prince Hathloul',10000,'#1d4ed8','#ffffff',1976],
      ['Al Hazem','HAZ','Ar Rass','Al Hazem Club Stadium',8000,'#facc15','#b91c1c',1957],
      ['Neom SC','NEO','Tabuk','King Khalid Sport City',12000,'#0ea5e9','#ffffff',1965],
      ['Al Najma','NAJ','Unaizah','Al Najma Club Stadium',7000,'#16a34a','#ffffff',1960]]],
    // V2.9.3: Amerika Serikat / MLS (rumah Lionel Messi di Inter Miami).
    // Klub/stadion asli; logo badge prosedural berlabel (logoFile:false),
    // skuad bintang asli parsial di data/players/us-mls.js + generated.
    ['us-mls','US','Major League Soccer',0.82,7,82,71,[
      ['Inter Miami CF','MIA','Miami','Chase Stadium',21550,'#f9a8d4','#111827',2018],
      ['Los Angeles FC','LAFC','Los Angeles','BMO Stadium',22000,'#111827','#ca8a04',2014],
      ['Vancouver Whitecaps','VAN','Vancouver','BC Place',54500,'#1d4ed8','#ffffff',1974],
      ['FC Cincinnati','CIN','Cincinnati','TQL Stadium',26000,'#f97316','#1e3a8a',2016],
      ['Philadelphia Union','PHI','Chester','Subaru Park',18500,'#1e3a8a','#ca8a04',2008],
      ['Columbus Crew','CLB','Columbus','Lower.com Field',20371,'#facc15','#111827',1994],
      ['LA Galaxy','LAG','Los Angeles','Dignity Health Sports Park',27000,'#ffffff','#1e3a8a',1994],
      ['Seattle Sounders','SEA','Seattle','Lumen Field',68740,'#16a34a','#1d4ed8',1974],
      ['New York City FC','NYC','New York','Yankee Stadium',47309,'#38bdf8','#1e3a8a',2013],
      ['Orlando City SC','ORL','Orlando','Inter&Co Stadium',25500,'#7c3aed','#facc15',2010],
      ['Charlotte FC','CLT','Charlotte','Bank of America Stadium',74867,'#2563eb','#111827',2019],
      ['San Diego FC','SD','San Diego','Snapdragon Stadium',35000,'#111827','#dc2626',2023],
      ['Minnesota United','MIN','Saint Paul','Allianz Field',19400,'#38bdf8','#111827',2010],
      ['Portland Timbers','POR','Portland','Providence Park',25218,'#166534','#ca8a04',1975],
      ['Austin FC','ATX','Austin','Q2 Stadium',20461,'#16a34a','#111827',2018],
      ['New York Red Bulls','RBNY','Harrison','Sports Illustrated Stadium',25000,'#dc2626','#ffffff',1994],
      ['Nashville SC','NSH','Nashville','Geodis Park',30000,'#facc15','#1e3a8a',2016],
      ['Chicago Fire FC','CHI','Chicago','Soldier Field',61500,'#b91c1c','#38bdf8',1997],
      ['New England Revolution','NE','Foxborough','Gillette Stadium',65878,'#1e3a8a','#b91c1c',1994],
      ['Atlanta United','ATL','Atlanta','Mercedes-Benz Stadium',71000,'#111827','#b91c1c',2014],
      ['Toronto FC','TOR','Toronto','BMO Field',30991,'#b91c1c','#9ca3af',2005],
      ['CF Montreal','MTL','Montreal','Saputo Stadium',19619,'#1d4ed8','#111827',1992],
      ['D.C. United','DC','Washington','Audi Field',20000,'#111827','#b91c1c',1994],
      ['Houston Dynamo','HOU','Houston','Shell Energy Stadium',22039,'#f97316','#111827',2005],
      ['FC Dallas','DAL','Frisco','Toyota Stadium',19400,'#b91c1c','#1e3a8a',1996],
      ['Colorado Rapids','COL','Commerce City','Dick Sporting Goods Park',18061,'#7f1d3a','#38bdf8',1995],
      ['Real Salt Lake','RSL','Sandy','America First Field',20213,'#b91c1c','#1e3a8a',2004],
      ['San Jose Earthquakes','SJ','San Jose','PayPal Park',18000,'#1d4ed8','#111827',1974],
      ['Sporting Kansas City','SKC','Kansas City','Children Mercy Park',18467,'#38bdf8','#1e3a8a',1995],
      ['St. Louis City SC','STL','St. Louis','Energizer Park',22423,'#b91c1c','#1e3a8a',2019]]],
    ['au-aleague','AU','A-League Men',0.74,2.2,79,69,[
      ['Auckland FC','AUC','Auckland','Go Media Stadium',25000,'#1e3a8a','#38bdf8',2024],
      ['Melbourne City','MCY','Melbourne','AAMI Park',29950,'#38bdf8','#ffffff',2009],
      ['Western United','WUN','Melbourne','Ironbark Fields',5000,'#16a34a','#111827',2017],
      ['Western Sydney Wanderers','WSW','Sydney','CommBank Stadium',30000,'#b91c1c','#111827',2012],
      ['Sydney FC','SYD','Sydney','Allianz Stadium',42500,'#38bdf8','#1e3a8a',2004],
      ['Melbourne Victory','MVC','Melbourne','AAMI Park',29950,'#1d4ed8','#ffffff',2004],
      ['Adelaide United','ADE','Adelaide','Coopers Stadium',16500,'#b91c1c','#facc15',2003],
      ['Macarthur FC','MAC','Sydney','Campbelltown Stadium',20000,'#111827','#facc15',2017],
      ['Central Coast Mariners','CCM','Gosford','Industree Group Stadium',20195,'#facc15','#1e3a8a',2004],
      ['Wellington Phoenix','WEL','Wellington','Sky Stadium',34500,'#facc15','#111827',2007],
      ['Perth Glory','PER','Perth','HBF Park',20500,'#7c3aed','#ffffff',1995],
      ['Brisbane Roar','BRI','Brisbane','Suncorp Stadium',52500,'#f97316','#1e3a8a',1957],
      ['Newcastle Jets','NEW','Newcastle','McDonald Jones Stadium',33000,'#b91c1c','#1d4ed8',2000]]],
    ['en-premier','EN','Premier League',1.0,26,88,78,[
      ['Arsenal','ARS','London','Emirates Stadium',60704,'#dc2626','#ffffff',1886],
      ['Manchester City','MCI','Manchester','Etihad Stadium',53400,'#38bdf8','#ffffff',1880],
      ['Liverpool','LIV','Liverpool','Anfield',61276,'#b91c1c','#ffffff',1892],
      ['Chelsea','CHE','London','Stamford Bridge',40343,'#1d4ed8','#ffffff',1905],
      ['Newcastle United','NEW','Newcastle','St James Park',52305,'#111827','#ffffff',1892],
      ['Tottenham Hotspur','TOT','London','Tottenham Hotspur Stadium',62850,'#ffffff','#1e3a8a',1882],
      ['Manchester United','MUN','Manchester','Old Trafford',74310,'#dc2626','#facc15',1878],
      ['Aston Villa','AVL','Birmingham','Villa Park',42682,'#7f1d3a','#38bdf8',1874],
      ['Brighton & Hove Albion','BHA','Brighton','Amex Stadium',31800,'#1d4ed8','#ffffff',1901],
      ['West Ham United','WHU','London','London Stadium',62500,'#7f1d3a','#38bdf8',1895],
      ['Crystal Palace','CRY','London','Selhurst Park',25486,'#1d4ed8','#dc2626',1905],
      ['Fulham','FUL','London','Craven Cottage',29589,'#ffffff','#111827',1879],
      ['Brentford','BRE','London','Gtech Community Stadium',17250,'#dc2626','#ffffff',1889],
      ['Bournemouth','BOU','Bournemouth','Vitality Stadium',11307,'#b91c1c','#111827',1899],
      ['Everton','EVE','Liverpool','Hill Dickinson Stadium',52888,'#1d4ed8','#ffffff',1878],
      ['Nottingham Forest','NFO','Nottingham','City Ground',30445,'#dc2626','#ffffff',1865],
      ['Wolverhampton Wanderers','WOL','Wolverhampton','Molineux',31750,'#f59e0b','#111827',1877],
      ['Leeds United','LEE','Leeds','Elland Road',37608,'#ffffff','#facc15',1919],
      ['Burnley','BUR','Burnley','Turf Moor',21944,'#7f1d3a','#38bdf8',1882],
      ['Sunderland','SUN','Sunderland','Stadium of Light',49000,'#dc2626','#ffffff',1879]]],
    ['es-laliga','ES','La Liga',0.95,16,88,76,[
      ['Real Madrid','RMA','Madrid','Santiago Bernabeu',83186,'#ffffff','#f59e0b',1902],
      ['FC Barcelona','BAR','Barcelona','Camp Nou',99354,'#7f1d3a','#1d4ed8',1899],
      ['Atletico Madrid','ATM','Madrid','Metropolitano',70460,'#dc2626','#ffffff',1903],
      ['Athletic Club','ATH','Bilbao','San Mames',53289,'#dc2626','#ffffff',1898],
      ['Villarreal CF','VIL','Villarreal','La Ceramica',23000,'#facc15','#1d4ed8',1923],
      ['Real Betis','BET','Sevilla','Benito Villamarin',60720,'#16a34a','#ffffff',1907],
      ['Celta Vigo','CEL','Vigo','Balaidos',24870,'#38bdf8','#ffffff',1923],
      ['Rayo Vallecano','RAY','Madrid','Vallecas',14505,'#ffffff','#dc2626',1924],
      ['CA Osasuna','OSA','Pamplona','El Sadar',23516,'#b91c1c','#1e3a8a',1920],
      ['RCD Mallorca','MLL','Palma','Son Moix',23142,'#b91c1c','#111827',1916],
      ['Real Sociedad','RSO','San Sebastian','Anoeta',39500,'#1d4ed8','#ffffff',1909],
      ['Valencia CF','VAL','Valencia','Mestalla',49430,'#ffffff','#111827',1919],
      ['Getafe CF','GET','Getafe','Coliseum',16500,'#1d4ed8','#ffffff',1983],
      ['RCD Espanyol','ESP','Barcelona','RCDE Stadium',40411,'#1d4ed8','#ffffff',1900],
      ['Deportivo Alaves','ALA','Vitoria-Gasteiz','Mendizorroza',19840,'#1d4ed8','#ffffff',1921],
      ['Girona FC','GIR','Girona','Montilivi',14624,'#dc2626','#ffffff',1930],
      ['Sevilla FC','SEV','Sevilla','Ramon Sanchez Pizjuan',43883,'#ffffff','#dc2626',1890],
      ['Levante UD','LEV','Valencia','Ciutat de Valencia',26354,'#1e3a8a','#b91c1c',1909],
      ['Elche CF','ELC','Elche','Martinez Valero',31388,'#ffffff','#16a34a',1923],
      ['Real Oviedo','OVI','Oviedo','Carlos Tartiere',30500,'#1d4ed8','#ffffff',1926]]],
    ['it-seriea','IT','Serie A',0.93,14,87,76,[
      ['Inter','INT','Milan','San Siro',75923,'#1d4ed8','#111827',1908],
      ['Napoli','NAP','Naples','Diego Armando Maradona',54726,'#38bdf8','#ffffff',1926],
      ['Juventus','JUV','Turin','Allianz Stadium',41507,'#111827','#ffffff',1897],
      ['AC Milan','MIL','Milan','San Siro',75923,'#b91c1c','#111827',1899],
      ['AS Roma','ROM','Rome','Stadio Olimpico',70634,'#7f1d1d','#f59e0b',1927],
      ['Atalanta','ATA','Bergamo','Gewiss Stadium',24950,'#1d4ed8','#111827',1907],
      ['Bologna','BOL','Bologna','Renato Dall’Ara',38279,'#b91c1c','#1e3a8a',1909],
      ['Lazio','LAZ','Rome','Stadio Olimpico',70634,'#38bdf8','#ffffff',1900],
      ['Fiorentina','FIO','Florence','Artemio Franchi',43147,'#7c3aed','#ffffff',1926],
      ['Como 1907','COM','Como','Giuseppe Sinigaglia',13602,'#1d4ed8','#ffffff',1907],
      ['Torino','TOR','Turin','Olimpico Grande Torino',28177,'#7f1d1d','#ffffff',1906],
      ['Udinese','UDI','Udine','Bluenergy Stadium',25132,'#111827','#ffffff',1896],
      ['Genoa','GEN','Genoa','Luigi Ferraris',36599,'#b91c1c','#1e3a8a',1893],
      ['Cagliari','CAG','Cagliari','Unipol Domus',16416,'#b91c1c','#1e3a8a',1920],
      ['Parma','PAR','Parma','Ennio Tardini',22352,'#ffffff','#1d4ed8',1913],
      ['Sassuolo','SAS','Reggio Emilia','Mapei Stadium',21525,'#16a34a','#111827',1920],
      ['Pisa','PIS','Pisa','Arena Garibaldi',12500,'#1d4ed8','#111827',1909],
      ['Cremonese','CRE','Cremona','Giovanni Zini',16003,'#dc2626','#9ca3af',1903],
      ['Lecce','LEC','Lecce','Via del Mare',31533,'#facc15','#b91c1c',1908],
      ['Hellas Verona','VER','Verona','Marcantonio Bentegodi',31113,'#1d4ed8','#facc15',1903]]],
    ['de-bundesliga','DE','Bundesliga',0.94,15,88,76,[
      ['Bayern Munich','BAY','Munich','Allianz Arena',75024,'#dc2626','#ffffff',1900],
      ['Bayer Leverkusen','B04','Leverkusen','BayArena',30210,'#b91c1c','#111827',1904],
      ['Borussia Dortmund','BVB','Dortmund','Signal Iduna Park',81365,'#facc15','#111827',1909],
      ['RB Leipzig','RBL','Leipzig','Red Bull Arena',47069,'#ffffff','#dc2626',2009],
      ['VfB Stuttgart','VFB','Stuttgart','MHPArena',60449,'#ffffff','#dc2626',1893],
      ['Eintracht Frankfurt','SGE','Frankfurt','Deutsche Bank Park',58000,'#111827','#dc2626',1899],
      ['SC Freiburg','SCF','Freiburg','Europa-Park Stadion',34700,'#b91c1c','#ffffff',1904],
      ['VfL Wolfsburg','WOB','Wolfsburg','Volkswagen Arena',30000,'#16a34a','#ffffff',1945],
      ['Borussia Monchengladbach','BMG','Monchengladbach','Borussia-Park',54057,'#ffffff','#16a34a',1900],
      ['1. FSV Mainz 05','M05','Mainz','Mewa Arena',33705,'#dc2626','#ffffff',1905],
      ['Werder Bremen','SVW','Bremen','Weserstadion',42100,'#16a34a','#ffffff',1899],
      ['TSG Hoffenheim','TSG','Sinsheim','PreZero Arena',30150,'#1d4ed8','#ffffff',1899],
      ['FC Augsburg','FCA','Augsburg','WWK Arena',30660,'#b91c1c','#16a34a',1907],
      ['Union Berlin','FCU','Berlin','Stadion An der Alten Forsterei',22012,'#b91c1c','#facc15',1966],
      ['FC St. Pauli','STP','Hamburg','Millerntor',29546,'#7c2d12','#ffffff',1910],
      ['Hamburger SV','HSV','Hamburg','Volksparkstadion',57000,'#1d4ed8','#ffffff',1887],
      ['1. FC Koln','KOE','Cologne','RheinEnergieStadion',50000,'#ffffff','#dc2626',1948],
      ['1. FC Heidenheim','FCH','Heidenheim','Voith-Arena',15000,'#b91c1c','#1d4ed8',1846]]],
    ['fr-ligue1','FR','Ligue 1',0.90,11,87,75,[
      ['Paris Saint-Germain','PSG','Paris','Parc des Princes',47929,'#1e3a8a','#dc2626',1970],
      ['Olympique Marseille','OM','Marseille','Velodrome',67394,'#ffffff','#38bdf8',1899],
      ['AS Monaco','ASM','Monaco','Stade Louis II',18523,'#dc2626','#ffffff',1924],
      ['Lille OSC','LIL','Lille','Pierre-Mauroy',50186,'#b91c1c','#1e3a8a',1944],
      ['Olympique Lyon','OL','Lyon','Groupama Stadium',59186,'#ffffff','#1d4ed8',1950],
      ['OGC Nice','NIC','Nice','Allianz Riviera',35624,'#b91c1c','#111827',1904],
      ['RC Strasbourg','STR','Strasbourg','Stade de la Meinau',26109,'#1d4ed8','#ffffff',1906],
      ['RC Lens','LEN','Lens','Bollaert-Delelis',38223,'#facc15','#dc2626',1906],
      ['Stade Rennais','REN','Rennes','Roazhon Park',29778,'#dc2626','#111827',1901],
      ['Toulouse FC','TOU','Toulouse','Stadium de Toulouse',33150,'#7c3aed','#ffffff',1970],
      ['Stade Brestois','BRE','Brest','Francis-Le Ble',15097,'#dc2626','#ffffff',1950],
      ['FC Nantes','NAN','Nantes','La Beaujoire',35322,'#facc15','#16a34a',1943],
      ['AJ Auxerre','AUX','Auxerre','Abbe-Deschamps',18541,'#ffffff','#1d4ed8',1905],
      ['Angers SCO','ANG','Angers','Raymond Kopa',18752,'#111827','#ffffff',1919],
      ['Le Havre AC','HAC','Le Havre','Stade Oceane',25178,'#38bdf8','#1e3a8a',1872],
      ['FC Metz','MET','Metz','Saint-Symphorien',30200,'#7f1d3a','#ffffff',1932],
      ['Paris FC','PFC','Paris','Jean-Bouin',20000,'#1d4ed8','#ffffff',1969],
      ['FC Lorient','LOR','Lorient','Stade du Moustoir',18110,'#f97316','#111827',1926]]],
    ['nl-eredivisie','NL','Eredivisie',0.86,6,84,73,[
      ['PSV Eindhoven','PSV','Eindhoven','Philips Stadion',35000,'#dc2626','#ffffff',1913],
      ['Ajax','AJA','Amsterdam','Johan Cruyff ArenA',55865,'#dc2626','#ffffff',1900],
      ['Feyenoord','FEY','Rotterdam','De Kuip',47500,'#dc2626','#ffffff',1908],
      ['AZ Alkmaar','AZ','Alkmaar','AFAS Stadion',19478,'#dc2626','#ffffff',1967],
      ['FC Twente','TWE','Enschede','De Grolsch Veste',30205,'#dc2626','#ffffff',1965],
      ['FC Utrecht','UTR','Utrecht','Galgenwaard',23750,'#dc2626','#ffffff',1970],
      ['Go Ahead Eagles','GAE','Deventer','De Adelaarshorst',10000,'#b91c1c','#facc15',1902],
      ['FC Groningen','GRO','Groningen','Euroborg',22550,'#16a34a','#ffffff',1971],
      ['sc Heerenveen','HEE','Heerenveen','Abe Lenstra',27224,'#1d4ed8','#ffffff',1920],
      ['Sparta Rotterdam','SPA','Rotterdam','Het Kasteel',11000,'#dc2626','#ffffff',1888],
      ['NEC Nijmegen','NEC','Nijmegen','Goffertstadion',12500,'#dc2626','#16a34a',1900],
      ['Fortuna Sittard','FOR','Sittard','Fortuna Sittard Stadion',12500,'#facc15','#16a34a',1968],
      ['PEC Zwolle','PEC','Zwolle','MAC3PARK',14000,'#1d4ed8','#ffffff',1910],
      ['Heracles Almelo','HER','Almelo','Asito Stadion',12500,'#111827','#ffffff',1903],
      ['NAC Breda','NAC','Breda','Rat Verlegh',19000,'#facc15','#111827',1912],
      ['Excelsior','EXC','Rotterdam','Woudestein',4400,'#dc2626','#111827',1902],
      ['FC Volendam','VOL','Volendam','Kras Stadion',6700,'#f97316','#111827',1977],
      ['Telstar','TEL','Velsen','711 Stadion',5262,'#ffffff','#1d4ed8',1963]]],
    ['pt-primeira','PT','Primeira Liga',0.86,5.5,84,72,[
      ['Sporting CP','SCP','Lisbon','Jose Alvalade',50095,'#16a34a','#ffffff',1906],
      ['SL Benfica','SLB','Lisbon','Estadio da Luz',64642,'#dc2626','#ffffff',1904],
      ['FC Porto','FCP','Porto','Dragao',50033,'#1d4ed8','#ffffff',1893],
      ['SC Braga','BRA','Braga','Municipal de Braga',30286,'#b91c1c','#ffffff',1921],
      ['Vitoria Guimaraes','VSC','Guimaraes','D. Afonso Henriques',30029,'#ffffff','#111827',1922],
      ['CD Santa Clara','SCL','Ponta Delgada','Sao Miguel',12500,'#dc2626','#ffffff',1927],
      ['FC Famalicao','FAM','Vila Nova de Famalicao','Municipal 22 de Junho',5307,'#1d4ed8','#ffffff',1931],
      ['Estoril Praia','EST','Estoril','Antonio Coimbra da Mota',8000,'#facc15','#1d4ed8',1939],
      ['Casa Pia AC','CAS','Lisbon','Pina Manique',2574,'#111827','#ffffff',1920],
      ['Moreirense FC','MOR','Moreira de Conegos','Comendador Joaquim',6150,'#16a34a','#ffffff',1938],
      ['Rio Ave FC','RIO','Vila do Conde','Arcos',12000,'#16a34a','#ffffff',1939],
      ['Gil Vicente FC','GIL','Barcelos','Cidade de Barcelos',12046,'#b91c1c','#1d4ed8',1924],
      ['FC Arouca','ARO','Arouca','Municipal de Arouca',5600,'#facc15','#1d4ed8',1951],
      ['CD Nacional','NAC','Funchal','Madeira Stadium',5200,'#111827','#ffffff',1910],
      ['Estrela Amadora','EAM','Amadora','Jose Gomes',9288,'#dc2626','#ffffff',1932],
      ['AVS Futebol SAD','AVS','Vila das Aves','Clube Desportivo das Aves',8560,'#dc2626','#ffffff',2023],
      ['FC Alverca','ALV','Alverca','Complexo Desportivo',7200,'#b91c1c','#1d4ed8',1939],
      ['CD Tondela','TON','Tondela','Joao Cardoso',7500,'#facc15','#16a34a',1933]]],
    ['be-proleague','BE','Belgian Pro League',0.85,5,83,72,[
      ['Club Brugge','CLU','Bruges','Jan Breydel',29062,'#1d4ed8','#111827',1891],
      ['Union Saint-Gilloise','USG','Brussels','Joseph Marien',9400,'#facc15','#1d4ed8',1897],
      ['KRC Genk','GNK','Genk','Cegeka Arena',23843,'#1d4ed8','#ffffff',1988],
      ['RSC Anderlecht','AND','Brussels','Lotto Park',21500,'#7c3aed','#ffffff',1908],
      ['Royal Antwerp','ANT','Antwerp','Bosuilstadion',16500,'#dc2626','#ffffff',1880],
      ['KAA Gent','GNT','Ghent','Planet Group Arena',20000,'#1d4ed8','#ffffff',1864],
      ['Standard Liege','STA','Liege','Maurice Dufrasne',27670,'#dc2626','#ffffff',1898],
      ['Sporting Charleroi','CHA','Charleroi','Stade du Pays',14826,'#111827','#ffffff',1904],
      ['KV Mechelen','MEC','Mechelen','AFAS Stadion',16700,'#facc15','#dc2626',1904],
      ['KVC Westerlo','WES','Westerlo','Het Kuipje',8500,'#facc15','#1d4ed8',1933],
      ['OH Leuven','OHL','Leuven','Den Dreef',10020,'#ffffff','#1d4ed8',2002],
      ['Cercle Brugge','CER','Bruges','Jan Breydel',29062,'#16a34a','#111827',1899],
      ['Sint-Truidense VV','STV','Sint-Truiden','Stayen',14600,'#facc15','#1d4ed8',1924],
      ['RAAL La Louviere','RAA','La Louviere','Stade du Tivoli',13500,'#16a34a','#ffffff',1913],
      ['SV Zulte Waregem','ZWA','Waregem','Elindus Arena',12500,'#dc2626','#16a34a',2001],
      ['FCV Dender','DEN','Denderleeuw','Van Roystadion',6500,'#1d4ed8','#111827',1935]]]
  ];

  var COUNTRY_NAMES = { ID:'Indonesia', MY:'Malaysia', TH:'Thailand', VN:'Vietnam', SG:'Singapura', PH:'Filipina',
    JP:'Jepang', KR:'Korea Selatan', SA:'Arab Saudi', AU:'Australia', EN:'Inggris', ES:'Spanyol', IT:'Italia',
    DE:'Jerman', FR:'Prancis', NL:'Belanda', PT:'Portugal', BE:'Belgia',
    BR:'Brasil', AR:'Argentina', UY:'Uruguay', CL:'Chile', CO:'Kolombia', US:'Amerika Serikat' };
  var REGIONS = { ID:'ASEAN', MY:'ASEAN', TH:'ASEAN', VN:'ASEAN', SG:'ASEAN', PH:'ASEAN',
    JP:'Asia', KR:'Asia', SA:'Asia', AU:'Asia', EN:'Eropa', ES:'Eropa', IT:'Eropa', DE:'Eropa',
    FR:'Eropa', NL:'Eropa', PT:'Eropa', BE:'Eropa',
    BR:'Amerika Selatan', AR:'Amerika Selatan', UY:'Amerika Selatan', CL:'Amerika Selatan', CO:'Amerika Selatan',
    US:'Amerika Utara' };

  function slug(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  MG.COUNTRIES = Object.keys(COUNTRY_NAMES).map(function (id) {
    return { id: id, name: COUNTRY_NAMES[id], region: REGIONS[id],
      flag: 'assets/flags/' + id.toLowerCase() + '.png' };
  });
  MG.flagImg = function (countryId, size) {
    var c = MG.countryById ? MG.countryById(countryId) : null;
    var w = size || 40;
    return '<img class="flag-img" src="assets/flags/' + String(countryId || '').toLowerCase() +
      '.png" alt="Bendera ' + (c ? c.name : countryId) + '" width="' + w + '" height="' +
      Math.round(w * 0.67) + '" loading="lazy">';
  };
  MG.LEAGUES = [
    { id:'id-super', country:'ID', name:'Super League', tier:1, coef:0.68, financeScale:1, pyramid:true, dataStatus:'real' },
    { id:'id-championship', country:'ID', name:'Championship', tier:2, coef:0.60, financeScale:0.48, pyramid:true, dataStatus:'real' },
    { id:'id-nusantara', country:'ID', name:'Liga Nusantara', tier:3, coef:0.50, financeScale:0.22, pyramid:true, dataStatus:'semi-real' }
  ];
  MG.WORLD_CLUBS = [];
  RAW.forEach(function (L) {
    var league = { id:L[0], country:L[1], name:L[2], tier:1, coef:L[3], financeScale:L[4], pyramid:false, dataStatus:'semi-real', season:'2025-26' };
    MG.LEAGUES.push(league);
    L[7].forEach(function (c, i) {
      var t = L[7].length > 1 ? i / (L[7].length - 1) : 0;
      MG.WORLD_CLUBS.push({
        id: c[8] || (L[1].toLowerCase() + '-' + slug(c[0])), name: c[0], short: c[1], city: c[2],
        stadium: c[3], cap: c[4], color: c[5], color2: c[6], founded: c[7],
        country: L[1], leagueId: L[0], tier: 1, island: REGIONS[L[1]],
        strength: Math.round(L[5] + (L[6] - L[5]) * t),
        fan: Math.max(2, Math.min(10, Math.round(c[4] / 9000) + (i < 3 ? 2 : 0))),
        ticket: Math.round(40000 * L[4]), rival: '', coef: L[3], financeScale: L[4],
        dataStatus: 'semi-real', logoType: 'wikipedia-nonfree',
        playerData: 'real-squad'
      });
    });
  });

  // V2.9.3: MLS — logo asli belum tersedia (badge prosedural berlabel),
  // skuad sebagian asli (bintang) + generated. Bendera AS asli di
  // assets/flags/us.png (v293-assets.zip).
  MG.WORLD_CLUBS.forEach(function (c) {
    if (c.country === 'US') {
      c.logoFile = false; c.logoType = 'procedural';
      c.playerData = 'semi-real'; c.dataStatus = 'semi-real';
    }
  });

  // Meta untuk klub Indonesia existing + badge warna Liga Nusantara/Liga 4.
  var PALETTE = ['#b91c1c','#1d4ed8','#16a34a','#f97316','#7c3aed','#0e7490','#ca8a04','#be185d','#166534','#1e3a8a','#9a3412','#065f46'];
  var L3_CITY = { 'Batavia FC':'Jakarta','Donggala United FC':'Donggala','Gresik United':'Gresik','Persikotas Nusantara':'Tasikmalaya',
    'Pasuruan United':'Pasuruan','Pekanbaru FC':'Pekanbaru','Perseden Denpasar':'Denpasar','Persekabpas':'Pasuruan',
    'Persekat':'Tegal','Persiba Bantul':'Bantul','Persibangga Purbalingga':'Purbalingga','Persibo Bojonegoro':'Bojonegoro',
    'Persika Karanganyar':'Karanganyar','Persikota Kota Tangerang':'Tangerang','Persikutim Patriot United':'Kutai Timur',
    'Persinab FC':'Nabire','Persinga Ngawi':'Ngawi','Persipa':'Pati','Persipani Paniai':'Paniai',
    'Persitara Jakarta Utara':'Jakarta Utara','Pesik Kuningan':'Kuningan','PS Ngada':'Ngada',
    'Putra Sang Fajar FC':'Blitar','Sriwijaya FC':'Palembang' };
  function tagIndonesia(list, leagueId, tier, status, logoType) {
    (list || []).forEach(function (c, i) {
      c.country = 'ID'; c.leagueId = leagueId; c.tier = tier;
      c.dataStatus = c.dataStatus || status; c.logoType = c.logoType || logoType;
      c.playerData = c.playerData || (tier <= 2 ? 'real-snapshot' : 'generated');
      if (tier >= 3) {
        c.color = PALETTE[i % PALETTE.length];
        c.color2 = i % 3 === 0 ? '#facc15' : '#ffffff';
        if (L3_CITY[c.name]) c.city = L3_CITY[c.name];
        if (!c.stadium || c.stadium === 'Belum diverifikasi') c.stadium = 'Stadion ' + (c.city || 'Indonesia');
        c.dataStatus = 'semi-real';
        // V3.10: Liga Nusantara mayoritas punya logo Wikipedia asli;
        // pengecualian tanpa file ditandai eksplisit di bawah. Liga 4
        // mempertahankan status per klub (prosedural tidak boleh
        // ditimpa menjadi klaim logo Wikipedia, mis. Tri Brata).
        if (tier === 3) {
          c.logoType = 'wikipedia-nonfree';
          c.playerData = 'real-squad';
        } else if (c.logoType === 'procedural') {
          c.logoFile = false;
        }
      }
      if (!c.color2) c.color2 = '#ffffff';
    });
  }
  tagIndonesia(MG.CLUBS_L1, 'id-super', 1, 'real', 'wikipedia-nonfree');
  tagIndonesia(MG.CLUBS_L2, 'id-championship', 2, 'real', 'wikipedia-nonfree');
  tagIndonesia(MG.CLUBS_L3, 'id-nusantara', 3, 'semi-real', 'procedural');
  tagIndonesia(MG.CLUBS_L4, 'id-liga4', 4, 'semi-real', 'procedural');
  // V3.10: klub tanpa file logo asli (termasuk Pasuruan United &
  // Tri Brata Rafflesia laporan user) memakai badge prosedural
  // berlabel langsung, tanpa request PNG yang 404.
  var NO_LOGO_FILE = {
    'idn-l3-pasuruan-united': 1,
    'idn-l3-persikutim-patriot-united': 1,
    'idn-l3-putra-sang-fajar-fc': 1
  };
  (MG.CLUBS_L3 || []).concat(MG.CLUBS_L4 || []).forEach(function (c) {
    if (NO_LOGO_FILE[c.id] || c.logoType === 'procedural') {
      c.logoFile = false; c.logoType = 'procedural';
    }
  });
  (MG.CLUBS_ASEAN || []).forEach(function (c) {
    var w = MG.WORLD_CLUBS.find(function (x) { return x.id === c.id; });
    if (w) { c.country = w.country; c.leagueId = w.leagueId; c.color2 = w.color2; c.founded = w.founded; }
    c.dataStatus = 'real'; c.logoType = 'wikipedia-nonfree'; c.playerData = 'real-snapshot';
    if (!c.color2) c.color2 = '#ffffff';
  });

  MG.leagueById = function (id) { return MG.LEAGUES.find(function (l) { return l.id === id; }) || null; };
  MG.countryById = function (id) { return MG.COUNTRIES.find(function (c) { return c.id === id; }) || null; };
  MG.leaguesInCountry = function (countryId) { return MG.LEAGUES.filter(function (l) { return l.country === countryId; }); };
  MG.catalogClubs = function () {
    var seen = {}, out = [];
    (MG.CLUBS_L1 || []).concat(MG.CLUBS_L2 || [], MG.CLUBS_L3 || [], MG.WORLD_CLUBS)
      .forEach(function (c) { if (!seen[c.id]) { seen[c.id] = 1; out.push(c); } });
    return out;
  };
  MG.clubsInLeague = function (leagueId) {
    return MG.catalogClubs().filter(function (c) { return c.leagueId === leagueId; });
  };
  MG.leagueOfClub = function (club) { return club ? MG.leagueById(club.leagueId) : null; };

  // Badge SVG prosedural: perisai, pola garis/diagonal deterministik dari id,
  // warna klub, inisial, tahun berdiri. Bukan logo asli dan tidak diklaim begitu.
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) >>> 0; return h; }
  function escXml(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]; }); }
  MG.badgeSVG = function (club, size) {
    var s = size || 44, h = hash(club.id || club.name || 'mg');
    var c1 = club.color || '#14532d', c2 = club.color2 || '#ffffff';
    var pattern = h % 3, uid = 'b' + h.toString(36);
    var inner = pattern === 0
      ? '<rect x="14" y="4" width="7" height="42" fill="' + c2 + '" opacity="0.85"/><rect x="27" y="4" width="7" height="42" fill="' + c2 + '" opacity="0.85"/>'
      : pattern === 1
        ? '<polygon points="4,34 44,10 44,22 4,46" fill="' + c2 + '" opacity="0.85"/>'
        : '<rect x="4" y="24" width="40" height="9" fill="' + c2 + '" opacity="0.85"/>';
    var dark = ['#ffffff','#facc15','#f59e0b','#38bdf8'].indexOf(c1) >= 0;
    var textFill = dark ? '#111827' : '#ffffff';
    // V2.4.2: inisial badge harus terbaca >=16px saat dirender pada
    // ukuran tampil s; font viewBox diskalakan dan jumlah huruf dibatasi
    // agar tetap muat di perisai. Tahun berdiri tidak lagi ditulis di
    // badge (terlalu kecil untuk terbaca) — info klub ada di kartu klub.
    var badgeFont = Math.ceil(16 * 48 / Math.max(20, s - 2)); // -2: border badge
    var maxChars = Math.max(2, Math.min(4, Math.floor(34 / (0.62 * badgeFont))));
    var initials = escXml((club.short || club.name || 'MG').replace(/[^A-Za-z0-9]/g, '').slice(0, maxChars) || 'MG');
    return '<svg class="badge-svg" width="' + s + '" height="' + s + '" viewBox="0 0 48 48" role="img" aria-label="Badge prosedural ' + escXml(club.name) + '">' +
      '<defs><clipPath id="' + uid + '"><path d="M24 3 L42 8 V24 C42 35 34 42 24 45 C14 42 6 35 6 24 V8 Z"/></clipPath></defs>' +
      '<path d="M24 3 L42 8 V24 C42 35 34 42 24 45 C14 42 6 35 6 24 V8 Z" fill="' + c1 + '" stroke="rgba(0,0,0,.45)" stroke-width="1.6"/>' +
      '<g clip-path="url(#' + uid + ')">' + inner + '<rect x="4" y="30" width="40" height="16" fill="rgba(0,0,0,.28)"/></g>' +
      '<text x="24" y="30" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="' + badgeFont + '" fill="' + textFill + '" stroke="rgba(0,0,0,.35)" stroke-width="0.4">' + initials + '</text>' +
      '</svg>';
  };
  // V2.3: logo asli Wikipedia untuk semua klub katalog (assets/logos/<id>.png);
  // badge prosedural hanya fallback onerror bila file tidak ada/gagal dimuat.
  // V2.5.2: klub tanpa logo asli ditandai logoFile:false -> badge prosedural
  // langsung, tidak berpura-pura punya logo asli.
  MG.hasRealLogo = function (club) {
    return !!club && club.logoFile !== false && club.logoType !== 'procedural';
  };
  MG.dataStatusLabel = function (club) {
    if (!club) return '';
    if (club.reserve) return 'Tim B/reserve • tidak bisa promosi • logo asli Wikipedia';
    if (club.playerData === 'semi-real')
      return 'Klub asli • sebagian pemain asli (bintang) + generated' +
        (club.logoFile === false ? ' • badge prosedural (logo asli belum tersedia)' : ' • logo asli Wikipedia');
    if (club.playerData === 'generated')
      return 'Klub asli • pemain generated (data asli belum tersedia)' +
        (club.logoFile === false ? ' • badge prosedural (logo asli belum tersedia)' : ' • logo asli Wikipedia');
    if (club.logoFile === false)
      return 'Klub & pemain asli Wikipedia • badge prosedural (logo asli belum tersedia)';
    if (club.dataStatus === 'real') return 'Klub, logo & pemain asli (Wikipedia)';
    if (club.dataStatus === 'semi-real') return 'Klub & logo asli Wikipedia • pemain asli bila tersedia';
    return 'Data generated';
  };

  // Generator nama per negara (pemain generated, bukan nama pemain asli).
  MG.NAME_POOLS = {
    MY:[['Ahmad','Muhammad','Faiz','Arif','Syafiq','Haziq','Danial','Irfan','Aiman','Faris','Azam','Khairul','Safawi','Akhyar','Dominic','La’Vere','Endrick','Paulo','Romel','Fergus'],['Fikri','Aiman','Hakimi','Azmi','Rashid','Nasir','Halim','Roslan','Ibrahim','Salleh','Tan','Lim','Wong','Kumar','Singh','Corbin','Josue','Morales','Tierney','Davies']],
    TH:[['Chanathip','Supachai','Teerasil','Sarach','Thitiphan','Ekanit','Suphanat','Kritsada','Narubadin','Theerathon','Chalermsak','Peeradon','Worachit','Anon','Sasalak','Jakkapan','Channarong','Sivakorn','Pathompol','Bordin'],['Songkrasin','Jaided','Dangda','Yooyen','Puanged','Panya','Mueanta','Kaman','Weidersjoe','Bunmathan','Haiprakhon','Chamrasamee','Charoenrat','Amatkitsakul','Haiprakhon','Kraisorn','Promsrikaew','Tiatrakul','Charoenrattanapirom','Phala']],
    VN:[['Nguyen','Tran','Le','Pham','Hoang','Vu','Dang','Bui','Do','Ho','Ngo','Duong','Ly','Trinh','Dinh','Mai','Luong','Chu','Ta','Phan'],['Quang Hai','Van Toan','Tien Linh','Hoang Duc','Tuan Anh','Van Thanh','Duy Manh','Ngoc Hai','Van Hau','Cong Phuong','Van Duc','Thanh Chung','Tan Tai','Van Quyet','Duc Chinh','Van Lam','Ngoc Quang','Van Khang','Hai Long','Minh Vuong']],
    SG:[['Irfan','Ikhsan','Safuwan','Hariss','Shakir','Adam','Anumanthan','Hafiz','Gabriel','Shahdan','Ryhan','Glenn','Ilhan','Hami','Zulqarnaen','Naqiuddin','Amirul','Hairul','Faris','Zikos'],['Fandi','Baharudin','Harun','Hamzah','Swandi','Kumar','Nor','Quak','Sulaiman','Stewart','Fandi','Syahin','Suzliman','Chua','Adli','Eswan','Ramli','Chionh','Tan','Lim']],
    PH:[['Neil','Patrick','Jarvey','Stephan','Amani','Justin','Kenshiro','Mark','Javier','Kevin','OJ','Sandor','Simone','Christian','Michael','Andres','Sandro','Gayoso','Pocholo','Quincy'],['Etheridge','Reichelt','Gayoso','Schrock','Aguinaldo','Baas','Daniels','Hartmann','Maranon','Ingreso','Porteria','Rota','Rota','Rontini','Kempter','Aldeguer','Reyes','Maranon','Bugas','Kamerad']],
    JP:[['Takefusa','Kaoru','Wataru','Daichi','Ritsu','Takehiro','Hiroki','Ko','Ao','Junya','Daizen','Ayase','Koki','Yuki','Shogo','Maya','Hidemasa','Keito','Zion','Kosei'],['Kubo','Mitoma','Endo','Kamada','Doan','Tomiyasu','Ito','Itakura','Tanaka','Ito','Maeda','Ueda','Ogawa','Soma','Taniguchi','Yoshida','Morita','Nakamura','Suzuki','Tani']],
    KR:[['Son','Kim','Lee','Hwang','Cho','Kang','Jeong','Seol','Park','Baek','Oh','Yang','Hong','Kwon','Jung','Yoon','Lim','Han','Shin','Moon'],['Heung-min','Min-jae','Kang-in','Hee-chan','Gue-sung','In-beom','Woo-yeong','Young-woo','Yong-woo','Seung-ho','Hyeon-gyu','Min-hyeok','Hyun-seok','Chang-hoon','Seung-gyu','Jae-sung','Dong-gyeong','Hyeon-seok','Jin-su','Seon-min']],
    SA:[['Salem','Firas','Saleh','Mohamed','Abdullah','Hassan','Ali','Fahad','Sultan','Abdulelah','Ali','Saud','Nawaf','Hattan','Ayman','Faisal','Turki','Mukhtar','Abdulrahman','Ziyad'],['Al-Dawsari','Al-Brikan','Al-Shehri','Kanno','Al-Hamdan','Al-Tambakti','Al-Bulayhi','Al-Muwallad','Al-Ghannam','Al-Amri','Lajami','Abdulhamid','Al-Aqidi','Bahebri','Yahya','Al-Ghamdi','Al-Ammar','Ali','Ghrib','Al-Sahafi']],
    AU:[['Mathew','Jackson','Mitchell','Harry','Craig','Ajdin','Kye','Cameron','Riley','Keanu','Aiden','Connor','Nishan','Samuel','Patrick','Jordan','Daniel','Massimo','Mohamed','Thomas'],['Ryan','Irvine','Duke','Souttar','Goodwin','Hrustic','Rowles','Burgess','McGree','Baccus','O’Neill','Metcalfe','Velupillay','Silvera','Yazbek','Bos','Arzani','Luongo','Toure','Deng']],
    EN:[['Harry','Bukayo','Phil','Declan','John','Trent','Kyle','Luke','Jordan','Jack','Marcus','Ollie','Cole','Anthony','Eberechi','Morgan','Levi','Marc','Tino','Adam'],['Kane','Saka','Foden','Rice','Stones','Alexander-Arnold','Walker','Shaw','Pickford','Grealish','Rashford','Watkins','Palmer','Gordon','Eze','Gibbs-White','Colwill','Guehi','Livramento','Wharton']],
    ES:[['Lamine','Nico','Rodri','Pedri','Alvaro','Dani','Aymeric','Marc','Unai','Ferran','Mikel','Fabian','Martin','Pau','Alejandro','Fermin','Samu','Yeremy','Alex','Robin'],['Yamal','Williams','Hernandez','Gonzalez','Morata','Olmo','Laporte','Cucurella','Simon','Torres','Merino','Ruiz','Zubimendi','Cubarsi','Grimaldo','Lopez','Aghehowa','Pino','Baena','Le Normand']],
    IT:[['Gianluigi','Alessandro','Nicolo','Federico','Lorenzo','Sandro','Giovanni','Matteo','Davide','Giacomo','Moise','Andrea','Riccardo','Alessandro','Manuel','Destiny','Raoul','Samuele','Guglielmo','Federico'],['Donnarumma','Bastoni','Barella','Chiesa','Pellegrini','Tonali','Di Lorenzo','Retegui','Frattesi','Raspadori','Kean','Cambiaso','Calafiori','Buongiorno','Locatelli','Udogie','Bellanova','Ricci','Vicario','Gatti']],
    DE:[['Jamal','Florian','Kai','Joshua','Antonio','Ilkay','Leroy','Serge','Timo','Niclas','David','Jonathan','Robert','Pascal','Maximilian','Angelo','Aleksandar','Robin','Oliver','Marc-Andre'],['Musiala','Wirtz','Havertz','Kimmich','Rudiger','Gundogan','Sane','Gnabry','Werner','Fullkrug','Raum','Tah','Andrich','Gross','Mittelstadt','Stiller','Pavlovic','Koch','Baumann','ter Stegen']],
    FR:[['Kylian','Ousmane','Antoine','Aurelien','William','Dayot','Theo','Mike','Marcus','Kingsley','Adrien','Eduardo','Ibrahima','Jules','Warren','Bradley','Michael','Manu','Rayan','Desire'],['Mbappe','Dembele','Griezmann','Tchouameni','Saliba','Upamecano','Hernandez','Maignan','Thuram','Coman','Rabiot','Camavinga','Konate','Kounde','Zaire-Emery','Barcola','Olise','Kone','Cherki','Doue']],
    NL:[['Virgil','Cody','Frenkie','Xavi','Memphis','Denzel','Nathan','Matthijs','Tijjani','Jeremie','Brian','Justin','Ryan','Micky','Quinten','Ian','Bart','Jorrel','Noa','Wout'],['van Dijk','Gakpo','de Jong','Simons','Depay','Dumfries','Ake','de Ligt','Reijnders','Frimpong','Brobbey','Kluivert','Gravenberch','van de Ven','Timber','Maatsen','Verbruggen','Hato','Lang','Weghorst']],
    PT:[['Cristiano','Bruno','Bernardo','Rafael','Ruben','Joao','Vitinha','Diogo','Nuno','Pedro','Francisco','Goncalo','Antonio','Joao','Rui','Nelson','Matheus','Otavio','Diogo','Jose'],['Ronaldo','Fernandes','Silva','Leao','Dias','Felix','Ferreira','Jota','Mendes','Neto','Conceicao','Ramos','Silva','Neves','Patricio','Semedo','Nunes','Monteiro','Dalot','Sa']],
    BE:[['Kevin','Romelu','Jeremy','Youri','Leandro','Amadou','Timothy','Axel','Koen','Charles','Lois','Johan','Arthur','Maxim','Dodi','Hans','Thomas','Zeno','Matz','Jeremy'],['De Bruyne','Lukaku','Doku','Tielemans','Trossard','Onana','Castagne','Witsel','Casteels','De Ketelaere','Openda','Bakayoko','Theate','De Cuyper','Lukebakio','Vanaken','Meunier','Debast','Sels','Ngoy']],
    // Amerika Selatan V2.5.2: pool nama lokal untuk pemain generated/intake.
    BR:[['Gabriel','Lucas','Matheus','Pedro','Rafael','Thiago','Vinicius','Rodrigo','Felipe','Bruno','Caio','Gustavo','Leonardo','Murilo','Kaio','Endrick','Estêvão','Rayan','Lorran','Vitor'],['Silva','Santos','Oliveira','Souza','Costa','Pereira','Almeida','Ferreira','Rodrigues','Gomes','Martins','Araújo','Ribeiro','Carvalho','Barbosa','Rocha','Dias','Nascimento','Moreira','Teixeira']],
    AR:[['Santiago','Mateo','Thiago','Benjamín','Lautaro','Joaquín','Valentino','Franco','Enzo','Julián','Alexis','Rodrigo','Leandro','Emiliano','Nahuel','Facundo','Gonzalo','Tomás','Ignacio','Bruno'],['González','Rodríguez','Gómez','Fernández','López','Martínez','Pérez','García','Sánchez','Romero','Sosa','Torres','Álvarez','Ruiz','Ramírez','Flores','Acosta','Benítez','Medina','Herrera']],
    UY:[['Facundo','Rodrigo','Federico','Mathías','Darwin','Giorgian','Manuel','Nicolás','Brian','Maximiliano','Joaquín','Emiliano','Sebastián','Diego','Lucas','Agustín','Franco','Santiago','Gonzalo','Matías'],['Pereira','Rodríguez','González','Fernández','López','Martínez','García','Pérez','Silva','Sosa','Olivera','Techera','Castro','Rossi','Méndez','Suárez','Varela','Cabrera','Moreira','Pintos']],
    CL:[['Benjamín','Vicente','Matías','Agustín','Joaquín','Cristóbal','Maximiliano','Lucas','Diego','Felipe','Gabriel','Tomás','Ignacio','Rodrigo','Sebastián','Francisco','Álvaro','Bastián','César','Marcelo'],['González','Muñoz','Rojas','Díaz','Pérez','Soto','Contreras','Silva','Martínez','Sepúlveda','Morales','Rodríguez','López','Fuentes','Valenzuela','Araya','Pizarro','Tapia','Reyes','Gutiérrez']],
    US:[['James','Liam','Noah','Oliver','Elijah','Lucas','Mason','Logan','Ethan','Alexander','Henry','Jack','Owen','Daniel','Caleb','Luke','Ryan','Nathan','Adam','Christian'],['Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Rodriguez','Martinez','Hernandez','Lopez','Gonzalez','Wilson','Anderson','Taylor','Moore','Jackson','Lee','Perez']],
    CO:[['Santiago','Juan','Daniel','Kevin','Jhon','Luis','Carlos','Andrés','Cristian','Yeison','Duván','Rafael','Miguel','Óscar','Johan','Sebastián','Mateo','Samuel','Alejandro','Emerson'],['Rodríguez','Martínez','García','López','González','Hernández','Pérez','Sánchez','Ramírez','Torres','Flórez','Vargas','Castillo','Moreno','Jiménez','Rojas','Díaz','Ortiz','Gutiérrez','Chávez']]
  };
  MG.namePoolFor = function (countryId) { return MG.NAME_POOLS[countryId] || null; };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
