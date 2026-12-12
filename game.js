'use strict';
const $=id=>document.getElementById(id), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), fmt=n=>Math.round(n).toLocaleString('en-US');

const placeThemes=[
 {name:'Small Lake',icon:'🪷',water:'Freshwater',feature:'Calm Water',scene:'url(assets/art/maps/small-lake.webp)',card:'url(assets/art/maps/small-lake.webp)'},
 {name:'Big Lake',icon:'🏕️',water:'Freshwater',feature:'Wide Water',scene:'url(assets/art/maps/big-lake.webp)',card:'url(assets/art/maps/big-lake.webp)'},
 {name:'River',icon:'🏞️',water:'River',feature:'Flowing Water',scene:'url(assets/art/maps/river.webp)',card:'url(assets/art/maps/river.webp)'},
 {name:'Swamp',icon:'🌿',water:'Wetland',feature:'Muddy Water',scene:'url(assets/art/maps/swamp.webp)',card:'url(assets/art/maps/swamp.webp)'},
 {name:'Estuary',icon:'🌾',water:'Brackish',feature:'Mixed Tides',scene:'url(assets/art/maps/estuary.webp)',card:'url(assets/art/maps/estuary.webp)'},
 {name:'Coast',icon:'🏖️',water:'Coastal',feature:'Shore Break',scene:'url(assets/art/maps/coast.webp)',card:'url(assets/art/maps/coast.webp)'},
 {name:'Offshore',icon:'⛵',water:'Saltwater',feature:'Open Waves',scene:'url(assets/art/maps/offshore.webp)',card:'url(assets/art/maps/offshore.webp)'},
 {name:'Deep Sea',icon:'🌊',water:'Deep Water',feature:'Abyss Water',scene:'url(assets/art/maps/deep-sea.webp)',card:'url(assets/art/maps/deep-sea.webp)'},
 {name:'Coral Reef',icon:'🪸',water:'Reef',feature:'Coral Zone',scene:'url(assets/art/maps/coral-reef.webp)',card:'url(assets/art/maps/coral-reef.webp)'},
 {name:'Ocean',icon:'🐋',water:'Ocean',feature:'Strong Current',scene:'url(assets/art/maps/ocean.webp)',card:'url(assets/art/maps/ocean.webp)'}
];
const places=placeThemes.map(p=>p.name);
const costs=[0,1200,3600,9000,18000,35000,60000,100000,160000,250000];

const rar=['Common','Rare','Epic','Legendary'], colors=['#659b78','#568abf','#a16cbd','#d8a338'], widths=[.32,.24,.16,.10], durations=[3,5,8,12], weights=[65,25,8,2];
// Needle travel per second, normalized to the full meter width.
const riseSpeeds=[.42,.58,.76,.96], fallSpeeds=[.35,.48,.64,.82];
const times=['Morning','Evening','Night'];
const baits=[{name:'Worm',cost:50,desc:'Basic bait'},{name:'Scented Bait',cost:180,desc:'Rare catch chance ↑'},{name:'Minnow',cost:220,desc:'Weight +40%'},{name:'Moon Bait',cost:240,desc:'Night catches ↑'}];
baits.push(
 {name:'Shrimp Bait',cost:150,desc:'Shrimp, crab & snail ×4',icon:'🦐',match:f=>f.canKeep&&/^(Tôm|Cua|Ốc)/i.test(f.name)},
 {name:'Squid Bait',cost:240,desc:'Squid & octopus ×4',icon:'🦑',match:f=>f.canKeep&&/^(Mực|Bạch tuộc)/i.test(f.name)},
 {name:'Meat Bait',cost:300,desc:'Large creatures ×4',icon:'🥩',match:bigCreature},
 {name:'Magnet',cost:130,desc:'Items ×4',icon:'🧲',match:f=>!f.canKeep},
 {name:'Sun Bait',cost:200,desc:'Morning species ×4',icon:'☀️',match:f=>s.time===0&&f.time===0},
 {name:'Dusk Bait',cost:200,desc:'Evening species ×4',icon:'🌅',match:f=>s.time===1&&f.time===1},
 {name:'Discovery Bait',cost:400,desc:'New species ×4',icon:'✨',match:f=>!s.seen.includes(f.id)},
 {name:'Seaweed Bait',cost:120,desc:'Turtles & carp ×4',icon:'🌱',match:f=>f.canKeep&&/^(Rùa|Ba ba|Cá chép|Cá mè|Cá trắm)/i.test(f.name)}
);
const rods=['Bamboo Rod','Fine Bamboo Rod','Oak Rod','Jade Rod','Star Rod'];const rodCosts=[0,900,3500,12000,42000];
const specialRods=[
 {name:'Sunrise Rod',cost:3500,icon:'☀️',desc:'Morning: Wait −25%, Reel +35%',time:0},
 {name:'Sunset Rod',cost:3500,icon:'🌅',desc:'Evening: Wait −25%, Reel +35%',time:1},
 {name:'Moonlight Rod',cost:4500,icon:'🌙',desc:'Night: Wait −25%, Reel +35%',time:2},
 {name:'Steady Rod',cost:22000,icon:'🛡️',desc:'Needle −25%, Reel −10%'},
 {name:'Monster Rod',cost:18000,icon:'🐋',desc:'Large creatures ×3, Weight +25%, Reel −10%'},
 {name:'Treasure Rod',cost:9000,icon:'🧭',desc:'Items ×3, Reel −10%'},
 {name:'Explorer Rod',cost:20000,icon:'📖',desc:'New species ×3, Reel −10%'},
 {name:'Ocean Rod',cost:30000,icon:'🌊',desc:'Ocean: Reel +40%'}
];
function activeSpecial(){return specialRods[s.specialEquipped]||null}
// Area difficulty and equipment control are separate from catch rarity.
const areaDifficulty=[
 {width:1,motion:1,drain:1,shift:1},
 {width:.90,motion:1.05,drain:1.05,shift:.97},
 {width:.80,motion:1.12,drain:1.12,shift:.92},
 {width:.72,motion:1.18,drain:1.20,shift:.88},
 {width:.64,motion:1.25,drain:1.28,shift:.82},
 {width:.56,motion:1.32,drain:1.36,shift:.76},
 {width:.49,motion:1.40,drain:1.45,shift:.70},
 {width:.43,motion:1.48,drain:1.55,shift:.64},
 {width:.38,motion:1.56,drain:1.65,shift:.58},
 {width:.34,motion:1.65,drain:1.75,shift:.54}
];
const normalControl=[0,20,40,65,90], specialControl=[30,30,30,80,65,50,65,45];
function rodControl(place=s.place,time=s.time){
 let i=s.specialEquipped;
 if(activeSpecial())return specialControl[i]+(i<3&&time===specialRods[i].time?25:0)+(i===7&&place>=5?55:0);
 return s.useExclusive&&s.exclusiveRod?110:normalControl[s.normalEquipped??s.rod];
}
function baseGearStats(){let a=activeSpecial(),g={speed:1+rodPower()*.12,wait:Math.max(.6,1-rodPower()*.08),width:1+rodControl()/100,sensitivity:1,kg:1};if(!a)return g;let i=s.specialEquipped;if(i<3&&s.time===a.time){g.speed=1.35;g.wait=.75}if(i===3){g.sensitivity=.75;g.speed=.9}if(i>=4&&i<=6)g.speed=.9;if(i===4)g.kg=1.25;if(i===7&&s.place>=5){g.speed=1.4}return g}
function gearStats(){const g=baseGearStats();g.speed*=1+skill(4);g.wait/=1+skill(5);return g}
function zoneWidth(){return Math.min(.65,widths[target.r]*gearStats().width*areaDifficulty[s.place].width*(1+skill(3)))}
function bigCreature(f){return f.canKeep&&/cá mập|cá sấu|cá đuối|cá hô|hải tượng|cá kiếm|cá nhà táng|khổng lồ|trăn|manta/i.test(f.name)}


const commonVariants=['bụng bạc','vây đỏ','đốm nâu','sọc mờ','mắt tròn'];
const rareVariants=['đuôi dài','mỏ nhọn','vây gai','lưng đen','bụng vàng'];
const epicVariants=['khổng lồ','đột biến'];
const faunaByPlace=[
 {common:['Cá rô','Cá chép','Cá diếc','Cá trê','Cá lòng tong','Cá bống nước ngọt','Tôm càng nhỏ','Cua đồng','Ốc bươu','Rong rêu','Cành cây trôi','Dép nhựa','Chai thủy tinh'],rare:['Cá lóc','Cá trắm','Lươn đồng','Ba ba non','Rùa nước'],epic:['Cá koi','Cá trê vàng','Cá hô non','Lươn khổng lồ'],legendary:['Cá koi khổng lồ','Rùa mai vàng']},
 {common:['Cá mè','Cá chim trắng','Cá trắm cỏ','Cá trê hồ','Cá chép hồ','Tôm hồ','Cua hồ','Rong hồ','Khúc gỗ ướt','Lưới rách','Mũ rộng vành','Mắt kính','Lon nước'],rare:['Cá lăng','Cá he','Cá vồ','Ba ba lớn','Cá chạch lửa'],epic:['Cá hô','Cá tra dầu non','Rùa hồ lớn','Kỳ nhông nước'],legendary:['Cá hô khổng lồ','Cá tra dầu khổng lồ']},
 {common:['Cá bống suối','Cá ngạnh','Cá chạch','Cá trôi sông','Cá cơm sông','Tôm sông','Cua đá','Rong sông','Cành tre','Khúc gỗ mục','Dép tổ ong','Nón lá trôi','Bóng nhựa'],rare:['Cá lóc sông','Cá leo','Lươn sông','Ba ba sông','Cá anh vũ'],epic:['Cá chình sông','Cá hải tượng non','Cá đuối nước ngọt','Cá hô sông'],legendary:['Cá hải tượng','Cá đuối nước ngọt khổng lồ']},
 {common:['Cá rô đầm','Cá sặc','Cá bống bùn','Ếch nước','Ốc đầm','Cua bùn','Rong đầm','Bùn lạ','Cành cây mục','Giày cũ','Mắt kính rêu','Lốp xe nhỏ','Xô nhựa'],rare:['Cá lóc bông','Lươn đầm','Rắn nước','Ba ba đầm','Cá thòi lòi'],epic:['Cá sấu non','Cá trê đột biến','Rùa cá sấu','Cá hô bùn'],legendary:['Cá sấu đầm lầy','Trăn nước khổng lồ']},
 {common:['Cá đối','Cá dìa','Cá nâu','Cá bống kèo','Tôm sú nhỏ','Cua xanh non','Sứa nhỏ','Rong lợ','Cành đước','Dép biển','Mắt kính mờ','Phao xốp','Vỏ chai'],rare:['Cá ngát','Cá chẽm','Cá kèo lớn','Cua bơi','Bạch tuộc nhỏ'],epic:['Cá mập bò non','Cá đuối cửa sông','Lươn biển nhỏ','Cá hồng nước lợ'],legendary:['Cá mập bò','Cá đuối ó khổng lồ']},
 {common:['Cá cơm','Cá nục','Cá bạc má','Cá đối biển','Cá chim nhỏ','Sao biển','Cua cát','Rong biển','Vỏ sò lớn','Dép thất lạc','Mắt kính râm','Chai nhựa','Lưỡi câu gãy'],rare:['Cá hồng','Mực lá','Cá nóc','Bạch tuộc cát','Cá đuối cát'],epic:['Rùa biển non','Cá mập rạn non','Mực ống lớn','Cá mú hoa'],legendary:['Bạch tuộc khổng lồ','Rùa biển cổ']},
 {common:['Cá thu nhỏ','Cá ngừ con','Cá kiếm non','Cá chuồn','Mực ống','Sứa biển','Cua nổi','Rong trôi','Phao câu cũ','Găng tay cao su','Xô nhựa biển','Kính lặn','Dây thừng trôi'],rare:['Cá cờ','Cá ngừ đại dương','Cá hố','Mực nang','Cá nhám non'],epic:['Cá mập mako non','Cá đuối đại bàng','Cá cờ lớn','Cá heo lạc'],legendary:['Cá mập mako','Cá cờ khổng lồ']},
 {common:['Cá đèn lồng','Cá đầu rìu','Cá mắt to','Mực sâu nhỏ','Sứa sâu','Cua nhện nhỏ','Rong đen','San hô gãy','Xích sắt gỉ','Chai áp suất','Mắt kính lặn','Mỏ neo mini','Lồng sắt'],rare:['Cá cần câu','Cá răng nanh','Lươn moray sâu','Mực ma','Cá nóc gai'],epic:['Cá mập sáu mang non','Mực khổng lồ non','Cá mái chèo','Bạch tuộc sâu'],legendary:['Mực khổng lồ','Cá mập sáu mang']},
 {common:['Cá hề','Cá bướm','Cá thia biển','Cá mó','Cá bàng chài','Sao biển xanh','Nhím biển','Rong san hô','San hô mềm','Vỏ ốc đẹp','Kính bơi','Dây neo','Lưới cước'],rare:['Cá sư tử','Lươn moray','Bạch tuộc rạn','Cá thiên thần','Cá mú rạn'],epic:['Rùa hawksbill non','Cá mập rạn non','Cá mao tiên khổng lồ','Bạch tuộc dừa non'],legendary:['Bạch tuộc dừa','Cá mập rạn khổng lồ']},
 {common:['Cá ngừ vây vàng','Cá thu đại dương','Cá cờ sọc','Cá kiếm','Cá chuồn lớn','Sứa xanh','Cua nổi','Rong trôi lớn','Phao cứu sinh','Thùng nhựa','Kính lặn xước','Dây cáp','Lưỡi câu khổng lồ'],rare:['Cá mập xanh','Cá đuối manta','Mực đại dương','Cá nhám trắng non','Rùa da'],epic:['Cá mập voi non','Cá nhà táng non','Mực khổng lồ đại dương','Cá kiếm vua'],legendary:['Cá mập voi','Cá nhà táng con lạc']}
];
function speciesName(placeIndex, localIndex, rarity){
 const set=faunaByPlace[placeIndex]||faunaByPlace[0];
 if(rarity===0){const base=set.common[localIndex%set.common.length];return `${base} ${commonVariants[Math.floor(localIndex/set.common.length)%commonVariants.length]}`;}
 if(rarity===1){const base=set.rare[localIndex%set.rare.length];return `${base} ${rareVariants[Math.floor(localIndex/set.rare.length)%rareVariants.length]}`;}
 if(rarity===2){const base=set.epic[localIndex%set.epic.length];return `${base} ${epicVariants[Math.floor(localIndex/set.epic.length)%epicVariants.length]}`;}
 return set.legendary[localIndex%set.legendary.length];
}
const extraLegendary=[['Xe đạp chìm','Rương đồ cổ','Cá chép gương khổng lồ','Chuông đồng cổ'],['Xe đạp địa hình','Đồng hồ bỏ túi cổ','Cá tầm khổng lồ','Tượng đá chìm'],['Xe đạp gỉ','Rương tiền cổ','Cá chiên khổng lồ','Mỏ neo cổ'],['Cá sấu bạch tạng','Xe đạp phủ rêu','Trăn gấm khổng lồ','Rương chìm trong bùn'],['Mỏ neo đồng','Cá mập bò khổng lồ','Rương ngọc trai','Cá đuối gai lớn'],['Ván lướt sóng cổ','Bạch tuộc đỏ khổng lồ','Rương kho báu','Cá mú khổng lồ'],['Mỏ neo tàu đắm','Cá kiếm khổng lồ','Cá mập hổ','Rương hàng thất lạc'],['Mực khổng lồ Nam Cực','Cá mập Greenland','Mảnh tàu đắm cổ','Bạch tuộc Dumbo khổng lồ'],['Cá mú nghệ khổng lồ','Rương ngọc san hô','Cá mập đầu búa','Bạch tuộc vòng xanh'],['Cá mặt trăng khổng lồ','Cá mập trắng lớn','Mỏ neo viễn dương','Mảnh thiên thạch chìm']];
function expandedName(p,i,r,batch){
 if(batch===0)return speciesName(p,i,r);
 if(r===3)return extraLegendary[p][(batch-1)*2+i-98];
 const base=speciesName(p,i,r);
 const labels=batch===1?['sẫm màu','vân đậm','ánh bạc','màu hổ phách','xám nhạt']:['đốm trắng','ánh đồng','vân loang','màu ô liu','màu ngọc'];
 return base+' · '+labels[i%5];
}
// Classify from the original catalog slots, preserving all collectible IDs.
const animalCommonCounts=[9,7,7,6,7,7,7,6,7,7];
function canKeepSpecies(p,i,r,batch){
 if(r===0)return i%faunaByPlace[p].common.length<animalCommonCounts[p];
 if(r===3&&batch>0)return /^(Cá |Bạch tuộc |Mực |Trăn |Rùa )/.test(extraLegendary[p][(batch-1)*2+i-98]);
 return true;
}
const objectGroups=[
 ['Rong',['Rong rêu','Rong biển','Rong khô']],['Cành',['Cành cây','Cành tre','Cành gỗ']],['Khúc gỗ',['Khúc gỗ','Gỗ mục','Gỗ trôi']],['Dép',['Dép nhựa','Dép cao su','Dép tổ ong']],['Chai',['Chai thủy tinh','Chai nhựa','Chai nước']],['Lưới',['Lưới đánh cá','Lưới rách','Lưới cước']],['Mũ',['Mũ rộng vành','Mũ vải','Mũ lưỡi trai']],['Mắt kính',['Mắt kính','Kính râm','Kính đọc sách']],['Lon',['Lon nước','Lon nhôm','Lon thiếc']],['Nón',['Nón lá','Nón nhựa','Nón vải']],['Bóng',['Bóng nhựa','Bóng tennis','Bóng cao su']],['Bùn',['Bùn','Đất sét','Đá bùn']],['Giày',['Giày cũ','Giày thể thao','Ủng cao su']],['Lốp',['Lốp xe','Lốp xe đạp','Lốp xe máy']],['Xô',['Xô nhựa','Xô kim loại','Xô cao su']],['Phao',['Phao câu','Phao xốp','Phao cứu sinh']],['Vỏ chai',['Vỏ chai','Chai nhựa','Chai thủy tinh']],['Vỏ sò',['Vỏ sò','Vỏ nghêu','Vỏ trai']],['Lưỡi câu',['Lưỡi câu','Lưỡi câu gãy','Móc câu']],['Găng',['Găng tay cao su','Găng tay vải','Găng tay da']],['Kính',['Kính lặn','Kính bơi','Kính bảo hộ']],['Dây',['Dây thừng','Dây cáp','Dây nylon']],['San hô',['Mảnh san hô','San hô gãy','Đá san hô']],['Xích',['Xích sắt','Xích xe đạp','Xích thép']],['Mỏ neo',['Mỏ neo','Mỏ neo sắt','Mỏ neo đồng']],['Lồng',['Lồng sắt','Lồng cua','Lồng thép']],['Vỏ ốc',['Vỏ ốc','Vỏ ốc biển','Vỏ ốc xoắn']],['Thùng',['Thùng nhựa','Thùng gỗ','Thùng kim loại']]];
function objectName(p,i,r,batch){
 if(r===3){const n=extraLegendary[p][(batch-1)*2+i-98];return n.replace(/^(Xe đạp).*/,'$1').replace(/^(Mỏ neo).*/,'$1').replace(/^(Ván lướt sóng).*/,'$1').replace(/^(Tượng đá).*/,'$1').replace(/^(Chuông đồng).*/,'$1').replace(/^(Đồng hồ bỏ túi).*/,'$1').replace(/^(Mảnh tàu đắm).*/,'$1').replace(/^(Mảnh thiên thạch).*/,'$1').replace(/^Rương chìm trong bùn$/,'Rương gỗ').replace(/^Rương hàng thất lạc$/,'Rương hàng');}
 const base=faunaByPlace[p].common[i%13];const group=objectGroups.find(([prefix])=>base.startsWith(prefix));return group?group[1][(Math.floor(i/13)+batch)%3]:base;
}
function objectIcon(name){const rules=[[/Xe đạp/,'🚲'],[/Rương/,'🧰'],[/Mỏ neo/,'⚓'],[/Dép/,'🩴'],[/Giày|Ủng/,'👟'],[/Rong/,'🌿'],[/Cành|Gỗ|gỗ/,'🪵'],[/Kính|kính/,'👓'],[/Chai|chai/,'🍾'],[/Lon/,'🥫'],[/Mũ|Nón/,'👒'],[/Bóng/,'🎾'],[/Lốp/,'🛞'],[/Xô/,'🪣'],[/Phao/,'🛟'],[/Vỏ sò|Vỏ nghêu|Vỏ trai|Vỏ ốc/,'🐚'],[/Lưỡi câu|Móc câu/,'🪝'],[/Găng/,'🧤'],[/Dây|Lưới/,'🪢'],[/Xích/,'⛓️'],[/San hô|san hô/,'🪸'],[/Lồng/,'🪤'],[/Thùng/,'📦'],[/Đồng hồ/,'⌚'],[/Chuông/,'🔔'],[/Ván/,'🏄'],[/Tượng/,'🗿'],[/thiên thạch|Bùn|Đất|Đá/,'🪨'],[/tàu/,'⚙️']];return rules.find(([r])=>r.test(name))?.[1]||'📦';}
const species=Array.from({length:3000},(_,id)=>{
 let batch=Math.floor(id/1000),p=Math.floor((id%1000)/100),i=id%100,r=i<65?0:i<90?1:i<98?2:3;
 return {id,p,r,name:canKeepSpecies(p,i,r,batch)?expandedName(p,i,r,batch):objectName(p,i,r,batch),canKeep:canKeepSpecies(p,i,r,batch),time:i%5===0?(Math.floor(i/5)+batch)%3:-1,bait:(i+batch)%4};
});

const englishNames={"Cá rô": "Climbing Perch", "Cá chép": "Carp", "Cá diếc": "Crucian Carp", "Cá trê": "Catfish", "Cá lòng tong": "Rasbora", "Cá bống nước ngọt": "Freshwater Goby", "Tôm càng nhỏ": "Small Prawn", "Cua đồng": "Ricefield Crab", "Ốc bươu": "Apple Snail", "Cá lóc": "Snakehead", "Cá trắm": "Grass Carp", "Lươn đồng": "Swamp Eel", "Ba ba non": "Young Softshell Turtle", "Rùa nước": "Freshwater Turtle", "Cá koi": "Koi", "Cá trê vàng": "Golden Catfish", "Cá hô non": "Young Giant Barb", "Lươn khổng lồ": "Giant Eel", "Cá koi khổng lồ": "Giant Koi", "Rùa mai vàng": "Golden Turtle", "Cá mè": "Silver Carp", "Cá chim trắng": "Silver Pomfret", "Cá trắm cỏ": "Grass Carp", "Cá trê hồ": "Lake Catfish", "Cá chép hồ": "Lake Carp", "Tôm hồ": "Lake Shrimp", "Cua hồ": "Lake Crab", "Cá lăng": "Bagrid Catfish", "Cá he": "Tinfoil Barb", "Cá vồ": "Pangasius", "Ba ba lớn": "Large Softshell Turtle", "Cá chạch lửa": "Fire Eel", "Cá hô": "Giant Barb", "Cá tra dầu non": "Young Mekong Catfish", "Rùa hồ lớn": "Large Lake Turtle", "Kỳ nhông nước": "Newt", "Cá hô khổng lồ": "Giant Siamese Barb", "Cá tra dầu khổng lồ": "Mekong Giant Catfish", "Cá bống suối": "Stream Goby", "Cá ngạnh": "River Catfish", "Cá chạch": "Loach", "Cá trôi sông": "River Carp", "Cá cơm sông": "River Anchovy", "Tôm sông": "River Shrimp", "Cua đá": "Stone Crab", "Cá lóc sông": "River Snakehead", "Cá leo": "Wallago Catfish", "Lươn sông": "River Eel", "Ba ba sông": "River Softshell Turtle", "Cá anh vũ": "Thicklip Barb", "Cá chình sông": "River Eel", "Cá hải tượng non": "Young Arapaima", "Cá đuối nước ngọt": "Freshwater Stingray", "Cá hô sông": "River Giant Barb", "Cá hải tượng": "Arapaima", "Cá đuối nước ngọt khổng lồ": "Giant Freshwater Stingray", "Cá rô đầm": "Swamp Perch", "Cá sặc": "Gourami", "Cá bống bùn": "Mud Goby", "Ếch nước": "Water Frog", "Ốc đầm": "Swamp Snail", "Cua bùn": "Mud Crab", "Cá lóc bông": "Giant Snakehead", "Lươn đầm": "Marsh Eel", "Rắn nước": "Water Snake", "Ba ba đầm": "Marsh Softshell Turtle", "Cá thòi lòi": "Mudskipper", "Cá sấu non": "Young Crocodile", "Cá trê đột biến": "Mutant Catfish", "Rùa cá sấu": "Alligator Snapping Turtle", "Cá hô bùn": "Swamp Barb", "Cá sấu đầm lầy": "Swamp Crocodile", "Trăn nước khổng lồ": "Giant Water Python", "Cá đối": "Mullet", "Cá dìa": "Rabbitfish", "Cá nâu": "Spotted Scat", "Cá bống kèo": "Mud Goby", "Tôm sú nhỏ": "Small Tiger Prawn", "Cua xanh non": "Young Blue Crab", "Sứa nhỏ": "Small Jellyfish", "Cá ngát": "Eel Catfish", "Cá chẽm": "Barramundi", "Cá kèo lớn": "Large Mud Goby", "Cua bơi": "Swimming Crab", "Bạch tuộc nhỏ": "Small Octopus", "Cá mập bò non": "Young Bull Shark", "Cá đuối cửa sông": "Estuary Stingray", "Lươn biển nhỏ": "Small Sea Eel", "Cá hồng nước lợ": "Estuary Snapper", "Cá mập bò": "Bull Shark", "Cá đuối ó khổng lồ": "Giant Eagle Ray", "Cá cơm": "Anchovy", "Cá nục": "Scad", "Cá bạc má": "Indian Mackerel", "Cá đối biển": "Sea Mullet", "Cá chim nhỏ": "Small Pomfret", "Sao biển": "Starfish", "Cua cát": "Sand Crab", "Cá hồng": "Snapper", "Mực lá": "Bigfin Squid", "Cá nóc": "Pufferfish", "Bạch tuộc cát": "Sand Octopus", "Cá đuối cát": "Sand Ray", "Rùa biển non": "Young Sea Turtle", "Cá mập rạn non": "Young Reef Shark", "Mực ống lớn": "Large Squid", "Cá mú hoa": "Flower Grouper", "Bạch tuộc khổng lồ": "Giant Octopus", "Rùa biển cổ": "Ancient Sea Turtle", "Cá thu nhỏ": "Small Mackerel", "Cá ngừ con": "Young Tuna", "Cá kiếm non": "Young Swordfish", "Cá chuồn": "Flying Fish", "Mực ống": "Squid", "Sứa biển": "Sea Jellyfish", "Cua nổi": "Pelagic Crab", "Cá cờ": "Marlin", "Cá ngừ đại dương": "Ocean Tuna", "Cá hố": "Cutlassfish", "Mực nang": "Cuttlefish", "Cá nhám non": "Young Shark", "Cá mập mako non": "Young Mako Shark", "Cá đuối đại bàng": "Eagle Ray", "Cá cờ lớn": "Large Marlin", "Cá heo lạc": "Dolphin", "Cá mập mako": "Mako Shark", "Cá cờ khổng lồ": "Giant Marlin", "Cá đèn lồng": "Lanternfish", "Cá đầu rìu": "Hatchetfish", "Cá mắt to": "Bigeye Fish", "Mực sâu nhỏ": "Small Deepsea Squid", "Sứa sâu": "Deepsea Jellyfish", "Cua nhện nhỏ": "Small Spider Crab", "Cá cần câu": "Anglerfish", "Cá răng nanh": "Fangtooth", "Lươn moray sâu": "Deepsea Moray Eel", "Mực ma": "Ghost Squid", "Cá nóc gai": "Porcupinefish", "Cá mập sáu mang non": "Young Sixgill Shark", "Mực khổng lồ non": "Young Giant Squid", "Cá mái chèo": "Oarfish", "Bạch tuộc sâu": "Deepsea Octopus", "Mực khổng lồ": "Giant Squid", "Cá mập sáu mang": "Sixgill Shark", "Cá hề": "Clownfish", "Cá bướm": "Butterflyfish", "Cá thia biển": "Damselfish", "Cá mó": "Parrotfish", "Cá bàng chài": "Wrasse", "Sao biển xanh": "Blue Starfish", "Nhím biển": "Sea Urchin", "Cá sư tử": "Lionfish", "Lươn moray": "Moray Eel", "Bạch tuộc rạn": "Reef Octopus", "Cá thiên thần": "Angelfish", "Cá mú rạn": "Reef Grouper", "Rùa hawksbill non": "Young Hawksbill Turtle", "Cá mao tiên khổng lồ": "Giant Lionfish", "Bạch tuộc dừa non": "Young Coconut Octopus", "Bạch tuộc dừa": "Coconut Octopus", "Cá mập rạn khổng lồ": "Giant Reef Shark", "Cá ngừ vây vàng": "Yellowfin Tuna", "Cá thu đại dương": "Ocean Mackerel", "Cá cờ sọc": "Striped Marlin", "Cá kiếm": "Swordfish", "Cá chuồn lớn": "Large Flying Fish", "Sứa xanh": "Blue Jellyfish", "Cá mập xanh": "Blue Shark", "Cá đuối manta": "Manta Ray", "Mực đại dương": "Ocean Squid", "Cá nhám trắng non": "Young White Shark", "Rùa da": "Leatherback Turtle", "Cá mập voi non": "Young Whale Shark", "Cá nhà táng non": "Young Sperm Whale", "Mực khổng lồ đại dương": "Giant Ocean Squid", "Cá kiếm vua": "King Swordfish", "Cá mập voi": "Whale Shark", "Cá nhà táng con lạc": "Young Sperm Whale", "Cá chép gương khổng lồ": "Giant Mirror Carp", "Cá tầm khổng lồ": "Giant Sturgeon", "Cá chiên khổng lồ": "Giant Goonch", "Cá sấu bạch tạng": "Albino Crocodile", "Trăn gấm khổng lồ": "Giant Reticulated Python", "Cá mập bò khổng lồ": "Giant Bull Shark", "Cá đuối gai lớn": "Large Stingray", "Bạch tuộc đỏ khổng lồ": "Giant Red Octopus", "Cá mú khổng lồ": "Giant Grouper", "Cá kiếm khổng lồ": "Giant Swordfish", "Cá mập hổ": "Tiger Shark", "Mực khổng lồ Nam Cực": "Colossal Squid", "Cá mập Greenland": "Greenland Shark", "Bạch tuộc Dumbo khổng lồ": "Giant Dumbo Octopus", "Cá mú nghệ khổng lồ": "Giant Grouper", "Cá mập đầu búa": "Hammerhead Shark", "Bạch tuộc vòng xanh": "Blue-ringed Octopus", "Cá mặt trăng khổng lồ": "Giant Sunfish", "Cá mập trắng lớn": "Great White Shark", "Rong rêu": "Algae", "Rong biển": "Seaweed", "Rong khô": "Dried Seaweed", "Cành cây": "Branch", "Cành tre": "Bamboo Stick", "Cành gỗ": "Wood Stick", "Khúc gỗ": "Log", "Gỗ mục": "Rotten Wood", "Gỗ trôi": "Driftwood", "Dép nhựa": "Plastic Sandal", "Dép cao su": "Rubber Sandal", "Dép tổ ong": "Rubber Slipper", "Chai thủy tinh": "Glass Bottle", "Chai nhựa": "Plastic Bottle", "Chai nước": "Water Bottle", "Lưới đánh cá": "Fishing Net", "Lưới rách": "Torn Net", "Lưới cước": "Nylon Net", "Mũ rộng vành": "Sun Hat", "Mũ vải": "Cloth Hat", "Mũ lưỡi trai": "Cap", "Mắt kính": "Glasses", "Kính râm": "Sunglasses", "Kính đọc sách": "Reading Glasses", "Lon nước": "Drink Can", "Lon nhôm": "Aluminum Can", "Lon thiếc": "Tin Can", "Nón lá": "Conical Hat", "Nón nhựa": "Plastic Hat", "Nón vải": "Cloth Hat", "Bóng nhựa": "Plastic Ball", "Bóng tennis": "Tennis Ball", "Bóng cao su": "Rubber Ball", "Bùn": "Mud", "Đất sét": "Clay", "Đá bùn": "Mudstone", "Giày cũ": "Old Shoe", "Giày thể thao": "Sneaker", "Ủng cao su": "Rubber Boot", "Lốp xe": "Tire", "Lốp xe đạp": "Bicycle Tire", "Lốp xe máy": "Motorcycle Tire", "Xô nhựa": "Plastic Bucket", "Xô kim loại": "Metal Bucket", "Xô cao su": "Rubber Bucket", "Phao câu": "Fishing Float", "Phao xốp": "Foam Float", "Phao cứu sinh": "Life Ring", "Vỏ chai": "Empty Bottle", "Vỏ sò": "Shell", "Vỏ nghêu": "Clam Shell", "Vỏ trai": "Mussel Shell", "Lưỡi câu": "Hook", "Lưỡi câu gãy": "Broken Hook", "Móc câu": "Hook", "Găng tay cao su": "Rubber Glove", "Găng tay vải": "Cloth Glove", "Găng tay da": "Leather Glove", "Kính lặn": "Diving Mask", "Kính bơi": "Goggles", "Kính bảo hộ": "Safety Goggles", "Dây thừng": "Rope", "Dây cáp": "Cable", "Dây nylon": "Nylon Cord", "Mảnh san hô": "Coral Fragment", "San hô gãy": "Broken Coral", "Đá san hô": "Coral Rock", "Xích sắt": "Iron Chain", "Xích xe đạp": "Bicycle Chain", "Xích thép": "Steel Chain", "Mỏ neo": "Anchor", "Mỏ neo sắt": "Iron Anchor", "Mỏ neo đồng": "Bronze Anchor", "Lồng sắt": "Iron Cage", "Lồng cua": "Crab Trap", "Lồng thép": "Steel Cage", "Vỏ ốc": "Snail Shell", "Vỏ ốc biển": "Sea Shell", "Vỏ ốc xoắn": "Spiral Shell", "Thùng nhựa": "Plastic Crate", "Thùng gỗ": "Wooden Crate", "Thùng kim loại": "Metal Crate", "Xe đạp": "Bicycle", "Rương đồ cổ": "Antique Chest", "Rương tiền cổ": "Coin Chest", "Rương ngọc trai": "Pearl Chest", "Rương kho báu": "Treasure Chest", "Rương ngọc san hô": "Coral Chest", "Rương gỗ": "Wooden Chest", "Rương hàng": "Cargo Chest", "Ván lướt sóng": "Surfboard", "Tượng đá": "Stone Statue", "Chuông đồng": "Bronze Bell", "Đồng hồ bỏ túi": "Pocket Watch", "Mảnh tàu đắm": "Shipwreck Fragment", "Mảnh thiên thạch": "Meteorite Fragment", "bụng bạc": "Silverbellied", "vây đỏ": "Redfin", "đốm nâu": "Brownspot", "sọc mờ": "Faintstripe", "mắt tròn": "Roundeye", "đuôi dài": "Longtail", "mỏ nhọn": "Pointed Snout", "vây gai": "Spinyfin", "lưng đen": "Blackback", "bụng vàng": "Goldbelly", "khổng lồ": "Giant", "đột biến": "Mutant", "sẫm màu": "Dark", "vân đậm": "Bold Pattern", "ánh bạc": "Silver", "màu hổ phách": "Amber", "xám nhạt": "Pale Gray", "đốm trắng": "Whitespot", "ánh đồng": "Bronze", "vân loang": "Mottled", "màu ô liu": "Olive", "màu ngọc": "Jade"};
const englishNameKeys=Object.keys(englishNames).sort((a,b)=>b.length-a.length);
function displayName(f){const parts=f.name.split(" · ");let name=parts[0];if(englishNames[name])name=englishNames[name];else{const key=englishNameKeys.find(k=>name.startsWith(k+" "));if(key){const tail=name.slice(key.length+1);name=(englishNames[tail]||tail)+" "+englishNames[key];}}return name+(parts[1]?" · "+(englishNames[parts[1]]||parts[1]):"");}
const initial=()=>({coins:100,shells:0,gems:0,daily:{},claimedMilestones:[],mailRead:false,unlocked:1,rod:0,normalEquipped:null,specialOwned:[],specialEquipped:null,bait:0,stock:Array.from({length:baits.length},(_,i)=>i===0?30:0),seen:[],newFish:[],records:{},bag:[],tank:[],capacity:8,place:0,time:0,dupes:0,decor:false,decorations:{},exclusiveRod:false,useExclusive:false,lastSpin:null,level:1,xp:0,levelCatches:0,skillPoints:0,skills:[0,0,0,0,0,0]});let s=initial();try{const saved=JSON.parse(localStorage.getItem('chill-fish-v1'));if(saved)s={...s,...saved}}catch(e){};
const skillDefs=[['💰','Merchant','Fish sale value'],['🐟','Double Catch','Extra fish chance'],['🍀','Lucky Angler','Rare+ catch chance'],['🎯','Precision','Green zone width'],['⚡','Quick Reel','Reel speed'],['⏳','Patience','Bite speed']];
const xpValues=[10,20,40,80];
function xpNeed(l){return Math.ceil(100*Math.pow(l,1.45)/10)*10}
const MAX_SKILL_RANK=100;
function skill(i){return Math.min(MAX_SKILL_RANK,s.skills[i]||0)*.005}
function safeInt(v){return Math.max(0,Math.floor(Number(v)||0))}
s.level=Math.max(1,safeInt(s.level));s.xp=safeInt(s.xp);s.levelCatches=safeInt(s.levelCatches);s.skillPoints=safeInt(s.skillPoints);s.skills=skillDefs.map((_,i)=>{const rank=safeInt(s.skills?.[i]);s.skillPoints+=Math.max(0,rank-MAX_SKILL_RANK);return Math.min(rank,MAX_SKILL_RANK)});
function applyLevelUps(){while(s.xp>=xpNeed(s.level)){s.xp-=xpNeed(s.level);s.level++;s.skillPoints++;}}
applyLevelUps();
function gainXP(f){const before={level:s.level,xp:s.xp};let gain=f.canKeep?xpValues[f.r]:0;if(f.canKeep)s.levelCatches++;s.xp+=gain;applyLevelUps();return {before,gain,level:s.level,xp:s.xp,up:s.level-before.level};}
function sellValue(f){return Math.round(f.value*(canKeepCatch(f)?1+skill(0):1))}
function xpPercent(level,xp){return Math.min(100,xp/xpNeed(level)*100)}
function levelHUD(){return `<span class="level-chip">LV ${s.level}</span><span class="level-mini"><span><i style="width:${xpPercent(s.level,s.xp)}%"></i></span><small>${fmt(s.xp)} / ${fmt(xpNeed(s.level))} XP</small></span><span class="skill-link">Skills${s.skillPoints?' <em>'+s.skillPoints+'</em>':''} ›</span>`}
function skillHTML(){return `<div class="skill-header"><strong>LV ${s.level}</strong><span>${s.skillPoints} SP</span></div><div class="skill-tree">${skillDefs.map(([icon,name,desc],i)=>`<div class="skill-node"><span class="skill-icon">${icon}</span><b>${name}</b><small>${desc}</small><strong>+${(skill(i)*100).toFixed(1)}%</strong><small>Rank ${s.skills[i]}</small>${btn(s.skills[i]>=MAX_SKILL_RANK?'MAX':'+0.5% · 1 SP','skill',i,!s.skillPoints||s.skills[i]>=MAX_SKILL_RANK)}</div>`).join('')}</div>`}
function catchXPHTML(x){return `<div class="catch-xp"><div><b id="xpLevel">LV ${x.before.level}</b><strong>+${x.gain} XP</strong></div><div class="xp-track"><i id="xpFill" style="width:${xpPercent(x.before.level,x.before.xp)}%"></i></div><small id="xpLabel">${fmt(x.before.xp)} / ${fmt(xpNeed(x.before.level))} XP</small>${x.up?`<div class="level-up">LEVEL UP! · +${x.up} SP</div>${btn('Skills','panel','skills')}`:''}</div>`}
function animateXP(x){const fill=$('xpFill'),label=$('xpLabel'),lv=$('xpLevel');if(!fill)return;const finish=()=>{if(!fill.isConnected)return;lv.textContent='LV '+x.level;label.textContent=fmt(x.xp)+' / '+fmt(xpNeed(x.level))+' XP';fill.style.width=xpPercent(x.level,x.xp)+'%';};requestAnimationFrame(()=>requestAnimationFrame(()=>{if(x.up){fill.style.width='100%';setTimeout(()=>{if(!fill.isConnected)return;fill.style.transition='none';fill.style.width='0%';void fill.offsetWidth;fill.style.transition='width .65s ease';finish();},650)}else finish()}));}
if(s.lastSpin&&/[^\x00-\x7F]/.test(s.lastSpin))s.lastSpin=null;
s.stock=Array.from({length:baits.length},(_,i)=>Math.max(0,Number(s.stock?.[i])||0));
s.specialOwned=Array.isArray(s.specialOwned)?s.specialOwned.filter(i=>Number.isInteger(i)&&specialRods[i]):[];
if(!s.specialOwned.includes(s.specialEquipped))s.specialEquipped=null;
if(s.normalEquipped===null||!Number.isInteger(s.normalEquipped)||s.normalEquipped<0||s.normalEquipped>s.rod)s.normalEquipped=s.rod;
if(s.specialEquipped!==null)s.useExclusive=false;
const canKeepCatch=f=>species[f.id]?.canKeep===true;
// Recover old non-animal catches without deleting or selling them automatically.
const displaced=s.tank.filter(f=>!canKeepCatch(f));
s.tank=s.tank.filter(canKeepCatch);
for(const f of displaced)if(!s.bag.some(b=>b.key===f.key))s.bag.push(f);
const decorations=[
 ['lantern','fishing','Lantern','🏮',600,'Warm Light'],['plant','fishing','Potted Plant','🪴',880,'Greenery'],['stool','fishing','Wooden Stool','🪑',1200,'Seat'],['umbrella','fishing','Parasol','⛱️',1800,'Shade'],['basket','fishing','Wicker Basket','🧺',720,'Basket'],['duck','fishing','Rubber Duck','🐤',1040,'Floating Duck'],
 ['seaweed','tank','Seaweed','🌿',480,'Aquatic Plant'],['coral','tank','Coral','🪸',1000,'Pink Coral'],['castle','tank','Mini Castle','🏰',2000,'Castle'],['treasure','tank','Treasure Chest','🧰',1600,'Chest'],['shell','tank','Large Shell','🐚',720,'Shell'],['bubbles','tank','Bubbler','🫧',1400,'Bubbles']
];
function normalizeDecor(){if(!s.decorations||typeof s.decorations!=='object')s.decorations={};if(s.decor&&!Object.hasOwn(s.decorations,'lantern'))s.decorations.lantern=true;s.decor=false;}
normalizeDecor();
const paintedProps={"lantern": "<path d=\"M13 76V9h38\" fill=\"none\" stroke=\"#815332\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M47 10v12\" stroke=\"#6c492f\" stroke-width=\"3\"/><ellipse cx=\"47\" cy=\"42\" rx=\"15\" ry=\"20\" fill=\"#f3a34c\"/><path d=\"M37 23h20M37 60h20\" stroke=\"#754a2d\" stroke-width=\"5\"/><ellipse cx=\"47\" cy=\"42\" rx=\"8\" ry=\"16\" fill=\"#ffdf8c\"/><path d=\"M34 35h26M33 45h28M36 54h22\" stroke=\"#bd6a37\" fill=\"none\"/>", "plant": "<path d=\"M29 43Q7 8 34 29Q38 3 43 31Q68 11 45 44\" fill=\"#719b59\" stroke=\"#466e43\" stroke-width=\"2\"/><path d=\"M40 45V21\" stroke=\"#4a7044\" stroke-width=\"2\"/><path d=\"M23 47h34l-5 25H28z\" fill=\"#bf7953\"/><rect x=\"20\" y=\"43\" width=\"40\" height=\"9\" rx=\"3\" fill=\"#d99a6a\"/>", "stool": "<path d=\"M23 32l-4 38M57 32l4 38M28 54h25\" stroke=\"#855535\" stroke-width=\"7\" fill=\"none\"/><ellipse cx=\"40\" cy=\"27\" rx=\"27\" ry=\"12\" fill=\"#d9a66a\"/><path d=\"M20 28q20-6 40 0\" stroke=\"#aa774c\" fill=\"none\"/>", "umbrella": "<path d=\"M42 25v48\" stroke=\"#8f6845\" stroke-width=\"4\"/><path d=\"M4 30Q40-8 76 30Q58 24 40 32Q21 24 4 30Z\" fill=\"#e4b66e\"/><path d=\"M40 6Q20 15 20 29M40 6Q60 15 60 29M40 6v25\" fill=\"none\" stroke=\"#ad7446\" stroke-width=\"2\"/>", "basket": "<path d=\"M19 35Q19 3 40 8Q61 3 61 35\" fill=\"none\" stroke=\"#9b7143\" stroke-width=\"6\"/><path d=\"M9 34h62l-8 35H17z\" fill=\"#c89458\"/><path d=\"M13 43h54M15 53h50M17 62h46M26 36v31M39 36v32M52 36v31\" fill=\"none\" stroke=\"#94683e\" stroke-width=\"2\"/>", "duck": "<ellipse cx=\"38\" cy=\"47\" rx=\"27\" ry=\"16\" fill=\"#f4c951\"/><circle cx=\"54\" cy=\"29\" r=\"14\" fill=\"#ffe078\"/><path d=\"M65 28l12 5-12 5\" fill=\"#db8750\"/><path d=\"M20 45q16-13 27 3-16 12-27-3\" fill=\"#e5ad42\"/><circle cx=\"57\" cy=\"26\" r=\"2.4\" fill=\"#3b3226\"/>", "seaweed": "<g fill=\"#679b75\" stroke=\"#3f715e\"><path d=\"M39 74Q9 49 17 14Q42 37 39 74Z\"/><path d=\"M40 74Q31 25 49 5Q61 38 40 74Z\"/><path d=\"M40 74Q58 49 70 27Q77 59 40 74Z\"/></g>", "coral": "<g stroke=\"#db8d83\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M40 70V14M40 49L19 34V19M40 39L61 27V9M40 60L66 48V37M40 57L15 48\"/></g>", "castle": "<path d=\"M15 73V33h13v12h24V33h13v40z\" fill=\"#bcc6be\"/><path d=\"M10 33l11-22 12 22M47 33l12-22 12 22\" fill=\"#819ca3\"/><path d=\"M33 73V57q7-13 14 0v16\" fill=\"#536b70\"/><path d=\"M19 42v11M59 42v11\" stroke=\"#60787e\" stroke-width=\"4\"/>", "treasure": "<rect x=\"10\" y=\"36\" width=\"60\" height=\"33\" rx=\"4\" fill=\"#a56c40\"/><path d=\"M10 38V28Q40 8 70 28v10z\" fill=\"#c79353\"/><path d=\"M20 21v48M60 21v48\" stroke=\"#e6be66\" stroke-width=\"6\"/><rect x=\"33\" y=\"35\" width=\"14\" height=\"13\" rx=\"2\" fill=\"#e9c978\"/>", "shell": "<path d=\"M40 69Q-1 47 9 22Q13 7 26 15Q40 1 52 15Q68 7 72 25Q79 47 40 69Z\" fill=\"#e3be9f\"/><path d=\"M40 64L13 25M40 64L26 16M40 64V12M40 64L53 16M40 64L69 25\" stroke=\"#b98575\" stroke-width=\"2\" fill=\"none\"/>", "bubbles": "<g fill=\"#a7dfe2\" fill-opacity=\".28\" stroke=\"#c8eae5\" stroke-width=\"2\"><circle cx=\"37\" cy=\"58\" r=\"13\"/><circle cx=\"53\" cy=\"28\" r=\"10\"/><circle cx=\"25\" cy=\"10\" r=\"6\"/></g>"};
function propArt(id){return `<svg viewBox="0 0 80 80" aria-hidden="true" stroke="#795c43" stroke-width="1.7" stroke-linejoin="round">${paintedProps[id]||''}</svg>`;}
function decorLayer(area){return decorations.filter(d=>d[1]===area&&s.decorations[d[0]]===true).map(d=>`<span class="decor-prop prop-${d[0]}" title="${d[2]}">${d[0]==='bubbles'?'<i></i><i></i><i></i><i></i>':propArt(d[0])}</span>`).join('');}
let decorTab='fishing';
function decorShop(){return `<section class="shop-section"><h3>Decor </h3><div class="decor-tabs">${btn('Fishing Spot','decor-tab','fishing',decorTab==='fishing')}${btn('Aquarium','decor-tab','tank',decorTab==='tank')}</div><div class="decor-preview ${decorTab==='tank'?'tank-preview':'shore-preview'}">${decorLayer(decorTab)}<small>Preview · ${decorTab==='tank'?'Aquarium':'Fishing Spot'}</small></div><div class="shop-grid">${decorations.filter(d=>d[1]===decorTab).map(d=>{const owned=Object.hasOwn(s.decorations,d[0]);return `<div class="shop-product"><div class="shop-art decor-art">${propArt(d[0])}</div><b>${d[2]}</b>${btn(owned?(s.decorations[d[0]]?'Hide':'Show'):'🪙 '+d[4],owned?'toggle-decor':'buy-decor',d[0],!owned&&s.coins<d[4])}</div>`}).join('')}</div></section>`;}
let selected=s.place,screen='home',panel='',phase='idle',holding=false,needle=.12,zone=.45,progress=0,target=null,clock=0,last=0,shiftAt=0,biteAt=0,muted=true,toastTimer, audio;
// Persistent personal bests, independent of bag or aquarium ownership.
function recordFish(item){
 const kg=Number(item.kg), id=Number(item.id);
 if(!species[id]?.canKeep)return {first:false,weight:false,length:false};
 const cm=Number(item.cm)||Math.round(12+kg*13);
 if(!Number.isInteger(id)||id<0||id>=species.length||!Number.isFinite(kg)||kg<=0||!Number.isFinite(cm)||cm<=0)return {first:false,weight:false,length:false};
 const old=s.records[id];
 const valid=old&&Number(old.kg)>0&&Number(old.cm)>0;
 if(!valid||kg>Number(old.kg)||(kg===Number(old.kg)&&cm>Number(old.cm))){
   s.records[id]={kg,cm};
   return {first:!valid,weight:!!valid&&kg>Number(old.kg),length:!!valid&&cm>Number(old.cm)};
 }
 return {first:false,weight:false,length:false};
}
s.newFish=Array.isArray(s.newFish)?[...new Set(s.newFish.filter(id=>s.seen.includes(id)))]:[];
s.records=s.records&&typeof s.records==='object'?s.records:{};
for(const item of [...s.bag,...s.tank]){if(canKeepCatch(item))recordFish(item);else{delete item.kg;delete item.cm;}}
for(const [id,rec] of Object.entries(s.records)){
 if(!species[id]?.canKeep||!rec||!Number.isFinite(Number(rec.kg))||Number(rec.kg)<=0||!Number.isFinite(Number(rec.cm))||Number(rec.cm)<=0)delete s.records[id];
 else s.records[id]={kg:Number(rec.kg),cm:Number(rec.cm)};
}
save();
function save(){try{localStorage.setItem('chill-fish-v1',JSON.stringify(s))}catch(e){}}
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2500)}
// Background music: shared daytime track and separate night track.
const bgmTracks = [new Audio('day.mp3'), new Audio('night.mp3')];
for (const track of bgmTracks) { track.loop=true; track.preload='none'; track.volume=.35; }
function syncBGM(){
 const active=s.time===2?1:0;
 bgmTracks.forEach((track,i)=>{
  if(muted || document.hidden || i!==active){track.pause();return;}
  if(track.paused)track.play().catch(()=>{});
 });
}
document.addEventListener('visibilitychange',syncBGM);
// Event SFX; reward sounds are mutually exclusive and never reveal rarity early.
const soundFX=Object.fromEntries(Object.entries({cast:.65,reel:.32,legendary:.72,new:.68,rare:.68}).map(([name,volume])=>{const a=new Audio('sfx/'+name+'.mp3');a.preload='auto';a.volume=volume;a.loop=name==='reel';return [name,a]}));
function stopSFX(name){const a=soundFX[name];a.pause();try{a.currentTime=0}catch(e){}}
function playSFX(name){if(muted||document.hidden)return;const a=soundFX[name];if(name==='reel'&&!a.paused)return;try{a.currentTime=0;a.play().catch(()=>{})}catch(e){}}
function stopAllSFX(){Object.keys(soundFX).forEach(stopSFX);reelSoundActive=false}
let reelSoundActive=false;
function syncReelSFX(){const active=!muted&&!document.hidden&&screen==='fishing'&&phase==='reeling'&&holding&&!panel;if(active===reelSoundActive)return;reelSoundActive=active;if(active)playSFX('reel');else stopSFX('reel')}
function rewardSFX(f,fresh){['legendary','rare','new'].forEach(stopSFX);if(f.r===3)playSFX('legendary');else if(f.r>=1)playSFX('rare');else if(fresh)playSFX('new');else tone(880)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAllSFX();else syncReelSFX()});

function renderSoundIcon(){const b=$('sound');b.setAttribute('aria-pressed',String(!muted));b.setAttribute('aria-label',muted?'Unmute sound':'Mute sound');b.title=muted?'Sound off':'Sound on';b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/>${muted?'<path d="m16 9 6 6m0-6-6 6"/>':'<path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>'}</svg>`;}
function tone(freq=440){if(muted)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume();let o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.045,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.35);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.36)}catch(e){}}
function updateNewBadge(){
 const has=s.newFish.length>0;
 document.querySelectorAll('[data-panel="collection"] #collectionNew, #progressNew, #fishProgressNew').forEach(el=>el.hidden=!has);
}

function applyTheme(index, locked=false){
 const theme=placeThemes[index]||placeThemes[0];
 const sceneTarget=screen==='home'?selected:s.place;
 const activeTheme=placeThemes[sceneTarget]||theme;
 $('scene').style.backgroundImage=activeTheme.scene;
 const period=['morning','evening','night'][s.time];const landscape=sceneTarget>=5?'sea':'lake';const artPath=`url(assets/art/${landscape}-${period}.webp)`; const game=$('game');game.dataset.period=period;game.dataset.region=sceneTarget;game.style.setProperty('--landscape',artPath);$('pondScene').style.filter='none';
 $('locationCard').style.backgroundImage=theme.card;
 $('locationCard').style.filter=locked?'saturate(.78) brightness(.76)':'none';
 $('locationCard').dataset.icon=theme.icon;
 $('locationCard').dataset.water=theme.water;
 $('locationCard').dataset.feature=theme.feature;
}
function triggerRegionSwap(){
 ['locationCard','scene'].forEach(id=>{const el=$(id);el.classList.remove('switching');void el.offsetWidth;el.classList.add('switching');});
}
function changeSelected(next){selected=(next+places.length)%places.length;triggerRegionSwap();render();}


function render(){
 syncBGM();
 $('homeLevel').innerHTML=levelHUD();$('fishLevel').innerHTML=levelHUD();
 const eventEntry=document.querySelector('.event-entry');
 eventEntry.classList.toggle('can-spin',s.shells>=spinCost);
 $('eventReady').textContent=s.shells>=spinCost?`${Math.floor(s.shells/spinCost)} spins`:'10 🐚';
 $('eventSub').textContent=s.exclusiveRod?'Coins & Bait':'Sea King Rod · 1%';
 $('avatarLv').textContent='LV '+s.level;document.querySelector('.mail-btn').classList.toggle('unread',!s.mailRead);$('autoFish').textContent=s.level<20?'🔒 Auto Fish':autoOn?'Auto: ON':'Auto Fish';$('wallet').innerHTML=`<span>🪙 ${fmt(s.coins)}</span><button class="shell-wallet" data-gems>💎 ${fmt(s.gems||0)}</button><button class="shell-wallet" data-shell-wheel>🐚 ${fmt(s.shells)} +</button>`;
 $('progress').innerHTML=`Collection: ${s.seen.length} / ${species.length} items <span class="new-badge" id="progressNew" hidden>NEW</span>`;
 $('fishProgress').innerHTML=`Collection: ${s.seen.length} / ${species.length} items <span class="new-badge" id="fishProgressNew" hidden>NEW</span>`;
 updateNewBadge();
 $('fishLocation').textContent=places[s.place];
 $('time').textContent=['☀ Morning','☁ Evening','☾ Night'][s.time];
 $('baitName').textContent=`🪱 ${baits[s.bait].name} (${s.stock[s.bait]})`;
 $('rodName').textContent='🎣 '+(activeSpecial()?.name||(s.useExclusive&&s.exclusiveRod?'Sea King Rod':rods[s.normalEquipped??s.rod]));
 $('bagCount').textContent=`(${s.bag.length})`;
 let locked=selected>=s.unlocked, theme=placeThemes[selected];
 $('locationCard').className='location-card';
 applyTheme(selected, locked);
 $('locationCard').innerHTML=`<div><span class="spot-icon">${theme.icon}</span>${locked?'🔒 ':''}${theme.name}<small>${theme.water}</small><small>${s.seen.filter(id=>species[id]?.p===selected).length}/300 items</small></div>`;
 $('dots').textContent=places.map((_,i)=>i===selected?'●':'○').join('');
 $('unlock').innerHTML=locked?`<button id="unlockBtn" ${selected!==s.unlocked?'disabled':''}>${selected===s.unlocked?'Unlock · '+fmt(costs[selected])+' coins':'Unlock previous spot'}</button>`:'';
 $('start').disabled=locked;
 $('start').innerHTML='<span class="play-icon">▶</span> FISH';
 $('fishingDecor').innerHTML=screen==='fishing'?decorLayer('fishing'):'';
 if($('unlockBtn'))$('unlockBtn').onclick=()=>{if(selected===s.unlocked&&spend(costs[selected])){s.unlocked++;save();render();toast('Spot unlocked!')}};
 save();
}

function spend(n){if(s.coins<n){toast('Not enough coins');return false}s.coins-=n;return true}
let zeroProgressTime=0;
function clearReelDanger(){zeroProgressTime=0;$('game').classList.remove('reel-danger');}
function reset(){clearReelDanger();stopSFX('reel');phase='idle';fx.reset();holding=false;target=null;progress=0;$('cast').classList.remove('holding');$('meterBox').classList.add('hidden');$('cast').textContent='CAST';$('status').textContent='Ready to fish'}
function go(where){autoOn=false;stopAllSFX();reset();screen=where;$('home').classList.toggle('hidden',where!=='home');$('fishing').classList.toggle('hidden',where!=='fishing');render()}
function chooseFish(){let w=weights.map((v,r)=>v*(r?1+rodPower()*.18+(s.bait===1?.65:0):1));const total=w.reduce((a,b)=>a+b,0),rareTotal=total-w[0],rareChance=Math.min(1,rareTotal/total+skill(2));w=w.map((v,r)=>r?v/rareTotal*rareChance:1-rareChance);let roll=Math.random()*w.reduce((a,b)=>a+b,0),r=0;while(r<3&&roll>=w[r])roll-=w[r++];let pool=species.filter(f=>f.p===s.place&&f.r===r&&(f.time===-1||f.time===s.time));if(!pool.length)pool=species.filter(f=>f.p===s.place&&(f.time===-1||f.time===s.time));let weighted=pool.map(f=>{let v=1+(s.bait===f.bait?2:0)+(s.bait===3&&f.time===2?3:0);if(baits[s.bait].match?.(f))v*=4;if(s.specialEquipped===4&&bigCreature(f)||s.specialEquipped===5&&!f.canKeep||s.specialEquipped===6&&!s.seen.includes(f.id))v*=3;return v});let x=Math.random()*weighted.reduce((a,b)=>a+b,0);let i=0;while(i<pool.length-1&&x>=weighted[i])x-=weighted[i++];return pool[i]}
function randomShiftDelay(){return (5000+Math.random()*3000)*areaDifficulty[s.place].shift;}
function moveZone(){const width=zoneWidth();let next=.04+Math.random()*(.92-width);if(Math.abs(next-zone)<.08)next=zone<.45?.88-width:.05;zone=clamp(next,.03,.97-width);$('zone').style.left=zone*100+'%';$('zone').style.width=width*100+'%'}
function cast(){if(phase==='idle'){if(s.stock[s.bait]<=0){toast('Out of bait!');open('bait');return}s.stock[s.bait]--;target=chooseFish();phase='waiting';biteAt=performance.now()+(2000+Math.random()*6000)*gearStats().wait;$('cast').textContent='WAIT...';$('status').textContent='Waiting for a bite...';['legendary','rare','new'].forEach(stopSFX);playSFX('cast');fx.cast();render()}else if(phase==='bite'){phase='reeling';clearReelDanger();needle=.15;progress=0;clock=performance.now();shiftAt=clock+randomShiftDelay();moveZone();$('meterBox').classList.remove('hidden');$('difficulty').textContent='Reeling...';$('status').textContent='Hold / release to stay in green';$('cast').textContent='HOLD';fx.hook();tone(520)}}
function press(e){if(autoOn){autoOn=false;$('autoFish').textContent='Auto Fish';}if(e.button!==undefined&&e.button!==0)return;e.preventDefault();if(phase==='idle'||phase==='bite'){cast();if(phase!=='reeling')return}if(phase==='reeling'){holding=true;$('cast').classList.add('holding');syncReelSFX();try{$('cast').setPointerCapture(e.pointerId)}catch(e){}}}
function release(){holding=false;syncReelSFX();$('cast').classList.remove('holding')}
$('cast').addEventListener('pointerdown',press);['pointerup','pointercancel','lostpointercapture'].forEach(e=>$('cast').addEventListener(e,release));window.addEventListener('pointerup',release);window.addEventListener('blur',release);window.addEventListener('keydown',e=>{if(e.code==='Space'&&screen==='fishing'&&!panel&&!e.repeat){e.preventDefault();if(phase==='reeling'){holding=true;$('cast').classList.add('holding');syncReelSFX()}else cast()}});window.addEventListener('keyup',e=>{if(e.code==='Space')release()});
function tick(now){autoTick(now);let dt=Math.min(.05,(now-last)/1000||0);last=now;if(!panel&&screen==='fishing'){if(phase==='waiting'&&now>=biteAt){phase='bite';$('cast').textContent='REEL!';$('status').textContent='Fish on!';tone(660);fx.bite()}if(phase==='reeling'){if(now>=shiftAt){moveZone();shiftAt=now+randomShiftDelay();tone(360);fx.shift()}needle=clamp(needle+(holding?riseSpeeds[target.r]:-fallSpeeds[target.r])*dt*gearStats().sensitivity*areaDifficulty[s.place].motion,0,1);const inside=needle>=zone&&needle<=zone+zoneWidth();fx.reel(inside,dt);progress=clamp(progress+(inside?dt/durations[target.r]*gearStats().speed/areaDifficulty[s.place].motion:-dt*.055*areaDifficulty[s.place].drain),0,1);$('needle').style.left=needle*100+'%';$('reel').style.width=progress*100+'%';$('percent').textContent=(progress>0?Math.max(1,Math.floor(progress*100)):0)+'%';if(progress===0){zeroProgressTime+=dt;$('game').classList.add('reel-danger');$('reelFeedback').textContent='About to escape!';if(zeroProgressTime>=3-1e-9){release();reset();$('status').textContent='Escaped!';toast('Fish escaped');tone(180);render();}}else{clearReelDanger();if(progress>=1){phase='landing';release();fx.land(target)}}}}syncReelSFX();fx.frame(now,dt);requestAnimationFrame(tick)}
function creatureType(name=''){
 if(/Rùa|Ba ba/i.test(name))return 'turtle';
 if(/Lươn|Moray|chình/i.test(name))return 'eel';
 if(/Cá đuối|Manta/i.test(name))return 'ray';
 if(/Sứa/i.test(name))return 'jelly';
 if(/Cá mập|nhám/i.test(name))return 'shark';
 if(/Bạch tuộc/i.test(name))return 'octopus';
 if(/Mực/i.test(name))return 'squid';
 if(/Cua/i.test(name))return 'crab';
 if(/Tôm/i.test(name))return 'shrimp';
 if(/Ốc/i.test(name))return 'snail';
 if(/Rắn/i.test(name))return 'snake';
 return 'fish';
}
function creatureSVG(type,c,seed=0){
 const s=seed%5;
 const defs=`<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#ffffff22"/></linearGradient></defs>`;
 if(type==='turtle')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<ellipse cx="56" cy="36" rx="26" ry="18" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><ellipse cx="56" cy="36" rx="17" ry="11" fill="none" stroke="#ffffff75" stroke-width="2"/><circle cx="26" cy="34" r="8" fill="${c}" stroke="#526b5d" stroke-width="2"/><path d="M42 22 l-12 -8 l4 12 M73 22 l12 -8 l-4 12 M43 49 l-11 8 l5 -12 M73 49 l11 8 l-5 -12" fill="${c}" stroke="#526b5d" stroke-width="2"/><path d="M83 35 l16 -3 l0 6 z" fill="${c}" stroke="#526b5d" stroke-width="2"/><circle cx="24" cy="32" r="2.2" fill="#2c2923"/></svg>`;
 if(type==='eel' || type==='snake')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<path d="M14 ${36+s} C 28 ${18+s}, 46 ${54-s}, 64 35 S 94 ${19+s}, 108 ${35+s}" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/><path d="M14 ${36+s} C 28 ${18+s}, 46 ${54-s}, 64 35 S 94 ${19+s}, 108 ${35+s}" fill="none" stroke="#526b5d" stroke-width="2.2" stroke-linecap="round"/><circle cx="17" cy="34" r="5" fill="${c}" stroke="#526b5d" stroke-width="2"/><circle cx="15" cy="33" r="1.8" fill="#2c2923"/></svg>`;
 if(type==='ray')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<path d="M17 35 C 34 14, 58 11, 78 35 C 58 58, 34 56, 17 35 Z" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><path d="M58 34 C 76 40, 95 49, 108 58" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M58 34 C 76 40, 95 49, 108 58" fill="none" stroke="#526b5d" stroke-width="1.8" stroke-linecap="round"/><circle cx="33" cy="31" r="2" fill="#2c2923"/><circle cx="46" cy="31" r="2" fill="#2c2923"/></svg>`;
 if(type==='jelly')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<path d="M28 36 C 28 20, 40 10, 58 10 C 76 10, 88 20, 88 36 L 28 36 Z" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><path d="M34 36 C 34 44, 40 47, 46 44 C 52 48, 58 48, 64 44 C 70 48, 76 48, 82 44" fill="none" stroke="#526b5d" stroke-width="2"/><path d="M39 44 Q 34 55 38 62 M50 44 Q 48 56 52 64 M61 44 Q 61 55 63 62 M72 44 Q 74 56 72 64" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="27" r="2.1" fill="#2c2923"/><circle cx="67" cy="27" r="2.1" fill="#2c2923"/></svg>`;
 if(type==='shark')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<path d="M20 38 C 33 18, 70 17, 92 31 L 108 24 L 101 35 L 108 47 L 92 40 C 69 56, 34 53, 20 38 Z" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><path d="M53 22 L 63 8 L 72 24 Z" fill="${c}" stroke="#526b5d" stroke-width="2"/><path d="M66 40 L 80 51 L 61 47 Z" fill="${c}" stroke="#526b5d" stroke-width="2"/><circle cx="34" cy="31" r="2.6" fill="#fff9e4"/><circle cx="34" cy="31" r="1.5" fill="#2c2923"/><path d="M22 39 Q 31 45 39 40" fill="none" stroke="#526b5d"/></svg>`;
 if(type==='octopus')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<path d="M30 32 C 30 17, 43 10, 58 10 C 73 10, 86 17, 86 32 C 86 45, 73 51, 58 51 C 43 51, 30 45, 30 32 Z" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><path d="M38 48 Q 31 53 32 61 M47 49 Q 43 56 45 62 M57 50 Q 57 57 56 63 M67 49 Q 69 56 69 62 M76 47 Q 82 53 80 61" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="49" cy="28" r="3" fill="#fff9e4"/><circle cx="67" cy="28" r="3" fill="#fff9e4"/><circle cx="49" cy="28" r="1.5" fill="#2c2923"/><circle cx="67" cy="28" r="1.5" fill="#2c2923"/></svg>`;
 if(type==='squid')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<path d="M57 10 C 74 16, 79 33, 74 44 C 69 56, 47 56, 42 44 C 37 33, 42 16, 57 10 Z" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><path d="M45 46 Q 41 57 42 63 M52 47 Q 50 58 50 64 M59 47 Q 60 59 59 64 M66 46 Q 70 57 68 63" fill="none" stroke="${c}" stroke-width="3.7" stroke-linecap="round"/><path d="M46 16 L 38 8 M68 16 L 76 8" fill="none" stroke="#526b5d" stroke-width="2" stroke-linecap="round"/><circle cx="52" cy="28" r="2.2" fill="#2c2923"/><circle cx="62" cy="28" r="2.2" fill="#2c2923"/></svg>`;
 if(type==='crab')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<ellipse cx="58" cy="37" rx="23" ry="15" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><path d="M35 31 L 22 24 L 17 30 M35 43 L 22 50 L 17 44 M81 31 L 94 24 L 99 30 M81 43 L 94 50 L 99 44" fill="none" stroke="#526b5d" stroke-width="3" stroke-linecap="round"/><path d="M37 28 L 28 19 L 22 24 M79 28 L 88 19 L 94 24" fill="none" stroke="#526b5d" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="28" r="2.4" fill="#fff"/><circle cx="67" cy="28" r="2.4" fill="#fff"/><circle cx="48" cy="28" r="1.4" fill="#2c2923"/><circle cx="67" cy="28" r="1.4" fill="#2c2923"/></svg>`;
 if(type==='shrimp')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<path d="M24 42 C 27 25, 46 18, 61 24 C 72 28, 80 39, 76 49 C 68 59, 46 58, 34 52" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M24 42 C 27 25, 46 18, 61 24 C 72 28, 80 39, 76 49 C 68 59, 46 58, 34 52" fill="none" stroke="#526b5d" stroke-width="2" stroke-linecap="round"/><path d="M77 42 L 103 34 M78 47 L 104 48" fill="none" stroke="#526b5d" stroke-width="2" stroke-linecap="round"/><circle cx="28" cy="38" r="2" fill="#2c2923"/></svg>`;
 if(type==='snail')return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<circle cx="46" cy="38" r="18" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><path d="M44 31 c8 -6 16 3 12 10 c-2 5 -8 7 -12 4 c-5 -3 -5 -10 0 -14" fill="none" stroke="#ffffff88" stroke-width="2"/><path d="M58 44 H 91 Q 100 44 102 37 Q 100 28 91 28 H 67" fill="${c}" stroke="#526b5d" stroke-width="2"/><path d="M90 28 L 96 20 M84 28 L 87 19" fill="none" stroke="#526b5d" stroke-width="2"/><circle cx="95" cy="20" r="1.7" fill="#2c2923"/><circle cx="88" cy="19" r="1.7" fill="#2c2923"/></svg>`;
 return `<svg viewBox="0 0 120 70" aria-hidden="true">${defs}<path d="M86 35 L114 ${12+s*3} L110 ${57-s*2} Z" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><ellipse cx="53" cy="35" rx="39" ry="${19+s}" fill="url(#g)" stroke="#526b5d" stroke-width="2"/><path d="M47 17 Q64 0 73 18 M46 52 Q62 68 70 51" fill="${c}" stroke="#526b5d" stroke-width="2"/><path d="M53 22 Q63 35 53 48 M68 23 Q78 35 68 47" fill="none" stroke="#fff" opacity=".5" stroke-width="3"/><circle cx="28" cy="30" r="5" fill="#fff9e4"/><circle cx="27" cy="30" r="2.5" fill="#40382c"/><path d="M15 39 Q22 43 28 39" fill="none" stroke="#526b5d"/></svg>`;
}
function fishArt(f){if(!f.canKeep)return `<span class="object-art" role="img" aria-label="${displayName(f)}">${objectIcon(f.name)}</span>`;let c=colors[f.r];return creatureSVG(creatureType(f.name),c,f.id)}

function drawCreatureCanvas(ctx,type,c){
 ctx.strokeStyle='#506e61';ctx.lineWidth=2;ctx.fillStyle=c;
 if(type==='turtle'){
   ctx.beginPath();ctx.ellipse(0,0,20,14,0,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.beginPath();ctx.arc(-24,-2,7,0,Math.PI*2);ctx.fill();ctx.stroke();
   [[-8,-13], [10,-13], [-8,13], [10,13]].forEach(([x,y])=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(x<0?-9:9),y+(y<0?-6:6));ctx.lineTo(x+(x<0?-5:5),y);ctx.closePath();ctx.fill();ctx.stroke();});
   ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(31,-4);ctx.lineTo(31,4);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-26,-4,2.2,0,Math.PI*2);ctx.fill();ctx.fillStyle='#2c2923';ctx.beginPath();ctx.arc(-26,-4,1.2,0,Math.PI*2);ctx.fill();return;
 }
 if(type==='eel' || type==='snake'){
   ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-33,2);ctx.bezierCurveTo(-18,-12,-4,18,10,0);ctx.bezierCurveTo(22,-14,34,-3,43,5);ctx.strokeStyle=c;ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#506e61';ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.arc(-35,0,5,0,Math.PI*2);ctx.fill();ctx.stroke();return;
 }
 if(type==='ray'){
   ctx.beginPath();ctx.moveTo(-35,0);ctx.quadraticCurveTo(-10,-22,20,0);ctx.quadraticCurveTo(-10,22,-35,0);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(4,0);ctx.quadraticCurveTo(28,8,40,18);ctx.stroke();return;
 }
 if(type==='jelly'){
   ctx.beginPath();ctx.moveTo(-24,0);ctx.quadraticCurveTo(-24,-24,0,-24);ctx.quadraticCurveTo(24,-24,24,0);ctx.closePath();ctx.fill();ctx.stroke();for(let x of [-14,-5,4,13]){ctx.beginPath();ctx.moveTo(x,7);ctx.quadraticCurveTo(x-3,18,x,28);ctx.stroke();}return;
 }
 if(type==='shark'){
   ctx.beginPath();ctx.moveTo(-35,2);ctx.bezierCurveTo(-22,-16,12,-17,31,-5);ctx.lineTo(44,-12);ctx.lineTo(39,-1);ctx.lineTo(44,10);ctx.lineTo(30,4);ctx.bezierCurveTo(10,18,-21,17,-35,2);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.beginPath();ctx.moveTo(-2,-14);ctx.lineTo(6,-28);ctx.lineTo(14,-12);ctx.closePath();ctx.fill();ctx.stroke();return;
 }
 if(type==='octopus'){
   ctx.beginPath();ctx.arc(0,-2,22,0,Math.PI*2);ctx.fill();ctx.stroke();for(let x of [-17,-9,0,9,17]){ctx.beginPath();ctx.moveTo(x,16);ctx.quadraticCurveTo(x-4,26,x,36);ctx.stroke();}return;
 }
 if(type==='squid'){
   ctx.beginPath();ctx.moveTo(0,-25);ctx.quadraticCurveTo(18,-17,18,2);ctx.quadraticCurveTo(18,18,0,20);ctx.quadraticCurveTo(-18,18,-18,2);ctx.quadraticCurveTo(-18,-17,0,-25);ctx.closePath();ctx.fill();ctx.stroke();for(let x of [-9,-3,3,9]){ctx.beginPath();ctx.moveTo(x,18);ctx.quadraticCurveTo(x-2,28,x,36);ctx.stroke();}return;
 }
 if(type==='crab'){
   ctx.beginPath();ctx.ellipse(0,3,18,12,0,0,Math.PI*2);ctx.fill();ctx.stroke();for(let y of [-7,0,7]){ctx.beginPath();ctx.moveTo(-12,y);ctx.lineTo(-26,y-6);ctx.moveTo(12,y);ctx.lineTo(26,y-6);ctx.stroke();}ctx.beginPath();ctx.moveTo(-15,-5);ctx.lineTo(-26,-16);ctx.lineTo(-31,-11);ctx.moveTo(15,-5);ctx.lineTo(26,-16);ctx.lineTo(31,-11);ctx.stroke();return;
 }
 if(type==='shrimp'){
   ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-30,9);ctx.bezierCurveTo(-28,-12,-7,-16,10,-8);ctx.bezierCurveTo(22,-3,26,8,18,16);ctx.bezierCurveTo(9,23,-12,21,-21,15);ctx.strokeStyle=c;ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#506e61';ctx.stroke();ctx.beginPath();ctx.moveTo(18,10);ctx.lineTo(38,4);ctx.moveTo(20,16);ctx.lineTo(40,18);ctx.stroke();return;
 }
 if(type==='snail'){
   ctx.beginPath();ctx.arc(-9,4,14,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,8);ctx.lineTo(35,8);ctx.quadraticCurveTo(44,8,44,0);ctx.quadraticCurveTo(44,-7,35,-7);ctx.lineTo(9,-7);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(28,-8);ctx.lineTo(31,-16);ctx.moveTo(35,-8);ctx.lineTo(39,-17);ctx.stroke();return;
 }
 // default fish
 ctx.beginPath();ctx.moveTo(28,0);ctx.lineTo(46,-14);ctx.lineTo(46,14);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(-4,0,28,15,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-8,-15);ctx.quadraticCurveTo(4,-28,16,-14);ctx.moveTo(-10,15);ctx.quadraticCurveTo(2,28,14,15);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-22,-4,3,0,Math.PI*2);ctx.fill();ctx.fillStyle='#2c2923';ctx.beginPath();ctx.arc(-22,-4,1.4,0,Math.PI*2);ctx.fill();
}

function catchFish(){let f=target, fresh=!s.seen.includes(f.id),kg=+( (.12+Math.random()*1.8)*(1+f.r*1.4)*(s.bait===2?1.4:1)*gearStats().kg).toFixed(2),value=Math.round((12+kg*13)*[1,2,4,9][f.r]),item={id:f.id,key:Date.now()+'-'+Math.random().toString(36).slice(2),kg,cm:Math.round(12+kg*13),value};if(!f.canKeep){item.value=Math.round((12+1.02*(1+f.r*1.4)*13)*[1,2,4,9][f.r]);delete item.kg;delete item.cm;}const best=recordFish(item);s.bag.push(item);const doubled=f.canKeep&&Math.random()<skill(1);if(doubled)s.bag.push({...item,key:item.key+"-double"});const xpResult=gainXP(f);autoAt=0;if(f.canKeep){dayState().catches++;if(f.r>0)dayState().rare++;}if(fresh){s.seen.push(f.id);s.newFish.push(f.id);s.shells+=f.r+1;s.coins+=10*(f.r+1);s.dupes=0}else s.dupes++;save();reset();render();rewardSFX(f,fresh);panel='catch';fx.reward(f,fresh);$('modalTitle').textContent=f.canKeep?'Catch!':'Item Found!';$('modalBody').innerHTML=`<div class="catch rarity-${f.r}">${catchXPHTML(xpResult)}<div class="reward-art">${fishArt(f)}</div><h3>${displayName(f)}</h3><b style="color:${colors[f.r]}">${rar[f.r]} ${fresh?'· NEW!':''}</b><p>${f.canKeep?`${kg} kg · ${item.cm} cm · `:''}${fmt(sellValue(item))} coins ${doubled?'· DOUBLE CATCH! ×2':''}</p>${best.weight||best.length?`<div class="record-banner">NEW RECORD!<small>${[best.weight?'Weight':'',best.length?'Length':''].filter(Boolean).join(' · ')}</small></div>`:best.first?'<div class="record-banner first-record">First Record</div>':''}${fresh?`<p>Discovery bonus: ${10*(f.r+1)} coins + ${f.r+1} shells</p>`:''}<button class="gold" data-act="close">CONTINUE</button></div>`;$('modal').classList.remove('hidden');animateXP(xpResult)}
let resetCode='';
const titles={daily:'Daily',quests:'Quests',events:'Events',rewards:'Rewards',mail:'Mail',gems:'Gems',skills:'Skill Tree',gacha:'Lucky Wheel',settings:'Settings',resetConfirm:'Reset Game',collection:'Collection',rods:'Rods',shop:'Shop',aquarium:'Aquarium',bait:'Bait',bag:'Bag'};let filter={p:'all',r:'all',missing:false,page:0};
function open(name){if(phase!=='idle'){toast('Finish fishing first');return}panel=name;$('modalTitle').textContent=titles[name];$('modal').classList.remove('hidden');draw()}
function close(){stopAquarium();resetCode='';panel='';$('modal').classList.add('hidden');render()}
function item(title,desc,buttons){return `<div class="item"><div><b>${title}</b><small>${desc}</small></div><div class="actions">${buttons}</div></div>`}
function btn(label,act,id='',disabled=false){return `<button data-act="${act}" data-id="${id}" ${disabled?'disabled':''}>${label}</button>`}
function shopHTML(){
 const icons=['🪱','🌿','🐟','🌙'];
 const total=s.bag.reduce((v,f)=>v+sellValue(f),0);
 return `<div class="shop-wallet"><span>🪙 <b>${fmt(s.coins)}</b> coins</span><small>SHOP</small></div><section class="shop-section"><h3>Bait <small>10 / pack</small></h3><div class="shop-grid">${baits.map((b,i)=>`<div class="shop-product"><div class="shop-art bait-art-${i}">${b.icon||icons[i]}</div><b>${b.name}</b><small>${b.desc}</small><small>Owned: ${fmt(s.stock[i])}</small><button class="shop-price" data-act="buybait" data-id="${i}" ${s.coins<b.cost?'disabled':''}>🪙 ${fmt(b.cost)}</button></div>`).join('')}</div>${s.coins<baits[0].cost&&!s.stock.some(x=>x>0)?btn('Free Bait ×5','rescue'):''}</section>${decorShop()}<section class="shop-section"><h3>Sell</h3><div class="shop-decor"><span class="shop-decor-art">🐟</span><div><b>${s.bag.length} items</b><small>Value: ${fmt(total)} coins</small></div>${btn('Sell Catch','panel','bag')}</div></section>`;
}
function draw(){stopAquarium();let html='',viewedNew=[];
if(panel==='skills')html=skillHTML();
if(['daily','quests','events','rewards','mail','gems'].includes(panel))html=extraHTML(panel);
if(panel==='settings')html=`<div class="settings-list"><a class="facebook-link" href="https://www.facebook.com/angongquan.234564" target="_blank" rel="noopener noreferrer"><b class="fb-icon">f</b><span><strong>Facebook</strong></span><span aria-hidden="true">↗</span></a><div class="reset-section"><h3>Save Data</h3><p>Reset your progress.</p><button class="danger" data-act="request-reset">Reset Game</button></div></div>`;
if(panel==='resetConfirm')html=`<div class="reset-section"><h3>Reset game?</h3><p>All progress will be permanently deleted.</p><label for="resetInput">Enter the code to confirm.</label><div class="reset-code">${resetCode}</div><input id="resetInput" type="text" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="0000" aria-describedby="resetError"><p id="resetError" role="status"></p><div class="reset-actions"><button data-act="cancel-reset">Cancel</button><button class="danger" data-act="confirm-reset" id="confirmReset" disabled>Reset</button></div></div>`;
if(panel==='collection'){let list=species.filter(f=>(filter.p==='all'||f.p===+filter.p)&&(filter.r==='all'||f.r===+filter.r)&&(!filter.missing||!s.seen.includes(f.id)));let pages=Math.max(1,Math.ceil(list.length/30));filter.page=clamp(filter.page,0,pages-1);html=`<div class="collection-summary"><small>COLLECTION</small><strong>${s.seen.length} <small>/ ${species.length} items</small></strong><div class="collection-track"><i style="width:${s.seen.length/species.length*100}%"></i></div></div><div class="filters"><select id="filterP"><option value="all">All Spots</option>${places.map((p,i)=>`<option value="${i}" ${filter.p==i?'selected':''}>${p}</option>`).join('')}</select><select id="filterR"><option value="all">All Rarities</option>${rar.map((r,i)=>`<option value="${i}" ${filter.r==i?'selected':''}>${r}</option>`).join('')}</select><label><input type="checkbox" id="missing" ${filter.missing?'checked':''}> Missing</label></div><div class="fish-grid">${list.slice(filter.page*30,filter.page*30+30).map(f=>{let known=s.seen.includes(f.id),isNew=known&&s.newFish.includes(f.id);if(isNew)viewedNew.push(f.id);return `<div class="fish-tile tier-${f.r} ${known?'':'unknown'}">${isNew?'<span class="new-badge tile-new">NEW</span>':''}${known?fishArt(f):'<div style="font-size:30px">?</div>'}<b>${known?displayName(f):'Undiscovered'}</b><div style="color:${colors[f.r]}">${rar[f.r]}</div><small>${places[f.p]} · ${f.time<0?'Anytime':times[f.time]}</small>${known&&f.canKeep?`<div class="fish-record"><small>PERSONAL BEST</small><span>Weight <b>${s.records[f.id]?s.records[f.id].kg.toFixed(2)+' kg':'—'}</b></span><span>Length <b>${s.records[f.id]?s.records[f.id].cm+' cm':'—'}</b></span>${!s.records[f.id]?'<small>No record yet</small>':''}</div>`:known&&!f.canKeep?'<small>Sell only</small>':''}</div>`}).join('')}</div><div class="actions">${btn('‹','page',-1,filter.page===0)}<span>${filter.page+1}/${pages}</span>${btn('›','page',1,filter.page===pages-1)}</div>`}
if(panel==='rods')html=`<h3>Standard</h3>`+rods.map((r,i)=>item(r,`Zone +${normalControl[i]}% · Reel +${i*12}% · Wait −${i*8}% · Rare weight +${i*18}%`,i<=s.rod?btn(!s.useExclusive&&s.specialEquipped===null&&(s.normalEquipped??s.rod)===i?'Equipped':'Equip','equiprod',i,!s.useExclusive&&s.specialEquipped===null&&(s.normalEquipped??s.rod)===i):btn(fmt(rodCosts[i])+' coins','rod',i,i!==s.rod+1))).join('')+'<h3>Specialized</h3>'+specialRods.map((r,i)=>item(r.icon+' '+r.name,r.desc+` · Zone +${specialControl[i]}%${i<3?' (+25% at matching time)':i===7?' (+55% at sea)':''}`,s.specialOwned.includes(i)?btn(s.specialEquipped===i?'Equipped':'Equip','equipspecial',i,s.specialEquipped===i):btn(fmt(r.cost)+' coins','buyspecial',i))).join('')+'<h3>Exclusive</h3>'+item('Sea King Rod','Wheel exclusive · Reel +60% · Zone +110%',s.exclusiveRod?btn(s.useExclusive?'Equipped':'Equip','exclusive','',s.useExclusive):btn('Lucky Wheel','panel','gacha'));
if(panel==='bait')html=baits.map((b,i)=>item(b.name,`${b.desc} · Stock: ${s.stock[i]}`,btn(s.bait===i?'Equipped':'Equip','equip',i,s.bait===i||!s.stock[i])+btn('Buy '+b.cost+' coins','buybait',i))).join('')+btn('Free Bait ×5','rescue','',s.coins>=baits[0].cost||s.stock.some(x=>x>0));
if(panel==='bag')html=`<p>${s.bag.length} items · Total: ${fmt(s.bag.reduce((n,f)=>n+sellValue(f),0))} coins</p>${btn('Sell All','sellall','',!s.bag.length)}${s.bag.map(f=>item(displayName(species[f.id]),`${canKeepCatch(f)?f.kg+' kg · ':'Item · '}${rar[species[f.id].r]}`,btn('Sell '+fmt(sellValue(f)),'sell',f.key)+(canKeepCatch(f)?btn('Keep','keep',f.key):'<small>Sell only</small>'))).join('')||'<p>Bag empty</p>'}`;
if(panel==='aquarium')html=`<div class="aquarium-view" id="aquariumView"><div class="aquarium-light"></div><div class="aquarium-bed">🪨　　🪨</div><div class="tank-decor-layer">${decorLayer('tank')}</div><div class="aquarium-count">${s.tank.length} / ${s.capacity} kept</div>${s.tank.length?'':'<div class="aquarium-empty">Aquarium empty<br><small>Add fish from your bag.</small></div>'}</div><div class="aquarium-controls">${btn('Expand +4 · '+(s.capacity*160)+' coins','expand')}${btn('Bag','panel','bag')}</div><h3>Residents</h3>${s.tank.map(f=>item(displayName(species[f.id]),`${f.kg} kg · ${f.cm||'—'} cm`,btn('Return','return',f.key))).join('')}`;
if(panel==='gacha')html=gachaHTML();

if(panel==='shop')html=shopHTML();
$('modal').dataset.panel=panel;$('modalBody').innerHTML=html;if(panel==='aquarium')startAquarium();if(panel==='collection'&&viewedNew.length){s.newFish=s.newFish.filter(id=>!viewedNew.includes(id));save();updateNewBadge();}if(panel==='resetConfirm'){$('resetInput').oninput=()=>{const el=$('resetInput');el.value=el.value.replace(/[^0-9]/g,'').slice(0,4);$('confirmReset').disabled=el.value!==resetCode;$('resetError').textContent=el.value.length===4&&el.value!==resetCode?'Incorrect code':'';};}if(panel==='collection'){['filterP','filterR','missing'].forEach(id=>$(id).onchange=()=>{filter={p:$('filterP').value,r:$('filterR').value,missing:$('missing').checked,page:0};draw()})}}
$('modalBody').onclick=e=>{let b=e.target.closest('button[data-act]');if(!b)return;let a=b.dataset.act,id=b.dataset.id,n=+id;if(['dailyclaim','questclaim','milestone','exchange','readmail'].includes(a)){extraAction(a,id);render();draw();return}if(a==='request-reset'){if(panel!=='settings')return;resetCode=String(1000+Math.floor(Math.random()*9000));open('resetConfirm');return}if(a==='cancel-reset'){resetCode='';open('settings');return}if(a==='confirm-reset'){if(panel!=='resetConfirm'||!resetCode||$('resetInput')?.value!==resetCode)return;try{localStorage.removeItem('chill-fish-v1');localStorage.setItem('chill-fish-v1',JSON.stringify(initial()));}catch(e){$('resetError').textContent='Could not save. Try again.';return}s=initial();selected=0;filter={p:'all',r:'all',missing:false,page:0};resetCode='';close();go('home');toast('Game reset');return}if(a==='close'){close();return}if(a==='panel'){open(id);return}if(a==='spin'){spinWheel();return}if(a==='skill'&&panel==='skills'&&skillDefs[n]&&s.skillPoints>0&&s.skills[n]<MAX_SKILL_RANK){s.skillPoints--;s.skills[n]++;}if(a==='exclusive'&&s.exclusiveRod){s.useExclusive=true;s.specialEquipped=null}if(a==='equiprod'&&n>=0&&n<=s.rod){s.normalEquipped=n;s.specialEquipped=null;s.useExclusive=false}if(a==='buyspecial'&&specialRods[n]&&!s.specialOwned.includes(n)&&spend(specialRods[n].cost)){s.specialOwned.push(n);s.specialEquipped=n;s.useExclusive=false}if(a==='equipspecial'&&s.specialOwned.includes(n)){s.specialEquipped=n;s.useExclusive=false}if(a==='normalrod'){s.useExclusive=false;s.specialEquipped=null;}if(a==='page')filter.page+=n;if(a==='rod'&&n===s.rod+1&&spend(rodCosts[n])){s.rod=n;s.normalEquipped=n;s.specialEquipped=null;s.useExclusive=false}if(a==='equip'&&s.stock[n])s.bait=n;if(a==='buybait'&&spend(baits[n].cost))s.stock[n]+=10;if(a==='rescue'&&s.coins<baits[0].cost&&!s.stock.some(x=>x>0)){s.stock[0]=5;s.bait=0}if(a==='sellall'){s.coins+=s.bag.reduce((v,f)=>v+sellValue(f),0);s.bag=[]}if(['sell','keep','return'].includes(a)){let src=a==='return'?s.tank:s.bag,idx=src.findIndex(f=>f.key===id);if(idx>=0){if(a==='keep'&&!canKeepCatch(src[idx])){toast('Sell only');return}if(a==='keep'&&s.tank.length>=s.capacity){toast('Aquarium full');return}let [f]=src.splice(idx,1);if(a==='sell')s.coins+=sellValue(f);if(a==='keep')s.tank.push(f);if(a==='return')s.bag.push(f)}}if(a==='expand'&&spend(s.capacity*160))s.capacity+=4;if(a==='unlock'&&n===s.unlocked&&spend(costs[n]))s.unlocked++;if(a==='decor-tab'){decorTab=id==='tank'?'tank':'fishing';}if(a==='buy-decor'){const d=decorations.find(x=>x[0]===id);if(d&&!Object.hasOwn(s.decorations,id)&&spend(d[4])){s.decorations[id]=true;toast('Purchased: '+d[2]);}}if(a==='toggle-decor'&&Object.hasOwn(s.decorations,id)){s.decorations[id]=!s.decorations[id];}render();draw()};
$('prev').onclick=()=>changeSelected(selected-1);$('next').onclick=()=>changeSelected(selected+1);let swipeX=0;$('locationCard').addEventListener('touchstart',e=>swipeX=e.touches[0].clientX,{passive:true});$('locationCard').addEventListener('touchend',e=>{let d=e.changedTouches[0].clientX-swipeX;if(Math.abs(d)>30){changeSelected(selected+(d<0?1:-1))}},{passive:true});$('start').onclick=()=>{if(selected<s.unlocked){s.place=selected;go('fishing')}};$('back').onclick=()=>{if(phase!=='idle')toast('Cast cancelled');go('home')};$('time').onclick=()=>{if(phase!=='idle'){toast('Finish fishing first');return}s.time=(s.time+1)%3;render();toast(times[s.time])};$('sound').onclick=()=>{muted=!muted;renderSoundIcon();syncBGM();if(muted)stopAllSFX();else syncReelSFX();tone()};$('close').onclick=close;$('modal').onclick=e=>{if(e.target===$('modal'))close()};document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>open(b.dataset.panel));// Animated feedback layer. Simulation and save format remain unchanged.
const fx=(()=>{
 const canvas=$('waterFX'),ctx=canvas.getContext('2d'),game=$('game');let W=0,H=0,particles=[],rings=[],castAt=-1e6,hookAt=-1e6,landAt=0,landFish=null,insideLast=false,good=0,emit=0,lastBite=0,flashTimer=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function resize(){let b=game.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=b.width;H=b.height;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0)}new ResizeObserver(resize).observe(game);resize();
 const point=()=>({x:W*.71,y:H*.49});
 function ring(x,y,n=1){for(let i=0;i<n;i++)rings.push({x,y,age:-i*.13,life:1.05});}
 function burst(x,y,n=12,color='#d9f8ed'){for(let i=0;i<n;i++){let a=Math.random()*Math.PI*2,v=20+Math.random()*85;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-45,age:0,life:.45+Math.random()*.55,color,size:1.5+Math.random()*3})}}
 function label(t,kind=''){const el=$('actionFX');el.textContent=t;el.className=kind;clearTimeout(flashTimer);flashTimer=setTimeout(()=>{el.textContent='';el.className=''},1050)}
 function state(){game.dataset.phase=phase;game.dataset.screen=screen;game.classList.toggle('on-target',insideLast&&phase==='reeling')}
 function reset(){landFish=null;insideLast=false;good=0;emit=0;game.classList.remove('zone-shift','on-target');$('reelFeedback').textContent='Find the zone';state()}
 function cast(){castAt=performance.now();good=0;lastBite=0;label('Casting...');state()}
 function bite(){let p=point();ring(p.x,p.y,4);burst(p.x,p.y,18);label('FISH ON!','alert');if(!muted)navigator.vibrate?.(35);state()}
 function hook(){hookAt=performance.now();let p=point();ring(p.x,p.y,2);burst(p.x,p.y,12);label('Stay in the zone');state()}
 function shift(){game.classList.remove('zone-shift');void game.offsetWidth;game.classList.add('zone-shift');label('Direction changed!','alert');setTimeout(()=>game.classList.remove('zone-shift'),500)}
 function reel(inside,dt){good=inside?good+dt:0;emit+=dt; if(inside!==insideLast){insideLast=inside;}if(emit>.35){emit=0;let p=point();ring(p.x,p.y);if(inside)burst(p.x,p.y,3,'#f9eab0')} $('reelFeedback').textContent=inside?(good>1.1?'Great!':'On target'):'Adjust';}
 function land(f){landFish=f;landAt=performance.now();let p=point();ring(p.x,p.y,4);burst(p.x,p.y,28);label('CAUGHT!','success');$('cast').textContent='CAUGHT!';$('status').textContent=f.canKeep?'Landing...':'Landing...';}
 function reward(f,fresh){let p=point();burst(p.x,p.y,fresh?36:18,colors[f.r]);}
 function frame(now,dt){state();ctx.clearRect(0,0,W,H);if(screen==='home'){rings=[];particles=[];return}let p=point(),t=now/1000,active=['waiting','bite','reeling','landing'].includes(phase);if(screen==='fishing'){let pull=phase==='reeling'?(holding?1:.35):phase==='bite'?.65:0;ctx.strokeStyle='#9f6a35';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(W*.324,H*.431);ctx.quadraticCurveTo(W*.414,H*(.315+pull*.035),W*.53,H*(.335+pull*.045));ctx.stroke();}if(active){let u=Math.min(1,(now-castAt)/550),x=p.x,y=p.y+Math.sin(t*3)*2;if(u<1){x=W*.35+(p.x-W*.35)*u;y=H*.44+(p.y-H*.44)*u-Math.sin(u*Math.PI)*H*.12;if(u>.94&&rings.length===0)ring(p.x,p.y,3)}if(phase==='bite'){y+=Math.sin(t*24)*7;if(now-lastBite>650){lastBite=now;ring(p.x,p.y,2);burst(p.x,p.y,5)}}if(phase==='reeling'){x+=Math.sin(t*(insideLast?5:9))*(insideLast?4:12);y+=Math.sin(t*12)*4}if(phase!=='landing'){ctx.strokeStyle='#f6ebd5cf';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(W*.53,H*(.335+(phase==='reeling'?(holding?1:.35):phase==='bite'?.65:0)*.045));ctx.quadraticCurveTo(x-10,y-45,x,y);ctx.stroke();ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*5)*.12);ctx.fillStyle='#f8eee0';ctx.beginPath();ctx.ellipse(0,0,7,10,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#d66e51';ctx.beginPath();ctx.ellipse(0,3,7,6,0,0,Math.PI*2);ctx.fill();ctx.fillRect(-1,-15,2,8);ctx.restore()}}
 if(phase==='landing'&&landFish){let u=Math.min(1,(now-landAt)/850),x=p.x+(W*.39-p.x)*u,y=p.y-Math.sin(u*Math.PI)*H*.19-u*H*.06;ctx.save();ctx.translate(x,y);ctx.rotate(-.5+u*1.2);if(!landFish.canKeep){ctx.font='42px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(objectIcon(landFish.name),0,0);}else{ctx.scale(.8,.8);drawCreatureCanvas(ctx,creatureType(landFish.name),colors[landFish.r]);}ctx.restore();if(u>=1){landFish=null;catchFish()}}
 for(let r of rings){r.age+=dt;if(r.age<0)continue;let a=r.age/r.life;ctx.strokeStyle=`rgba(240,255,239,${Math.max(0,(1-a)*.75)})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(r.x,r.y,5+a*48,2+a*13,0,0,Math.PI*2);ctx.stroke()}rings=rings.filter(r=>r.age<r.life);
 for(let q of particles){q.age+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=140*dt;ctx.globalAlpha=Math.max(0,1-q.age/q.life);ctx.fillStyle=q.color;ctx.beginPath();ctx.arc(q.x,q.y,q.size,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;particles=particles.filter(q=>q.age<q.life);
 if(!reduced){for(let i=0;i<10;i++){let x=(i*97.3+t*(2+i%3))%W,y=H*(.18+(i*13%47)/100)+Math.sin(t+i)*7;ctx.globalAlpha=.15+.19*(1+Math.sin(t*1.4+i));ctx.fillStyle='#fff7b7';ctx.beginPath();ctx.arc(x,y,1+i%2,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1}}
 return {reset,cast,bite,hook,shift,reel,land,reward,frame};})();

function rodPower(){return activeSpecial()?0:s.exclusiveRod&&s.useExclusive?5:(s.normalEquipped??s.rod)}
let aquariumFrame=0;
function stopAquarium(){cancelAnimationFrame(aquariumFrame);aquariumFrame=0;}
function startAquarium(){
 const box=$('aquariumView');if(!box||!s.tank.length)return;
 const active=[];let next=0,lastTime=0;
 function spawn(initial=false){const choices=s.tank.filter(f=>canKeepCatch(f)&&!active.some(a=>a.key===f.key));if(!choices.length)return;const f=choices[Math.floor(Math.random()*choices.length)],dir=Math.random()<.5?1:-1,el=document.createElement('div');el.className='swimming-fish';el.innerHTML=fishArt(species[f.id]);el.style.width=(55+Math.min(45,Math.sqrt(f.kg||1)*10))+'px';box.appendChild(el);active.push({key:f.key,el,dir,x:initial?Math.random()*box.clientWidth:(dir===1?-110:box.clientWidth+110),y:35+Math.random()*Math.max(20,box.clientHeight-115),speed:20+Math.random()*25,offset:Math.random()*6});}
 for(let i=0;i<Math.min(5,s.tank.length);i++)spawn(true);
 function frame(t){if(panel!=='aquarium'||!box.isConnected){aquariumFrame=0;return}const dt=Math.min(.05,(t-lastTime)/1000||0);lastTime=t;if(!document.hidden){for(let i=active.length-1;i>=0;i--){const a=active[i];a.x+=a.dir*a.speed*dt;if(a.x>box.clientWidth+120||a.x<-120){a.el.remove();active.splice(i,1);continue}a.el.style.transform=`translate3d(${a.x}px,${a.y+Math.sin(t/850+a.offset)*6}px,0) scaleX(${-a.dir})`;}if(t>next&&active.length<Math.min(5,s.tank.length)){spawn();next=t+900+Math.random()*1000;}}aquariumFrame=requestAnimationFrame(frame)}aquariumFrame=requestAnimationFrame(frame);
}
const spinCost=10;
const prizes=[{label:'100 coins',w:12,coins:100},{label:'Try Again',w:10},{label:'10 Worms',w:10,bait:0,count:10},{label:'250 coins',w:8,coins:250},{label:'Try Again',w:10},{label:'10 Scented',w:8,bait:1,count:10},{label:'Sea King Rod',w:1,rod:true},{label:'Try Again',w:10},{label:'500 coins',w:5,coins:500},{label:'10 Minnows',w:8,bait:2,count:10},{label:'Try Again',w:10},{label:'10 Moon Bait',w:8,bait:3,count:10}];
let spinning=false;
function gachaHTML(){return `<div class="wheel-wallet">🐚 ${fmt(s.shells)} shells</div><div class="wheel-stage"><div class="wheel-pointer"></div><div id="prizeWheel" class="prize-wheel">${prizes.map((p,i)=>`<div class="wheel-label" style="--a:${i*30}deg"><span>${p.rod?'🎣':p.coins?'🪙':p.bait!==undefined?'🪱':'✦'}<small>${p.label}</small></span></div>`).join('')}<div class="wheel-hub">🐚</div></div></div><button class="gold spin-button" data-act="spin" ${spinning||s.shells<spinCost?'disabled':''}>SPIN · ${spinCost} 🐚</button><p id="spinResult" class="spin-result">${s.lastSpin||'Good luck!'}</p><p class="hint">Duplicate rod: 2,000 coins.</p><details><summary>Drop Rates</summary><div class="odds-grid">${prizes.map(p=>`<span>${p.label}</span><b>${p.w}%</b>`).join('')}</div></details>`}
function spinWheel(){if(spinning||panel!=='gacha'||s.shells<spinCost)return;let roll=Math.random()*100,i=0;while(i<prizes.length-1&&roll>=prizes[i].w)roll-=prizes[i++].w;const p=prizes[i];s.shells-=spinCost;let result=p.label;if(p.rod){if(s.exclusiveRod){s.coins+=2000;result='2,000 coins (duplicate)'}else{s.exclusiveRod=true;result='Sea King Rod unlocked!'}}else if(p.coins)s.coins+=p.coins;else if(p.bait!==undefined)s.stock[p.bait]+=p.count;s.lastSpin=result;save();spinning=true;render();const wheel=$('prizeWheel'),button=document.querySelector('.spin-button');button.disabled=true;$('spinResult').textContent='Spinning...';wheel.style.transition='none';wheel.style.transform='rotate(0deg)';void wheel.offsetWidth;wheel.style.transition='transform 3.4s cubic-bezier(.12,.7,.14,1)';wheel.style.transform=`rotate(${1800-i*30}deg)`;setTimeout(()=>{spinning=false;if(panel==='gacha'){const resultEl=$('spinResult');if(resultEl)resultEl.textContent=s.lastSpin;const b=document.querySelector('.spin-button');if(b)b.disabled=s.shells<spinCost;}},3500)}
let autoOn=false,autoAt=0;
function dayState(){const d=new Date(),key=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(!s.daily||s.daily.key!==key)s.daily={key,catches:0,rare:0,claims:[]};return s.daily;}
const quests=[['catch','Catch 10 fish','catches',10,150],['rare','Catch 3 Rare+ fish','rare',3,250],['more','Catch 25 fish','catches',25,350]];
function extraHTML(name){const d=dayState();if(name==='daily')return item('Daily Gift','100 coins · 1 gem',btn(d.claims.includes('gift')?'Claimed':'Claim','dailyclaim','gift',d.claims.includes('gift')));if(name==='quests')return quests.map(([id,label,k,n,reward])=>item(label,Math.min(d[k],n)+' / '+n+' · '+reward+' coins',btn(d.claims.includes(id)?'Claimed':'Claim','questclaim',id,d[k]<n||d.claims.includes(id)))).join('');if(name==='rewards')return [5,10,20,30,50,100].map(l=>item('Level '+l,(l*2)+' gems',btn(s.claimedMilestones.includes(l)?'Claimed':'Claim','milestone',l,s.level<l||s.claimedMilestones.includes(l)))).join('');if(name==='events')return item('Lucky Wheel','Sea King Rod · 1%',btn('Open','panel','gacha'))+item('Daily Fishing','Daily quests',btn('Open','panel','quests'));if(name==='gems')return item('Shell Exchange','5 gems → 10 shells',btn('Exchange','exchange','shells',s.gems<5));return item('Welcome, Angler!','Daily quests and level rewards are available.',btn(s.mailRead?'Read':'Mark as read','readmail','',s.mailRead));}
function extraAction(a,id){const d=dayState();if(a==='dailyclaim'&&!d.claims.includes('gift')){d.claims.push('gift');s.coins+=100;s.gems++;}if(a==='questclaim'){const q=quests.find(q=>q[0]===id);if(q&&d[q[2]]>=q[3]&&!d.claims.includes(id)){d.claims.push(id);s.coins+=q[4];}}if(a==='milestone'){const l=Number(id);if([5,10,20,30,50,100].includes(l)&&s.level>=l&&!s.claimedMilestones.includes(l)){s.claimedMilestones.push(l);s.gems+=l*2;}}if(a==='exchange'&&s.gems>=5){s.gems-=5;s.shells+=10;}if(a==='readmail')s.mailRead=true;save();}
function stepSpot(dir){if(phase!=='idle'){toast('Finish fishing first');return;}autoOn=false;selected=(s.place+dir+places.length)%places.length;if(selected>=s.unlocked){go('home');return;}s.place=selected;render();}
$('fishPrev').onclick=()=>stepSpot(-1);$('fishNext').onclick=()=>stepSpot(1);$('autoFish').onclick=()=>{if(s.level<20){toast('Unlocks at LV 20');return;}autoOn=!autoOn;autoAt=performance.now()+400;render();};
function autoTick(now){if(!autoOn||screen!=='fishing')return;if(panel==='catch'){if(!autoAt)autoAt=now+1400;if(now>=autoAt){close();autoAt=now+500;}return;}if(panel)return;if(phase==='idle'&&now>=autoAt){if(!s.stock[s.bait]){autoOn=false;render();return;}cast();autoAt=0;}else if(phase==='bite')cast();else if(phase==='reeling')holding=needle<zone+zoneWidth()*.5;}
$('wallet').addEventListener('click',e=>{if(e.target.closest('[data-shell-wheel]'))open('gacha');if(e.target.closest('[data-gems]'))open('gems')});go('fishing');requestAnimationFrame(tick);

// Prevent native mobile long-press menus without disabling scrolling.
for (const type of ['contextmenu', 'selectstart', 'dragstart', 'copy']) {
  document.addEventListener(type, event => {
    if (event.target.closest?.('#game') && !event.target.closest?.('input, textarea, [contenteditable="true"]')) event.preventDefault();
  });
}

renderSoundIcon();
