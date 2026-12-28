// data-expansion.js — katalog fondasi ekspansi kompetisi, posisi, dan penghargaan.
// Data kompetisi bersifat season-aware; peserta klub lengkap diimpor per musim melalui data steward.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};

  MG.POSITION_CATALOG = [
    { id:'GK', label:'Goalkeeper', group:'GK', aliases:['GK'] },
    { id:'CB', label:'Centre Back', group:'DF', aliases:['CB','LCB','RCB'] },
    { id:'LCB', label:'Left Centre Back', group:'DF', aliases:['CB','LCB'] },
    { id:'RCB', label:'Right Centre Back', group:'DF', aliases:['CB','RCB'] },
    { id:'SW', label:'Sweeper', group:'DF', aliases:['SW','CB'] },
    { id:'LB', label:'Left Back', group:'DF', aliases:['LB'] },
    { id:'RB', label:'Right Back', group:'DF', aliases:['RB'] },
    { id:'LWB', label:'Left Wing Back', group:'DF', aliases:['LWB','LB','LM'] },
    { id:'RWB', label:'Right Wing Back', group:'DF', aliases:['RWB','RB','RM'] },
    { id:'DMF', label:'Defensive Midfielder', group:'MF', aliases:['DMF','DM','CMF'] },
    { id:'CMF', label:'Central Midfielder', group:'MF', aliases:['CMF','CM'] },
    { id:'LMF', label:'Left Midfielder', group:'MF', aliases:['LMF','LM','LW'] },
    { id:'RMF', label:'Right Midfielder', group:'MF', aliases:['RMF','RM','RW'] },
    { id:'AMF', label:'Attacking Midfielder', group:'MF', aliases:['AMF','AMC','SS'] },
    { id:'LWF', label:'Left Wing Forward', group:'FW', aliases:['LWF','LW'] },
    { id:'RWF', label:'Right Wing Forward', group:'FW', aliases:['RWF','RW'] },
    { id:'LW', label:'Left Winger', group:'FW', aliases:['LW','LWF','LMF'] },
    { id:'RW', label:'Right Winger', group:'FW', aliases:['RW','RWF','RMF'] },
    { id:'SS', label:'Second Striker', group:'FW', aliases:['SS','AMF','CF'] },
    { id:'CF', label:'Centre Forward', group:'FW', aliases:['CF','ST'] },
    { id:'ST', label:'Striker', group:'FW', aliases:['ST','CF'] }
  ];

  MG.PLAYER_ATTRIBUTE_GROUPS = {
    technical: ['finishing','firstTouch','passing','crossing','dribbling','heading','tackling','marking','longShots','setPieces','technique','weakFoot'],
    mental: ['decisions','vision','composure','anticipation','positioning','offBall','teamwork','leadership','workRate','aggression','concentration'],
    physical: ['pace','acceleration','stamina','strength','balance','agility','jumping','naturalFitness'],
    goalkeeping: ['reflexes','handling','oneOnOnes','commandOfArea','aerialReach','kicking','distribution']
  };

  MG.STAFF_SKILL_CATALOG = [
    'attackingCoaching','defendingCoaching','technicalCoaching','tacticalCoaching','mentalCoaching',
    'fitnessCoaching','goalkeepingCoaching','youthDevelopment','playerAbilityJudgement','potentialJudgement',
    'negotiation','dataAnalysis','physiotherapy','sportsScience','injuryPrevention','leadership',
    'motivation','manManagement','adaptability','sponsorshipSales','marketing','fanEngagement'
  ];

  MG.AWARD_CATALOG = [
    { id:'club_champion', name:'Juara Liga', category:'club', cadence:'season' },
    { id:'domestic_cup', name:'Juara Piala Domestik', category:'club', cadence:'season' },
    { id:'continental_champion', name:'Juara Kompetisi Kontinental', category:'club', cadence:'season' },
    { id:'fair_play_team', name:'Tim Fair Play', category:'club', cadence:'season' },
    { id:'best_academy', name:'Akademi Terbaik', category:'club', cadence:'season' },
    { id:'player_of_season', name:'Pemain Terbaik', category:'player', cadence:'season' },
    { id:'golden_boot', name:'Top Skor / Golden Boot', category:'player', cadence:'season' },
    { id:'golden_glove', name:'Golden Glove', category:'player', cadence:'season' },
    { id:'young_player', name:'Pemain Muda Terbaik', category:'player', cadence:'season' },
    { id:'playmaker', name:'Playmaker Terbaik', category:'player', cadence:'season' },
    { id:'defender', name:'Bek Terbaik', category:'player', cadence:'season' },
    { id:'goal_of_season', name:'Gol Terbaik', category:'player', cadence:'season' },
    { id:'team_of_year', name:'Team of the Year', category:'player', cadence:'season' },
    { id:'manager_of_season', name:'Manajer Terbaik', category:'manager', cadence:'season' },
    { id:'player_month', name:'Pemain Terbaik Bulanan', category:'player', cadence:'month' },
    { id:'manager_month', name:'Manajer Terbaik Bulanan', category:'manager', cadence:'month' }
  ];

  MG.LEAGUE_PYRAMIDS = {
    IDN: [
      { tier:1, id:'idn-tier-1', name:'Super League', groups:1, seasonScoped:true },
      { tier:2, id:'idn-tier-2', name:'Championship', groups:1, seasonScoped:true },
      { tier:3, id:'idn-tier-3', name:'Liga Nusantara / Liga 3', groups:'regional', seasonScoped:true },
      { tier:4, id:'idn-tier-4', name:'Liga 4', groups:'provincial', seasonScoped:true }
    ],
    ENG: [
      { tier:1, id:'eng-tier-1', name:'Premier League', groups:1 },
      { tier:2, id:'eng-tier-2', name:'EFL Championship', groups:1 },
      { tier:3, id:'eng-tier-3', name:'EFL League One', groups:1 },
      { tier:4, id:'eng-tier-4', name:'EFL League Two', groups:1 },
      { tier:5, id:'eng-tier-5', name:'National League', groups:1, optional:true }
    ],
    ITA: [
      { tier:1, id:'ita-tier-1', name:'Serie A', groups:1 },
      { tier:2, id:'ita-tier-2', name:'Serie B', groups:1 },
      { tier:3, id:'ita-tier-3', name:'Serie C', groups:['Girone A','Girone B','Girone C'] },
      { tier:4, id:'ita-tier-4', name:'Serie D', groups:'regional' }
    ],
    ESP: [
      { tier:1, id:'esp-tier-1', name:'Primera División', groups:1 },
      { tier:2, id:'esp-tier-2', name:'Segunda División', groups:1 },
      { tier:3, id:'esp-tier-3', name:'Primera Federación', groups:2 },
      { tier:4, id:'esp-tier-4', name:'Segunda Federación', groups:5 },
      { tier:5, id:'esp-tier-5', name:'Tercera Federación', groups:'regional', optional:true }
    ],
    GER: [
      { tier:1, id:'ger-tier-1', name:'Bundesliga', groups:1 },
      { tier:2, id:'ger-tier-2', name:'2. Bundesliga', groups:1 },
      { tier:3, id:'ger-tier-3', name:'3. Liga', groups:1 },
      { tier:4, id:'ger-tier-4', name:'Regionalliga', groups:['Nord','Nordost','West','Südwest','Bayern'] }
    ]
  };

  MG.EXTRA_LEAGUE_CATALOG = {
    FRA:[{tier:1,name:'Ligue 1'},{tier:2,name:'Ligue 2'},{tier:3,name:'Championnat National'}],
    NED:[{tier:1,name:'Eredivisie'},{tier:2,name:'Eerste Divisie'}],
    POR:[{tier:1,name:'Primeira Liga'},{tier:2,name:'Liga Portugal 2'},{tier:3,name:'Liga 3'}],
    BEL:[{tier:1,name:'Belgian Pro League'},{tier:2,name:'Challenger Pro League'}],
    JPN:[{tier:1,name:'J1 League'},{tier:2,name:'J2 League'},{tier:3,name:'J3 League'}],
    KOR:[{tier:1,name:'K League 1'},{tier:2,name:'K League 2'}],
    AUS:[{tier:1,name:'A-League Men'}],
    KSA:[{tier:1,name:'Saudi Pro League'},{tier:2,name:'First Division League'}],
    THA:[{tier:1,name:'Thai League 1'},{tier:2,name:'Thai League 2'}],
    MAS:[{tier:1,name:'Malaysia Super League'},{tier:2,name:'Malaysia A1 Semi-Pro League'}],
    VIE:[{tier:1,name:'V.League 1'},{tier:2,name:'V.League 2'}],
    SGP:[{tier:1,name:'Singapore Premier League'}],
    PHI:[{tier:1,name:'Philippines Football League'}]
  };

  MG.COMPETITION_TYPE_CATALOG = [
    'domestic-league','domestic-cup','league-cup','super-cup',
    'continental-club','international-club','national-team','reserve-league','youth-league','friendly'
  ];

  MG.ASSET_POLICY = {
    preferredSources: ['official-club-media','Wikimedia Commons','Wikidata','clearly-licensed-open-datasets'],
    requireFields: ['sourceUrl','creator','license','attribution','retrievedAt'],
    fallback: 'generated-monogram-or-original-vector',
    note: 'Google Images is discovery only, not a license. Do not convert raster files by renaming them .svg.'
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
