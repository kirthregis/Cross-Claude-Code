/* Expandable offline content registry. Add event or track objects here; app core remains unchanged. */
window.MOVEME_DATA={
  tiers:[
    {name:'Beginner',tolerance:1.6,decay:.12,feedback:.58,clarity:1.45, hint:true, transitionWindow:3.5},
    {name:'Intermediate',tolerance:1.15,decay:.2,feedback:.78,clarity:1.2,hint:true,transitionWindow:2.5},
    {name:'Advanced',tolerance:.85,decay:.3,feedback:1,clarity:1, hint:false,transitionWindow:1.8},
    {name:'Pro',tolerance:.62,decay:.4,feedback:1.2,clarity:.82,hint:false,transitionWindow:1.1},
    {name:'Godlike',tolerance:.42,decay:.5,feedback:1.45,clarity:.68, hint:false,transitionWindow:.55}
  ],
  scenarios:[
    {id:'wedding',target:78,name:'Wedding',icon:'♡',venue:'GARDEN RECEPTION',people:186,age:'24–68',backgrounds:['South Asian','Arab','European'],mood:'warm · mixed-age',genres:['House','Disco','Afro House','Pop'],energy:57,volume:60,sub:48,objective:'Bring generations together. Keep it warm, then build to a singalong peak.',restrained:false},
    {id:'club',target:82,name:'House / Club',icon:'◉',venue:'THE GREEN ROOM',people:248,age:'21–38',backgrounds:['European','North African','Gulf Arab'],mood:'curious · late-night',genres:['House','Afro House','Tech House','Melodic'],energy:62,volume:69,sub:62,objective:'Hold the groove and earn a peak moment. Don’t peak too early.',restrained:false},
    {id:'birthday',target:77,name:'Birthday',icon:'✦',venue:'ROOFTOP 29',people:74,age:'18–55',backgrounds:['Gulf Arab','South Asian','European'],mood:'celebratory · personal',genres:['Pop','Disco','House','Afro House'],energy:54,volume:56,sub:40,objective:'Make it feel personal. Read the birthday crowd, not the playlist.',restrained:false},
    {id:'corporate',target:60,name:'Corporate',icon:'◇',venue:'ATRIUM EAST',people:132,age:'27–60',backgrounds:['Gulf Arab','European','East Asian'],mood:'social · restrained',genres:['Disco','Pop','House','Nu-Disco'],energy:42,volume:46,sub:30,objective:'Keep conversation comfortable while you gently lift the room.',restrained:true},
    {id:'graduation',target:86,name:'Graduation',icon:'✳',venue:'CAMPUS LAWN',people:216,age:'18–26',backgrounds:['South Asian','Arab','East African'],mood:'excited · social',genres:['Pop','Afrobeats','House','Hip-Hop'],energy:65,volume:64,sub:52,objective:'Catch their momentum, stay current, and give the graduates a big finish.',restrained:false},
    {id:'memorial',target:55,name:'Memorial',icon:'☼',venue:'GARDEN PAVILION',people:58,age:'35–78',backgrounds:['Arab','European','South Asian'],mood:'reflective · tender',genres:['Soul','Disco','Organic House'],energy:26,volume:34,sub:18,objective:'Create a gentle, respectful atmosphere. Comfort and care come first.',restrained:true},
    {id:'stadium',target:88,name:'Sporting event',icon:'⬟',venue:'ARENA BOWL',people:328,age:'16–52',backgrounds:['Gulf Arab','South Asian','East African'],mood:'loud · team energy',genres:['Pop','Hip-Hop','Afrobeats','House'],energy:77,volume:72,sub:70,objective:'Drive the chant and keep impact clean. Watch the PA headroom.',restrained:false},
    {id:'custom',target:75,name:'Open / Custom',icon:'＋',venue:'YOUR ROOM',people:104,age:'18–65',backgrounds:['Mixed backgrounds'],mood:'open-minded · mixed',genres:['House','Disco','Pop','Afro House'],energy:52,volume:54,sub:44,objective:'There is no preset crowd. Stay curious, listen, and adapt.',restrained:false}
  ],
  tracks:[
    {id:'golden-hour',title:'Golden Hour Drift',artist:'Sundial Assembly',genre:'Organic House',bpm:116,key:'8A',energy:38,fit:['wedding','corporate','memorial','club'],era:'Now',culture:'Global / organic',ageFit:[30,70],color:'#c9a978',phrase:32},
    {id:'afterglow',title:'Afterglow Avenue',artist:'The Glass Palms',genre:'Disco',bpm:118,key:'9A',energy:57,fit:['wedding','birthday','corporate','memorial'],era:'70s feel',culture:'Global / disco',ageFit:[22,70],color:'#db9277',phrase:32},
    {id:'saffron-sky',title:'Saffron Sky',artist:'Noura & The Tide',genre:'Afro House',bpm:122,key:'8A',energy:71,fit:['wedding','club','birthday'],era:'Now',culture:'North African / global',ageFit:[20,52],color:'#d4a74c',phrase:32},
    {id:'night-market',title:'Night Market Pulse',artist:'Mosaic Motion',genre:'Afro House',bpm:124,key:'9A',energy:77,fit:['club','graduation','stadium'],era:'Now',culture:'Pan-African / global',ageFit:[18,45],color:'#db8654',phrase:32},
    {id:'blue-hour',title:'Blue Hour',artist:'Mira Sol',genre:'Melodic',bpm:120,key:'8B',energy:49,fit:['club','wedding','corporate'],era:'Now',culture:'European / global',ageFit:[22,50],color:'#769ad0',phrase:32},
    {id:'sunday-best',title:'Sunday Best (Club Edit)',artist:'The Avenue Choir',genre:'Soul',bpm:108,key:'10A',energy:43,fit:['memorial','wedding','corporate'],era:'Classic feel',culture:'Global / soul',ageFit:[35,75],color:'#c6a782',phrase:32},
    {id:'sunrise-crew',title:'Sunrise Crew',artist:'Kito Avenue',genre:'Afrobeats',bpm:102,key:'11A',energy:78,fit:['graduation','stadium','birthday'],era:'Now',culture:'West African / global',ageFit:[16,38],color:'#8cbd64',phrase:32},
    {id:'neon-run',title:'Neon Run',artist:'Arcade Hearts',genre:'Pop',bpm:124,key:'10B',energy:74,fit:['graduation','stadium','birthday','wedding'],era:'Now',culture:'Global pop',ageFit:[16,42],color:'#cb7bc7',phrase:32},
    {id:'city-lights',title:'City Lights (Late Mix)',artist:'Palm District',genre:'House',bpm:122,key:'9A',energy:64,fit:['club','corporate','wedding'],era:'Now',culture:'Gulf / global',ageFit:[22,55],color:'#62bda9',phrase:32},
    {id:'side-street',title:'Side Street',artist:'Lowline',genre:'Tech House',bpm:126,key:'10A',energy:82,fit:['club','stadium'],era:'Now',culture:'Global club',ageFit:[20,42],color:'#e07c56',phrase:32},
    {id:'one-more-song',title:'One More Song',artist:'The June Letters',genre:'Pop',bpm:112,key:'8B',energy:62,fit:['wedding','birthday','graduation','corporate'],era:'00s feel',culture:'Global pop',ageFit:[18,60],color:'#df7982',phrase:32},
    {id:'quiet-garden',title:'Quiet Garden',artist:'Hadi Noor',genre:'Organic House',bpm:110,key:'7A',energy:29,fit:['memorial','corporate','wedding'],era:'Now',culture:'Arab / global',ageFit:[30,75],color:'#79a78d',phrase:32},
    {id:'baseline',title:'Baseline Bounce',artist:'Metro Bloom',genre:'Hip-Hop',bpm:96,key:'2A',energy:76,fit:['graduation','stadium','birthday'],era:'Now',culture:'Global / hip-hop',ageFit:[16,40],color:'#89a3da',phrase:32},
    {id:'golden-ticket',title:'Golden Ticket',artist:'Velvet Arcade',genre:'Nu-Disco',bpm:120,key:'9B',energy:55,fit:['corporate','wedding','birthday'],era:'Now',culture:'Global / disco',ageFit:[25,58],color:'#d3a55c',phrase:32}
  ],
  /* Phase-two adapters deliberately stay inert: core game never contacts a network. */
  services:{leaderboard:{enabled:false,submit:async()=>({ok:false,reason:'offline-placeholder'})},packs:{enabled:false,list:async()=>[]},multiplayer:{enabled:false,connect:async()=>null}}
};
window.MOVEME_DATA.scenarios.forEach((s,i)=>{s.genderMix=['51% women · 46% men · 3% non-binary / other','48% women · 49% men · 3% non-binary / other','50% women · 47% men · 3% non-binary / other'][i%3];});
