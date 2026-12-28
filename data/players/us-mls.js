/* Manajer Garuda V2.9.3: pemain asli MLS (parsial — bintang & inti tiap
   klub; sisa skuad generated berlabel, lihat MG.partialRealSquadFor).
   Inter Miami skuad inti asli >=12. Tuple: [name, pos, nat, age, number].
   Sumber: pengetahuan publik skuad MLS 2025-26; umur per 2026. */
(function(root){'use strict';var MG=root.MG=root.MG||{};MG.REAL_SQUADS_BY_LEAGUE=MG.REAL_SQUADS_BY_LEAGUE||{};MG.REAL_SQUADS_BY_LEAGUE['us-mls']={
"us-inter-miami-cf":[["Lionel Messi","FW","ARG",39,10],["Luis Suárez","FW","URU",39,9],["Rodrigo De Paul","MF","ARG",32,7],["Tadeo Allende","FW","ARG",27,21],["Telasco Segovia","MF","VEN",23,8],["Baltasar Rodríguez","MF","ARG",23,11],["Yannick Bright","MF","ITA",25,42],["Noah Allen","DF","USA",22,32],["Ian Fray","DF","JAM",24,17],["Tomás Avilés","DF","ARG",22,6],["Maximiliano Falcón","DF","URU",29,37],["Gonzalo Luján","DF","ARG",25,2],["Oscar Ustari","GK","ARG",40,19],["Rocco Ríos Novo","GK","ARG",24,34],["Fafà Picault","FW","HAI",35,7],["Allen Obando","FW","ECU",20,29]],
"us-los-angeles-fc":[["Son Heung-min","FW","KOR",34,7],["Denis Bouanga","FW","GAB",32,99],["Hugo Lloris","GK","FRA",40,1],["Timothy Tillman","MF","USA",27,11],["Ryan Hollingshead","DF","USA",35,24],["Aaron Long","DF","USA",34,33]],
"us-vancouver-whitecaps":[["Thomas Müller","MF","GER",37,13],["Ryan Gauld","MF","SCO",31,25],["Brian White","FW","USA",30,24],["Andrés Cubas","MF","PAR",30,20]],
"us-fc-cincinnati":[["Evander","MF","BRA",28,10],["Kévin Denkey","FW","TOG",26,9],["Miles Robinson","DF","USA",29,12],["Roman Celentano","GK","USA",26,18]],
"us-philadelphia-union":[["Tai Baribo","FW","ISR",28,9],["Quinn Sullivan","MF","USA",22,33],["Jakob Glesnes","DF","NOR",32,5],["Andre Blake","GK","JAM",36,18]],
"us-columbus-crew":[["Diego Rossi","FW","URU",28,10],["Dániel Gazdag","MF","HUN",30,8],["Darlington Nagbe","MF","USA",36,6],["Steven Moreira","DF","CPV",32,31]],
"us-la-galaxy":[["Marco Reus","MF","GER",37,18],["Riqui Puig","MF","ESP",27,10],["Joseph Paintsil","FW","GHA",28,28],["Gabriel Pec","FW","BRA",25,11],["Maya Yoshida","DF","JPN",38,4]],
"us-seattle-sounders":[["Albert Rusnák","MF","SVK",32,11],["Jordan Morris","FW","USA",32,13],["Cristian Roldan","MF","USA",31,7],["Stefan Frei","GK","SUI",40,24]],
"us-new-york-city-fc":[["Alonso Martínez","FW","CRC",28,16],["Hannes Wolf","MF","AUT",27,17],["Matt Freese","GK","USA",28,49],["Thiago Martins","DF","BRA",31,13]],
"us-orlando-city-sc":[["Martín Ojeda","MF","ARG",28,10],["Marco Pašalić","FW","CRO",26,87],["Luis Muriel","FW","COL",35,9],["Pedro Gallese","GK","PER",36,1]],
"us-charlotte-fc":[["Wilfried Zaha","FW","CIV",34,10],["Pep Biel","MF","ESP",30,10],["Patrick Agyemang","FW","USA",26,33],["Kristijan Kahlina","GK","CRO",34,1]],
"us-san-diego-fc":[["Hirving Lozano","FW","MEX",31,11],["Anders Dreyer","FW","DEN",28,10],["Jeppe Tverskov","MF","DEN",33,6],["CJ dos Santos","GK","USA",26,1]],
"us-minnesota-united":[["Joaquín Pereyra","MF","ARG",28,10],["Tani Oluwaseyi","FW","CAN",26,14],["Dayne St. Clair","GK","CAN",29,97]],
"us-portland-timbers":[["David Da Costa","MF","POR",26,10],["Antony","FW","BRA",25,11],["James Pantemis","GK","CAN",29,41]],
"us-austin-fc":[["Brandon Vázquez","FW","USA",28,9],["Myrto Uzuni","FW","ALB",31,10],["Brad Stuver","GK","USA",35,1]],
"us-new-york-red-bulls":[["Emil Forsberg","MF","SWE",35,10],["Eric Maxim Choupo-Moting","FW","CMR",37,13],["Lewis Morgan","FW","SCO",30,9]],
"us-nashville-sc":[["Hany Mukhtar","MF","GER",31,10],["Sam Surridge","FW","ENG",28,9],["Walker Zimmerman","DF","USA",33,25]],
"us-chicago-fire-fc":[["Hugo Cuypers","FW","BEL",29,9],["Jonathan Bamba","FW","CIV",30,19],["Philip Zinckernagel","FW","DEN",32,11]],
"us-new-england-revolution":[["Carles Gil","MF","ESP",34,10],["Luca Langoni","FW","ARG",24,41],["Aljaž Ivačič","GK","SVN",33,31]],
"us-atlanta-united":[["Miguel Almirón","MF","PAR",32,10],["Emmanuel Latte Lath","FW","CIV",27,19],["Brad Guzan","GK","USA",42,1]],
"us-toronto-fc":[["Federico Bernardeschi","FW","ITA",32,10],["Lorenzo Insigne","FW","ITA",35,24],["Sean Johnson","GK","USA",37,1]],
"us-cf-montreal":[["Prince Owusu","FW","GER",29,9],["Caden Clark","MF","USA",23,17]],
"us-d-c-united":[["Christian Benteke","FW","BEL",36,20],["Gabriel Pirani","MF","BRA",24,10]],
"us-houston-dynamo":[["Ezequiel Ponce","FW","ARG",29,10],["Jack McGlynn","MF","USA",23,14]],
"us-fc-dallas":[["Luciano Acosta","MF","ARG",32,10],["Petar Musa","FW","CRO",28,9]],
"us-colorado-rapids":[["Rafael Navarro","FW","BRA",26,9],["Djordje Mihailovic","MF","USA",28,10]],
"us-real-salt-lake":[["Diego Luna","MF","USA",23,8],["Diogo Gonçalves","MF","POR",29,10]],
"us-san-jose-earthquakes":[["Cristian Espinoza","FW","ARG",31,10],["Josef Martínez","FW","VEN",33,17],["Chicho Arango","FW","COL",31,9]],
"us-sporting-kansas-city":[["Dejan Joveljić","FW","SRB",27,9],["Manu García","MF","ESP",28,10]],
"us-st-louis-city-sc":[["João Klauss","FW","BRA",29,9],["Marcel Hartel","MF","GER",30,10],["Roman Bürki","GK","SUI",36,1]]
};})(typeof window!=='undefined'?window:globalThis);
