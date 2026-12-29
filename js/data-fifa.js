// Data ranking FIFA pria resmi edisi 25 November 2026 (211 tim,
// poin dibulatkan dari tabel resmi; Spanyol 2004,48 di puncak).
// Sumber: tabel ranking FIFA 25/11/2026. Format tiap baris:
// KODE|Nama|Poin|Konfederasi|ISO2 bendera
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  MG.FIFA_RANKING_DATE = '25 November 2026';
  MG.FIFA_TEAMS_RAW = [
'ESP|Spanyol|2004|UEFA|ES','ARG|Argentina|1966|CONMEBOL|AR','FRA|Prancis|1951|UEFA|FR','ENG|Inggris|1939|UEFA|GB-ENG','POR|Portugal|1801|UEFA|PT','BRA|Brasil|1801|CONMEBOL|BR','MAR|Maroko|1791|CAF|MA','BEL|Belgia|1790|UEFA|BE','NED|Belanda|1774|UEFA|NL','COL|Kolombia|1736|CONMEBOL|CO',
'GER|Jerman|1730|UEFA|DE','SUI|Swiss|1726|UEFA|CH','MEX|Meksiko|1724|CONCACAF|MX','ITA|Italia|1717|UEFA|IT','USA|Amerika Serikat|1715|CONCACAF|US','CRO|Kroasia|1714|UEFA|HR','JPN|Jepang|1685|AFC|JP','SEN|Senegal|1680|CAF|SN','NOR|Norwegia|1651|UEFA|NO','URU|Uruguay|1644|CONMEBOL|UY',
'DEN|Denmark|1622|UEFA|DK','AUT|Austria|1602|UEFA|AT','IRN|Iran|1598|AFC|IR','ECU|Ekuador|1593|CONMEBOL|EC','CAN|Kanada|1586|CONCACAF|CA','EGY|Mesir|1580|CAF|EG','AUS|Australia|1577|AFC|AU','CIV|Pantai Gading|1566|CAF|CI','NGA|Nigeria|1564|CAF|NG','KOR|Korea Selatan|1560|AFC|KR',
'PAR|Paraguay|1560|CONMEBOL|PY','ALG|Aljazair|1558|CAF|DZ','TUR|Turki|1556|UEFA|TR','SWE|Swedia|1549|UEFA|SE','RUS|Rusia|1546|UEFA|RU','UKR|Ukraina|1531|UEFA|UA','HUN|Hungaria|1515|UEFA|HU','POL|Polandia|1506|UEFA|PL','COD|RD Kongo|1503|CAF|CD','GRE|Yunani|1502|UEFA|GR',
'WAL|Wales|1501|UEFA|GB-WLS','CMR|Kamerun|1496|CAF|CM','MLI|Mali|1485|CAF|ML','SCO|Skotlandia|1485|UEFA|GB-SCT','PAN|Panama|1482|CONCACAF|PA','SRB|Serbia|1471|UEFA|RS','SVK|Slowakia|1469|UEFA|SK','RSA|Afrika Selatan|1469|CAF|ZA','SVN|Slovenia|1462|UEFA|SI','VEN|Venezuela|1462|CONMEBOL|VE',
'CHI|Chile|1459|CONMEBOL|CL','PER|Peru|1455|CONMEBOL|PE','CZE|Ceko|1451|UEFA|CZ','KSA|Arab Saudi|1444|AFC|SA','CRC|Kosta Rika|1440|CONCACAF|CR','IRL|Irlandia|1439|UEFA|IE','BIH|Bosnia-Herzegovina|1431|UEFA|BA','ROU|Rumania|1430|UEFA|RO','BFA|Burkina Faso|1422|CAF|BF','UZB|Uzbekistan|1418|AFC|UZ',
'QAT|Qatar|1409|AFC|QA','IRQ|Irak|1401|AFC|IQ','NIR|Irlandia Utara|1395|UEFA|GB-NIR','TUN|Tunisia|1393|CAF|TN','ALB|Albania|1388|UEFA|AL','UAE|Uni Emirat Arab|1386|AFC|AE','JAM|Jamaika|1376|CONCACAF|JM','HON|Honduras|1373|CONCACAF|HN','GHA|Ghana|1367|CAF|GH','ISL|Islandia|1361|UEFA|IS',
'CPV|Tanjung Verde|1360|CAF|CV','JOR|Yordania|1358|AFC|JO','MKD|Makedonia Utara|1339|UEFA|MK','GEO|Georgia|1336|UEFA|GE','FIN|Finlandia|1335|UEFA|FI','ISR|Israel|1329|UEFA|IL','MNE|Montenegro|1325|UEFA|ME','KVX|Kosovo|1322|UEFA|XK','BOL|Bolivia|1316|CONMEBOL|BO','GUI|Guinea|1305|CAF|GN',
'CUW|Curacao|1300|CONCACAF|CW','OMA|Oman|1298|AFC|OM','ANG|Angola|1293|CAF|AO','NZL|Selandia Baru|1283|OFC|NZ','BEN|Benin|1282|CAF|BJ','HAI|Haiti|1273|CONCACAF|HT','GAB|Gabon|1270|CAF|GA','SYR|Suriah|1269|AFC|SY','UGA|Uganda|1269|CAF|UG','THA|Thailand|1258|AFC|TH',
'ZAM|Zambia|1252|CAF|ZM','PLE|Palestina|1251|AFC|PS','BUL|Bulgaria|1247|UEFA|BG','BLR|Belarus|1246|UEFA|BY','CHN|Tiongkok|1246|AFC|CN','BHR|Bahrain|1244|AFC|BH','GUA|Guatemala|1234|CONCACAF|GT','MOZ|Mozambik|1231|CAF|MZ','VIE|Vietnam|1228|AFC|VN','TJK|Tajikistan|1220|AFC|TJ',
'SLV|El Salvador|1212|CONCACAF|SV','KGZ|Kirgizstan|1208|AFC|KG','LUX|Luksemburg|1205|UEFA|LU','TRI|Trinidad dan Tobago|1202|CONCACAF|TT','COM|Komoro|1201|CAF|KM','LBY|Libia|1192|CAF|LY','GAM|Gambia|1186|CAF|GM','EQG|Guinea Ekuatorial|1185|CAF|GQ','MAD|Madagaskar|1182|CAF|MG','ARM|Armenia|1181|UEFA|AM',
'LBN|Lebanon|1173|AFC|LB','TAN|Tanzania|1171|CAF|TZ','TOG|Togo|1170|CAF|TG','NIG|Niger|1169|CAF|NE','KEN|Kenya|1169|CAF|KE','IDN|Indonesia|1167|AFC|ID','EST|Estonia|1165|UEFA|EE','MTN|Mauritania|1162|CAF|MR','KAZ|Kazakhstan|1161|UEFA|KZ','GNB|Guinea-Bissau|1159|CAF|GW',
'PRK|Korea Utara|1151|AFC|KP','SDN|Sudan|1150|CAF|SD','FRO|Kepulauan Faroe|1150|UEFA|FO','AZE|Azerbaijan|1145|UEFA|AZ','RWA|Rwanda|1145|CAF|RW','ZIM|Zimbabwe|1144|CAF|ZW','CYP|Siprus|1138|UEFA|CY','SUR|Suriname|1138|CONCACAF|SR','NAM|Namibia|1136|CAF|NA','MWI|Malawi|1127|CAF|MW',
'SLE|Sierra Leone|1126|CAF|SL','NCA|Nikaragua|1108|CONCACAF|NI','MAS|Malaysia|1103|AFC|MY','KUW|Kuwait|1103|AFC|KW','PHI|Filipina|1096|AFC|PH','DOM|Republik Dominika|1095|CONCACAF|DO','CGO|Kongo|1094|CAF|CG','BDI|Burundi|1085|CAF|BI','BOT|Botswana|1083|CAF|BW','GUY|Guyana|1083|CONCACAF|GY',
'IND|India|1080|AFC|IN','TKM|Turkmenistan|1079|AFC|TM','LBR|Liberia|1078|CAF|LR','ETH|Etiopia|1072|CAF|ET','LVA|Latvia|1067|UEFA|LV','LTU|Lituania|1064|UEFA|LT','LES|Lesotho|1064|CAF|LS','YEM|Yaman|1059|AFC|YE','SIN|Singapura|1057|AFC|SG','CTA|Afrika Tengah|1050|CAF|CF',
'SOL|Kepulauan Solomon|1036|OFC|SB','HKG|Hong Kong|1035|AFC|HK','FIJ|Fiji|1033|OFC|FJ','SKN|Saint Kitts dan Nevis|1033|CONCACAF|KN','PUR|Puerto Riko|1031|CONCACAF|PR','NCL|Kaledonia Baru|1026|OFC|NC','MDA|Moldova|1019|UEFA|MD','TAH|Tahiti|1019|OFC|PF','MYA|Myanmar|1008|AFC|MM','VAN|Vanuatu|1006|OFC|VU',
'MLT|Malta|1004|UEFA|MT','CUB|Kuba|998|CONCACAF|CU','LCA|Saint Lucia|990|CONCACAF|LC','ATG|Antigua dan Barbuda|990|CONCACAF|AG','VIN|Saint Vincent dan Grenadines|981|CONCACAF|VC','SWZ|Eswatini|979|CAF|SZ','PNG|Papua Nugini|969|OFC|PG','GRN|Grenada|969|CONCACAF|GD','AFG|Afganistan|968|AFC|AF','SSD|Sudan Selatan|949|CAF|SS',
'BER|Bermuda|944|CONCACAF|BM','MDV|Maladewa|936|AFC|MV','AND|Andorra|931|UEFA|AD','BRB|Barbados|928|CONCACAF|BB','MSR|Montserrat|922|CONCACAF|MS','CAM|Kamboja|921|AFC|KH','TPE|Taiwan|919|AFC|TW','NPL|Nepal|915|AFC|NP','MRI|Mauritius|906|CAF|MU','CHA|Chad|897|CAF|TD',
'BLZ|Belize|894|CONCACAF|BZ','BAN|Bangladesh|893|AFC|BD','ARU|Aruba|890|CONCACAF|AW','DMA|Dominika|886|CONCACAF|DM','SRI|Sri Lanka|886|AFC|LK','ERI|Eritrea|882|CAF|ER','LAO|Laos|880|AFC|LA','COK|Kepulauan Cook|878|OFC|CK','SAM|Samoa|876|OFC|WS','MNG|Mongolia|874|AFC|MN',
'ASA|Samoa Amerika|872|OFC|AS','BHU|Bhutan|871|AFC|BT','MAC|Makau|858|AFC|MO','STP|Sao Tome dan Principe|855|CAF|ST','DJI|Djibouti|854|CAF|DJ','BRN|Brunei Darussalam|846|AFC|BN','PAK|Pakistan|845|AFC|PK','TGA|Tonga|836|OFC|TO','SOM|Somalia|826|CAF|SO','GIB|Gibraltar|826|UEFA|GI',
'CAY|Kepulauan Cayman|825|CONCACAF|KY','TLS|Timor Leste|823|AFC|TL','GUM|Guam|820|AFC|GU','TCA|Kepulauan Turks dan Caicos|806|CONCACAF|TC','SEY|Seychelles|796|CAF|SC','VIR|Kepulauan Virgin AS|795|CONCACAF|VI','LIE|Liechtenstein|783|UEFA|LI','BAH|Bahama|772|CONCACAF|BS','VGB|Kepulauan Virgin Britania|753|CONCACAF|VG','AIA|Anguilla|737|CONCACAF|AI',
'SMR|San Marino|713|UEFA|SM'
  ];
})(typeof window !== 'undefined' ? window : globalThis);
