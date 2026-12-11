'use strict';
const $=id=>document.getElementById(id), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), fmt=n=>Math.round(n).toLocaleString('vi-VN');

const placeThemes=[
 {name:'Hồ nhỏ',icon:'🪷',water:'Nước ngọt',feature:'Yên ả · cỏ nước',scene:`radial-gradient(circle at 78% 16%,#fff4c2 0 10%,transparent 11%),linear-gradient(180deg,#92d6f3 0%,#dff4ff 35%,#8bd4d0 36%,#3e9ba1 100%),radial-gradient(circle at 18% 28%,#ffffff88 0 9%,transparent 10%),linear-gradient(0deg,#5c8f57 0 19%,transparent 20%),linear-gradient(0deg,#7fb870 0 8%,transparent 9%)`,card:`linear-gradient(180deg,#9edff3 0%,#c8f4ff 42%,#7ed3c9 43%,#2d9098 100%)`},
 {name:'Hồ lớn',icon:'🌤️',water:'Hồ rộng',feature:'Thoáng · nhiều đàn cá',scene:`radial-gradient(circle at 80% 14%,#ffe7b0 0 11%,transparent 12%),linear-gradient(180deg,#85caef 0%,#e8f8ff 42%,#77c1d1 43%,#2f8da6 100%),radial-gradient(circle at 70% 74%,#ffffff16 0 12%,transparent 13%),linear-gradient(0deg,#759c63 0 16%,transparent 17%),linear-gradient(0deg,#c3dfb8 0 4%,transparent 5%)`,card:`linear-gradient(180deg,#93d8f0 0%,#edf9ff 45%,#7cc7d8 46%,#317f9b 100%)`},
 {name:'Sông',icon:'🏞️',water:'Dòng chảy',feature:'Nước chảy · bãi đá',scene:`radial-gradient(circle at 82% 13%,#ffe8bb 0 10%,transparent 11%),linear-gradient(180deg,#9cdbf4 0%,#eef9ff 34%,#8dd5cb 35%,#2f8f9e 100%),linear-gradient(135deg,transparent 0 42%,#f4f8f4 43% 49%,transparent 50%),linear-gradient(225deg,transparent 0 42%,#f4f8f4 43% 49%,transparent 50%),linear-gradient(0deg,#7ea36b 0 15%,transparent 16%)`,card:`linear-gradient(135deg,#a0dff2 0%,#ecf8ff 34%,#88d3cc 35%,#33899a 100%)`},
 {name:'Đầm lầy',icon:'🌿',water:'Âm u',feature:'Bùn · lau sậy',scene:`radial-gradient(circle at 77% 14%,#f7d39a 0 10%,transparent 11%),linear-gradient(180deg,#8db5a3 0%,#d8e5c7 36%,#6ba28e 37%,#395f59 100%),radial-gradient(circle at 14% 72%,#7fb07a 0 13%,transparent 14%),linear-gradient(0deg,#70844f 0 20%,transparent 21%),linear-gradient(0deg,#436250 0 6%,transparent 7%)`,card:`linear-gradient(180deg,#9cb7a7 0%,#dfe6ca 40%,#79a493 41%,#3f625d 100%)`},
 {name:'Cửa sông',icon:'🌾',water:'Nước lợ',feature:'Dòng giao nhau',scene:`radial-gradient(circle at 79% 14%,#ffe0b3 0 9%,transparent 10%),linear-gradient(180deg,#a5daf2 0%,#f2f8ff 38%,#88d2cc 39%,#2c8d94 100%),linear-gradient(160deg,transparent 0 44%,#dfd1a4 45% 56%,transparent 57%),linear-gradient(0deg,#7ca065 0 14%,transparent 15%)`,card:`linear-gradient(180deg,#abdef1 0%,#f5fbff 44%,#93d7d0 45%,#308d92 100%)`},
 {name:'Bờ biển',icon:'🏖️',water:'Ven biển',feature:'Cát trắng · sóng nhẹ',scene:`radial-gradient(circle at 79% 14%,#ffe4a8 0 10%,transparent 11%),linear-gradient(180deg,#8fd0f2 0%,#f7fcff 38%,#79d6e6 39%,#208eb4 100%),linear-gradient(0deg,#f2d7a1 0 16%,transparent 17%),linear-gradient(0deg,#7ecfbf 0 6%,transparent 7%)`,card:`linear-gradient(180deg,#9ad7f4 0%,#f9fdff 42%,#8ce0eb 43%,#2390b0 100%)`},
 {name:'Xa bờ',icon:'⛵',water:'Biển mở',feature:'Sóng vừa · gió mạnh',scene:`radial-gradient(circle at 79% 14%,#ffe8b5 0 10%,transparent 11%),linear-gradient(180deg,#84c3ea 0%,#eef7ff 33%,#57b6d8 34%,#146f97 100%),radial-gradient(circle at 18% 22%,#ffffff70 0 8%,transparent 9%),linear-gradient(0deg,#7ad1da 0 6%,transparent 7%)`,card:`linear-gradient(180deg,#8bc9eb 0%,#f0f8ff 37%,#63c0df 38%,#16749b 100%)`},
 {name:'Biển sâu',icon:'🌊',water:'Áp suất lớn',feature:'Tối hơn · cá quý',scene:`radial-gradient(circle at 79% 14%,#f2dfa8 0 10%,transparent 11%),linear-gradient(180deg,#789fd0 0%,#dfeaff 28%,#3577ba 29%,#0e345f 100%),radial-gradient(circle at 25% 67%,#6ec9ff18 0 16%,transparent 17%),linear-gradient(0deg,#1b5a88 0 6%,transparent 7%)`,card:`linear-gradient(180deg,#86acd9 0%,#e7efff 33%,#3e84ca 34%,#123d6c 100%)`},
 {name:'Rạn đá ngầm',icon:'🪸',water:'Đá ngầm',feature:'San hô · cá hiếm',scene:`radial-gradient(circle at 80% 14%,#ffe4bf 0 10%,transparent 11%),linear-gradient(180deg,#7ac3e6 0%,#ebf9ff 31%,#39a7be 32%,#136b84 100%),radial-gradient(circle at 18% 84%,#ffad7a 0 7%,transparent 8%),radial-gradient(circle at 28% 82%,#ffa9bc 0 8%,transparent 9%),linear-gradient(0deg,#5ac5be 0 6%,transparent 7%)`,card:`linear-gradient(180deg,#87ceeb 0%,#f2fbff 35%,#43b2c4 36%,#187187 100%)`},
 {name:'Hải lưu xa',icon:'🐋',water:'Vùng xa',feature:'Sóng mạnh · cá khủng',scene:`radial-gradient(circle at 80% 14%,#f3e0bb 0 10%,transparent 11%),linear-gradient(180deg,#7ba9d9 0%,#e4f0ff 29%,#2c79b6 30%,#0b2f58 100%),linear-gradient(135deg,transparent 0 48%,#ffffff28 49% 52%,transparent 53%),linear-gradient(0deg,#1c6b9a 0 5%,transparent 6%)`,card:`linear-gradient(180deg,#88b5df 0%,#edf4ff 31%,#3783bf 32%,#12385e 100%)`}
];
const places=placeThemes.map(p=>p.name);
const costs=[0,1200,3600,9000,18000,35000,60000,100000,160000,250000];

const rar=['Thường','Hiếm','Siêu hiếm','Huyền thoại'], colors=['#659b78','#568abf','#a16cbd','#d8a338'], widths=[.32,.24,.16,.10], durations=[3,5,8,12], weights=[65,25,8,2];
// Needle travel per second, normalized to the full meter width.
const riseSpeeds=[.42,.58,.76,.96], fallSpeeds=[.35,.48,.64,.82];
const times=['Buổi sáng thư thái','Hoàng hôn','Đêm yên tĩnh'];
const baits=[{name:'Mồi Giun Đất',cost:50,desc:'Mồi cơ bản, 10 lượt'},{name:'Mồi Thơm',cost:180,desc:'Ưu tiên cá hiếm, 10 lượt'},{name:'Mồi Cá Nhỏ',cost:220,desc:'Ưu tiên cá lớn, 10 lượt'},{name:'Mồi Ánh Trăng',cost:240,desc:'Ưu tiên cá đêm, 10 lượt'}];
baits.push(
 {name:'Mồi Tôm',cost:150,desc:'Trọng số tôm, cua, ốc ×4',icon:'🦐',match:f=>f.canKeep&&/^(Tôm|Cua|Ốc)/i.test(f.name)},
 {name:'Mồi Mực',cost:240,desc:'Trọng số mực, bạch tuộc ×4',icon:'🦑',match:f=>f.canKeep&&/^(Mực|Bạch tuộc)/i.test(f.name)},
 {name:'Mồi Thịt',cost:300,desc:'Trọng số sinh vật lớn ×4',icon:'🥩',match:bigCreature},
 {name:'Nam Châm',cost:130,desc:'Trọng số đồ vật ×4',icon:'🧲',match:f=>!f.canKeep},
 {name:'Mồi Nắng',cost:200,desc:'Sáng: trọng số loài chỉ xuất hiện buổi sáng ×4',icon:'☀️',match:f=>s.time===0&&f.time===0},
 {name:'Mồi Hoàng Hôn',cost:200,desc:'Chiều: trọng số loài chỉ xuất hiện buổi chiều ×4',icon:'🌅',match:f=>s.time===1&&f.time===1},
 {name:'Mồi Khám Phá',cost:400,desc:'Trọng số mục chưa sưu tập ×4',icon:'✨',match:f=>!s.seen.includes(f.id)},
 {name:'Mồi Rong',cost:120,desc:'Trọng số rùa, cá chép, cá mè, cá trắm ×4',icon:'🌱',match:f=>f.canKeep&&/^(Rùa|Ba ba|Cá chép|Cá mè|Cá trắm)/i.test(f.name)}
);
const rods=['Cần Câu Trúc','Cần Tre Tốt','Cần Gỗ Sồi','Cần Ngọc','Cần Sao'];const rodCosts=[0,900,3500,12000,42000];
const specialRods=[
 {name:'Cần Bình Minh',cost:3500,icon:'☀️',desc:'Sáng: chờ ngắn 25%, kéo nhanh 35%',time:0},
 {name:'Cần Hoàng Hôn',cost:3500,icon:'🌅',desc:'Chiều: chờ ngắn 25%, kéo nhanh 35%',time:1},
 {name:'Cần Dạ Quang',cost:4500,icon:'🌙',desc:'Đêm: chờ ngắn 25%, kéo nhanh 35%',time:2},
 {name:'Cần Vững Tay',cost:22000,icon:'🛡️',desc:'Thanh chậm hơn 25%, kéo chậm 10%'},
 {name:'Cần Săn Khổng Lồ',cost:18000,icon:'🐋',desc:'Trọng số sinh vật lớn ×3, cân nặng ×1.25, kéo chậm 10%'},
 {name:'Cần Tầm Bảo',cost:9000,icon:'🧭',desc:'Trọng số đồ vật ×3, kéo chậm 10%'},
 {name:'Cần Khám Phá',cost:20000,icon:'📖',desc:'Trọng số mục chưa có ×3, kéo chậm 10%'},
 {name:'Cần Biển Khơi',cost:30000,icon:'🌊',desc:'Vùng biển (từ Bờ biển): kéo nhanh 40%'}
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
function gearStats(){let a=activeSpecial(),g={speed:1+rodPower()*.12,wait:Math.max(.6,1-rodPower()*.08),width:1+rodControl()/100,sensitivity:1,kg:1};if(!a)return g;let i=s.specialEquipped;if(i<3&&s.time===a.time){g.speed=1.35;g.wait=.75}if(i===3){g.sensitivity=.75;g.speed=.9}if(i>=4&&i<=6)g.speed=.9;if(i===4)g.kg=1.25;if(i===7&&s.place>=5){g.speed=1.4}return g}
function zoneWidth(){return Math.min(.65,widths[target.r]*gearStats().width*areaDifficulty[s.place].width)}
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

const initial=()=>({coins:100,shells:0,unlocked:1,rod:0,normalEquipped:null,specialOwned:[],specialEquipped:null,bait:0,stock:Array.from({length:baits.length},(_,i)=>i===0?30:0),seen:[],newFish:[],records:{},bag:[],tank:[],capacity:8,place:0,time:0,dupes:0,decor:false,decorations:{},exclusiveRod:false,useExclusive:false,lastSpin:null});let s=initial();try{const saved=JSON.parse(localStorage.getItem('chill-fish-v1'));if(saved)s={...s,...saved}}catch(e){};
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
 ['lantern','fishing','Đèn lồng','🏮',600,'Ánh sáng ấm bên cầu'],['plant','fishing','Chậu cây','🪴',880,'Góc cầu xanh mát'],['stool','fishing','Ghế gỗ','🪑',1200,'Ghế cạnh người câu'],['umbrella','fishing','Ô che nắng','⛱️',1800,'Mái che trên cầu'],['basket','fishing','Giỏ mây','🧺',720,'Giỏ bên cầu'],['duck','fishing','Vịt cao su','🐤',1040,'Vịt nổi trên nước'],
 ['seaweed','tank','Rong biển','🌿',480,'Cụm cây dưới đáy'],['coral','tank','San hô','🪸',1000,'Rạn san hô màu hồng'],['castle','tank','Lâu đài nhỏ','🏰',2000,'Lâu đài dưới nước'],['treasure','tank','Rương kho báu','🧰',1600,'Kho báu đáy hồ'],['shell','tank','Vỏ ốc lớn','🐚',720,'Vỏ ốc trang trí'],['bubbles','tank','Máy tạo bọt','🫧',1400,'Dòng bọt khí liên tục']
];
function normalizeDecor(){if(!s.decorations||typeof s.decorations!=='object')s.decorations={};if(s.decor&&!Object.hasOwn(s.decorations,'lantern'))s.decorations.lantern=true;s.decor=false;}
normalizeDecor();
function decorLayer(area){return decorations.filter(d=>d[1]===area&&s.decorations[d[0]]===true).map(d=>`<span class="decor-prop prop-${d[0]}" title="${d[2]}">${d[0]==='bubbles'?'<i></i><i></i><i></i><i></i>':d[3]}</span>`).join('');}
let decorTab='fishing';
function decorShop(){return `<section class="shop-section"><h3>Trang trí <small>Mua một lần</small></h3><div class="decor-tabs">${btn('Điểm câu','decor-tab','fishing',decorTab==='fishing')}${btn('Hồ nuôi','decor-tab','tank',decorTab==='tank')}</div><div class="decor-preview ${decorTab==='tank'?'tank-preview':'shore-preview'}">${decorLayer(decorTab)}<small>Xem trước · ${decorTab==='tank'?'Hồ nuôi':'Điểm câu'}</small></div><div class="shop-grid">${decorations.filter(d=>d[1]===decorTab).map(d=>{const owned=Object.hasOwn(s.decorations,d[0]);return `<div class="shop-product"><div class="shop-art">${d[3]}</div><b>${d[2]}</b><small>${d[5]}</small>${btn(owned?(s.decorations[d[0]]?'Đang dùng · Ẩn':'Hiện lại'):'🪙 '+d[4],owned?'toggle-decor':'buy-decor',d[0],!owned&&s.coins<d[4])}</div>`}).join('')}</div></section>`;}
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
 $('pondScene').style.filter=(screen==='fishing'&&s.time===2)?'brightness(.62) saturate(.8)':(screen==='fishing'&&s.time===1)?'sepia(.24)':'none';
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
 const eventEntry=document.querySelector('.event-entry');
 eventEntry.classList.toggle('can-spin',s.shells>=spinCost);
 $('eventReady').textContent=s.shells>=spinCost?`${Math.floor(s.shells/spinCost)} lượt`:'10 🐚';
 $('eventSub').textContent=s.exclusiveRod?'Xu và mồi câu':'Cần Hải Vương · 1%';
 $('wallet').innerHTML=`<span>🪙 ${fmt(s.coins)}</span><button class="shell-wallet" data-shell-wheel>🐚 ${fmt(s.shells)} +</button>`;
 $('progress').innerHTML=`Bộ sưu tập: ${s.seen.length} / ${species.length} mục <span class="new-badge" id="progressNew" hidden>NEW</span>`;
 $('fishProgress').innerHTML=`Bộ sưu tập: ${s.seen.length} / ${species.length} mục <span class="new-badge" id="fishProgressNew" hidden>NEW</span>`;
 updateNewBadge();
 $('fishLocation').textContent=places[s.place];
 $('time').textContent=['☀ Sáng','☁ Chiều','☾ Đêm'][s.time];
 $('baitName').textContent=`🪱 ${baits[s.bait].name} (${s.stock[s.bait]})`;
 $('rodName').textContent='🎣 '+(activeSpecial()?.name||(s.useExclusive&&s.exclusiveRod?'Cần Hải Vương':rods[s.normalEquipped??s.rod]));
 $('bagCount').textContent=`(${s.bag.length})`;
 let locked=selected>=s.unlocked, theme=placeThemes[selected];
 $('locationCard').className='location-card';
 applyTheme(selected, locked);
 $('locationCard').innerHTML=`<div><span class="spot-icon">${theme.icon}</span>${locked?'🔒 ':''}${theme.name}<small>${theme.water} · ${theme.feature}</small><small>${s.seen.filter(id=>species[id]?.p===selected).length}/300 mục</small></div>`;
 $('dots').textContent=places.map((_,i)=>i===selected?'●':'○').join('');
 $('unlock').innerHTML=locked?`<button id="unlockBtn" ${selected!==s.unlocked?'disabled':''}>${selected===s.unlocked?'Mở khóa · '+fmt(costs[selected])+' xu':'Mở vùng trước đó'}</button>`:'';
 $('start').disabled=locked;
 $('start').innerHTML='<span class="play-icon">▶</span> BẮT ĐẦU CÂU';
 $('fishingDecor').innerHTML=screen==='fishing'?decorLayer('fishing'):'';
 if($('unlockBtn'))$('unlockBtn').onclick=()=>{if(selected===s.unlocked&&spend(costs[selected])){s.unlocked++;save();render();toast('Đã mở khóa địa điểm!')}};
 save();
}

function spend(n){if(s.coins<n){toast('Bạn chưa đủ xu');return false}s.coins-=n;return true}
let zeroProgressTime=0;
function clearReelDanger(){zeroProgressTime=0;$('game').classList.remove('reel-danger');}
function reset(){clearReelDanger();stopSFX('reel');phase='idle';fx.reset();holding=false;target=null;progress=0;$('cast').classList.remove('holding');$('meterBox').classList.add('hidden');$('cast').textContent='CÂU';$('status').textContent='Mặt nước thật yên bình...'}
function go(where){stopAllSFX();reset();screen=where;$('home').classList.toggle('hidden',where!=='home');$('fishing').classList.toggle('hidden',where!=='fishing');render()}
function chooseFish(){let w=weights.map((v,r)=>v*(r?1+rodPower()*.18+(s.bait===1?.65:0):1));let roll=Math.random()*w.reduce((a,b)=>a+b,0),r=0;while(r<3&&roll>=w[r])roll-=w[r++];let pool=species.filter(f=>f.p===s.place&&f.r===r&&(f.time===-1||f.time===s.time));if(!pool.length)pool=species.filter(f=>f.p===s.place&&(f.time===-1||f.time===s.time));let weighted=pool.map(f=>{let v=1+(s.bait===f.bait?2:0)+(s.bait===3&&f.time===2?3:0);if(baits[s.bait].match?.(f))v*=4;if(s.specialEquipped===4&&bigCreature(f)||s.specialEquipped===5&&!f.canKeep||s.specialEquipped===6&&!s.seen.includes(f.id))v*=3;return v});let x=Math.random()*weighted.reduce((a,b)=>a+b,0);let i=0;while(i<pool.length-1&&x>=weighted[i])x-=weighted[i++];return pool[i]}
function randomShiftDelay(){return (5000+Math.random()*3000)*areaDifficulty[s.place].shift;}
function moveZone(){const width=zoneWidth();let next=.04+Math.random()*(.92-width);if(Math.abs(next-zone)<.08)next=zone<.45?.88-width:.05;zone=clamp(next,.03,.97-width);$('zone').style.left=zone*100+'%';$('zone').style.width=width*100+'%'}
function cast(){if(phase==='idle'){if(s.stock[s.bait]<=0){toast('Hết mồi! Hãy mua hoặc đổi mồi.');open('bait');return}s.stock[s.bait]--;target=chooseFish();phase='waiting';biteAt=performance.now()+(2000+Math.random()*6000)*gearStats().wait;$('cast').textContent='CHỜ...';$('status').textContent='Đã thả câu · Chờ cá cắn mồi';['legendary','rare','new'].forEach(stopSFX);playSFX('cast');fx.cast();render()}else if(phase==='bite'){phase='reeling';clearReelDanger();needle=.15;progress=0;clock=performance.now();shiftAt=clock+randomShiftDelay();moveZone();$('meterBox').classList.remove('hidden');$('difficulty').textContent='Đang kéo cá…';$('status').textContent='Giữ để tăng, thả để giảm · Giữ vạch trong vùng xanh';$('cast').textContent='GIỮ';fx.hook();tone(520)}}
function press(e){if(e.button!==undefined&&e.button!==0)return;e.preventDefault();if(phase==='idle'||phase==='bite'){cast();if(phase!=='reeling')return}if(phase==='reeling'){holding=true;$('cast').classList.add('holding');syncReelSFX();try{$('cast').setPointerCapture(e.pointerId)}catch(e){}}}
function release(){holding=false;syncReelSFX();$('cast').classList.remove('holding')}
$('cast').addEventListener('pointerdown',press);['pointerup','pointercancel','lostpointercapture'].forEach(e=>$('cast').addEventListener(e,release));window.addEventListener('pointerup',release);window.addEventListener('blur',release);window.addEventListener('keydown',e=>{if(e.code==='Space'&&screen==='fishing'&&!panel&&!e.repeat){e.preventDefault();if(phase==='reeling'){holding=true;$('cast').classList.add('holding');syncReelSFX()}else cast()}});window.addEventListener('keyup',e=>{if(e.code==='Space')release()});
function tick(now){let dt=Math.min(.05,(now-last)/1000||0);last=now;if(!panel&&screen==='fishing'){if(phase==='waiting'&&now>=biteAt){phase='bite';$('cast').textContent='KÉO!';$('status').textContent='Cá cắn câu rồi! Bấm KÉO để bắt đầu';tone(660);fx.bite()}if(phase==='reeling'){if(now>=shiftAt){moveZone();shiftAt=now+randomShiftDelay();tone(360);fx.shift()}needle=clamp(needle+(holding?riseSpeeds[target.r]:-fallSpeeds[target.r])*dt*gearStats().sensitivity*areaDifficulty[s.place].motion,0,1);const inside=needle>=zone&&needle<=zone+zoneWidth();fx.reel(inside,dt);progress=clamp(progress+(inside?dt/durations[target.r]*gearStats().speed/areaDifficulty[s.place].motion:-dt*.055*areaDifficulty[s.place].drain),0,1);$('needle').style.left=needle*100+'%';$('reel').style.width=progress*100+'%';$('percent').textContent=(progress>0?Math.max(1,Math.floor(progress*100)):0)+'%';if(progress===0){zeroProgressTime+=dt;$('game').classList.add('reel-danger');$('reelFeedback').textContent='Cá sắp thoát! Đưa tiến độ lên trên 0%';if(zeroProgressTime>=3-1e-9){release();reset();$('status').textContent='Cá đã tuột mất!';toast('Cá đã thoát · Mồi đã sử dụng');tone(180);render();}}else{clearReelDanger();if(progress>=1){phase='landing';release();fx.land(target)}}}}syncReelSFX();fx.frame(now,dt);requestAnimationFrame(tick)}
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
function fishArt(f){if(!f.canKeep)return `<span class="object-art" role="img" aria-label="${f.name}">${objectIcon(f.name)}</span>`;let c=colors[f.r];return creatureSVG(creatureType(f.name),c,f.id)}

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

function catchFish(){let f=target, fresh=!s.seen.includes(f.id),kg=+( (.12+Math.random()*1.8)*(1+f.r*1.4)*(s.bait===2?1.4:1)*gearStats().kg).toFixed(2),value=Math.round((12+kg*13)*[1,2,4,9][f.r]),item={id:f.id,key:Date.now()+'-'+Math.random().toString(36).slice(2),kg,cm:Math.round(12+kg*13),value};if(!f.canKeep){item.value=Math.round((12+1.02*(1+f.r*1.4)*13)*[1,2,4,9][f.r]);delete item.kg;delete item.cm;}const best=recordFish(item);s.bag.push(item);if(fresh){s.seen.push(f.id);s.newFish.push(f.id);s.shells+=f.r+1;s.coins+=10*(f.r+1);s.dupes=0}else s.dupes++;save();reset();render();rewardSFX(f,fresh);panel='catch';fx.reward(f,fresh);$('modalTitle').textContent=f.canKeep?'Cá vừa câu được':'Vật phẩm vừa câu được';$('modalBody').innerHTML=`<div class="catch rarity-${f.r}"><div class="reward-art">${fishArt(f)}</div><h3>${f.name}</h3><b style="color:${colors[f.r]}">${rar[f.r]} ${fresh?'· MỚI!':''}</b><p>${f.canKeep?`${kg} kg · ${item.cm} cm · `:''}${fmt(item.value)} xu</p>${best.weight||best.length?`<div class="record-banner">KỶ LỤC MỚI!<small>${[best.weight?'Cân nặng':'',best.length?'Chiều dài':''].filter(Boolean).join(' · ')}</small></div>`:best.first?'<div class="record-banner first-record">Đã ghi nhận kỷ lục đầu tiên</div>':''}${fresh?`<p>Thưởng khám phá: ${10*(f.r+1)} xu + ${f.r+1} vỏ sò</p>`:'<p>Đã thêm vào túi cá.</p>'}<button class="gold" data-act="close">CÂU TIẾP</button></div>${s.dupes>=4?'<p class="hint">Thử đổi mồi hoặc khung giờ để gặp loài chưa có.</p>':''}`;$('modal').classList.remove('hidden')}
let resetCode='';
const titles={gacha:'Vòng quay vỏ sò',settings:'Cài đặt',resetConfirm:'Xác nhận xóa tài khoản',collection:'Bộ sưu tập',rods:'Cần câu',shop:'Cửa hàng',aquarium:'Hồ nuôi',bait:'Hộp mồi',bag:'Túi cá'};let filter={p:'all',r:'all',missing:false,page:0};
function open(name){if(phase!=='idle'){toast('Hoàn thành lượt câu trước nhé');return}panel=name;$('modalTitle').textContent=titles[name];$('modal').classList.remove('hidden');draw()}
function close(){stopAquarium();resetCode='';panel='';$('modal').classList.add('hidden');render()}
function item(title,desc,buttons){return `<div class="item"><div><b>${title}</b><small>${desc}</small></div><div class="actions">${buttons}</div></div>`}
function btn(label,act,id='',disabled=false){return `<button data-act="${act}" data-id="${id}" ${disabled?'disabled':''}>${label}</button>`}
function shopHTML(){
 const icons=['🪱','🌿','🐟','🌙'];
 const total=s.bag.reduce((v,f)=>v+f.value,0);
 return `<div class="shop-wallet"><span>🪙 <b>${fmt(s.coins)}</b> xu</span><small>CỬA HÀNG</small></div><section class="shop-section"><h3>Mồi câu <small>10 mồi / gói</small></h3><div class="shop-grid">${baits.map((b,i)=>`<div class="shop-product"><div class="shop-art bait-art-${i}">${b.icon||icons[i]}</div><b>${b.name}</b><small>${b.desc}</small><small>Đang có: ${fmt(s.stock[i])}</small><button class="shop-price" data-act="buybait" data-id="${i}" ${s.coins<b.cost?'disabled':''}>🪙 ${fmt(b.cost)}</button></div>`).join('')}</div>${s.coins<baits[0].cost&&!s.stock.some(x=>x>0)?btn('Nhận 5 mồi cứu trợ','rescue'):''}</section>${decorShop()}<section class="shop-section"><h3>Thu mua</h3><div class="shop-decor"><span class="shop-decor-art">🐟</span><div><b>${s.bag.length} vật phẩm</b><small>Tổng giá trị: ${fmt(total)} xu</small></div>${btn('Bán cá','panel','bag')}</div></section>`;
}
function draw(){stopAquarium();let html='',viewedNew=[];
if(panel==='settings')html=`<div class="settings-list"><a class="facebook-link" href="https://www.facebook.com/angongquan.234564" target="_blank" rel="noopener noreferrer"><b class="fb-icon">f</b><span><strong>Facebook</strong><small>Trang cá nhân của nhà phát triển</small></span><span aria-hidden="true">↗</span></a><div class="reset-section"><h3>Dữ liệu trò chơi</h3><p>Xóa toàn bộ tiến trình trên trình duyệt này và bắt đầu lại từ đầu.</p><button class="danger" data-act="request-reset">Xóa tài khoản</button></div></div>`;
if(panel==='resetConfirm')html=`<div class="reset-section"><h3>Bạn có chắc chắn?</h3><p>Toàn bộ xu, vỏ sò, cá, kỷ lục, vật phẩm và địa điểm đã mở sẽ bị xóa vĩnh viễn. Không thể hoàn tác.</p><label for="resetInput">Nhập đúng 4 chữ số bên dưới để xác nhận:</label><div class="reset-code">${resetCode}</div><input id="resetInput" type="text" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="0000" aria-describedby="resetError"><p id="resetError" role="status"></p><div class="reset-actions"><button data-act="cancel-reset">Hủy</button><button class="danger" data-act="confirm-reset" id="confirmReset" disabled>Xóa vĩnh viễn</button></div></div>`;
if(panel==='collection'){let list=species.filter(f=>(filter.p==='all'||f.p===+filter.p)&&(filter.r==='all'||f.r===+filter.r)&&(!filter.missing||!s.seen.includes(f.id)));let pages=Math.max(1,Math.ceil(list.length/30));filter.page=clamp(filter.page,0,pages-1);html=`<div class="collection-summary"><small>HÀNH TRÌNH KHÁM PHÁ</small><strong>${s.seen.length} <small>/ ${species.length} mục</small></strong><div class="collection-track"><i style="width:${s.seen.length/species.length*100}%"></i></div></div><p class="record-hint">Câu lại từng loài để phá kỷ lục cân nặng và chiều dài của bạn.</p><div class="filters"><select id="filterP"><option value="all">Mọi địa điểm</option>${places.map((p,i)=>`<option value="${i}" ${filter.p==i?'selected':''}>${p}</option>`).join('')}</select><select id="filterR"><option value="all">Mọi độ hiếm</option>${rar.map((r,i)=>`<option value="${i}" ${filter.r==i?'selected':''}>${r}</option>`).join('')}</select><label><input type="checkbox" id="missing" ${filter.missing?'checked':''}> Chưa có</label></div><div class="fish-grid">${list.slice(filter.page*30,filter.page*30+30).map(f=>{let known=s.seen.includes(f.id),isNew=known&&s.newFish.includes(f.id);if(isNew)viewedNew.push(f.id);return `<div class="fish-tile tier-${f.r} ${known?'':'unknown'}">${isNew?'<span class="new-badge tile-new">NEW</span>':''}${known?fishArt(f):'<div style="font-size:30px">?</div>'}<b>${known?f.name:'Chưa khám phá'}</b><div style="color:${colors[f.r]}">${rar[f.r]}</div><small>${places[f.p]} · ${f.time<0?'Mọi giờ':times[f.time]}</small>${known&&f.canKeep?`<div class="fish-record"><small>KỶ LỤC CÁ NHÂN</small><span>Cân nặng <b>${s.records[f.id]?s.records[f.id].kg.toFixed(2)+' kg':'—'}</b></span><span>Chiều dài <b>${s.records[f.id]?s.records[f.id].cm+' cm':'—'}</b></span>${!s.records[f.id]?'<small>Dữ liệu cũ chưa có kích thước · Câu lại loài này</small>':''}</div>`:known&&!f.canKeep?'<small>Vật phẩm · Chỉ bán</small>':''}</div>`}).join('')}</div><div class="actions">${btn('‹','page',-1,filter.page===0)}<span>${filter.page+1}/${pages}</span>${btn('›','page',1,filter.page===pages-1)}</div>`}
if(panel==='rods')html=`<div class="gear-intro"><b>Chọn cần theo mục tiêu</b><small>Chỉ trang bị một cần. Cần chuyên dụng không cộng dồn với cần thường.</small></div><h3>Cần đa dụng</h3>`+rods.map((r,i)=>item(r,`Vùng xanh +${normalControl[i]}% · Kéo +${i*12}% · Chờ giảm ${i*8}% · Trọng số cá hiếm tăng ${i*18}%`,i<=s.rod?btn(!s.useExclusive&&s.specialEquipped===null&&(s.normalEquipped??s.rod)===i?'Đang dùng':'Trang bị','equiprod',i,!s.useExclusive&&s.specialEquipped===null&&(s.normalEquipped??s.rod)===i):btn(fmt(rodCosts[i])+' xu','rod',i,i!==s.rod+1))).join('')+'<h3>Cần chuyên dụng</h3>'+specialRods.map((r,i)=>item(r.icon+' '+r.name,r.desc+` · Vùng xanh +${specialControl[i]}%${i<3?' (+25 điểm % đúng giờ)':i===7?' (+55 điểm % ở biển)':''}`,s.specialOwned.includes(i)?btn(s.specialEquipped===i?'Đang dùng':'Trang bị','equipspecial',i,s.specialEquipped===i):btn(fmt(r.cost)+' xu','buyspecial',i))).join('')+'<h3>Độc quyền</h3>'+item('Cần Hải Vương','Độc quyền vòng quay · Kéo nhanh +60% · Vùng xanh +110%',s.exclusiveRod?btn(s.useExclusive?'Đang dùng':'Trang bị','exclusive','',s.useExclusive):btn('Vòng quay','panel','gacha'));
if(panel==='bait')html=baits.map((b,i)=>item(b.name,`${b.desc} · Còn ${s.stock[i]}`,btn(s.bait===i?'Đang dùng':'Trang bị','equip',i,s.bait===i||!s.stock[i])+btn('Mua '+b.cost+' xu','buybait',i))).join('')+'<p class="hint">Mồi giun có thể mua lại bằng xu. Nếu hết tiền và mồi, nhận 5 mồi cứu trợ.</p>'+btn('Nhận mồi cứu trợ','rescue','',s.coins>=baits[0].cost||s.stock.some(x=>x>0));
if(panel==='bag')html=`<p>${s.bag.length} mục · Tổng ${fmt(s.bag.reduce((n,f)=>n+f.value,0))} xu</p>${btn('Bán tất cả','sellall','',!s.bag.length)}${s.bag.map(f=>item(species[f.id].name,`${canKeepCatch(f)?f.kg+' kg · ':'Vật phẩm · '}${rar[species[f.id].r]}`,btn('Bán '+f.value,'sell',f.key)+(canKeepCatch(f)?btn('Nuôi','keep',f.key):'<small>Chỉ bán</small>'))).join('')||'<p>Túi cá đang trống.</p>'}`;
if(panel==='aquarium')html=`<div class="aquarium-view" id="aquariumView"><div class="aquarium-light"></div><div class="aquarium-bed">🪨　　🪨</div><div class="tank-decor-layer">${decorLayer('tank')}</div><div class="aquarium-count">${s.tank.length} / ${s.capacity} đang nuôi</div>${s.tank.length?'':'<div class="aquarium-empty">Hồ đang trống<br><small>Thêm cá từ Túi cá để ngắm nhé!</small></div>'}</div><div class="aquarium-controls">${btn('Mở rộng +4 ô · '+(s.capacity*160)+' xu','expand')}${btn('Túi cá','panel','bag')}</div><h3>Cá đang nuôi</h3>${s.tank.map(f=>item(species[f.id].name,`${f.kg} kg · ${f.cm||'—'} cm`,btn('Về túi','return',f.key))).join('')}`;
if(panel==='gacha')html=gachaHTML();

if(panel==='shop')html=shopHTML();
$('modal').dataset.panel=panel;$('modalBody').innerHTML=html;if(panel==='aquarium')startAquarium();if(panel==='collection'&&viewedNew.length){s.newFish=s.newFish.filter(id=>!viewedNew.includes(id));save();updateNewBadge();}if(panel==='resetConfirm'){$('resetInput').oninput=()=>{const el=$('resetInput');el.value=el.value.replace(/[^0-9]/g,'').slice(0,4);$('confirmReset').disabled=el.value!==resetCode;$('resetError').textContent=el.value.length===4&&el.value!==resetCode?'Mã xác nhận không đúng.':'';};}if(panel==='collection'){['filterP','filterR','missing'].forEach(id=>$(id).onchange=()=>{filter={p:$('filterP').value,r:$('filterR').value,missing:$('missing').checked,page:0};draw()})}}
$('modalBody').onclick=e=>{let b=e.target.closest('button[data-act]');if(!b)return;let a=b.dataset.act,id=b.dataset.id,n=+id;if(a==='request-reset'){if(panel!=='settings')return;resetCode=String(1000+Math.floor(Math.random()*9000));open('resetConfirm');return}if(a==='cancel-reset'){resetCode='';open('settings');return}if(a==='confirm-reset'){if(panel!=='resetConfirm'||!resetCode||$('resetInput')?.value!==resetCode)return;try{localStorage.removeItem('chill-fish-v1');localStorage.setItem('chill-fish-v1',JSON.stringify(initial()));}catch(e){$('resetError').textContent='Không thể ghi dữ liệu mới. Hãy thử lại.';return}s=initial();selected=0;filter={p:'all',r:'all',missing:false,page:0};resetCode='';close();go('home');toast('Đã đặt lại trò chơi');return}if(a==='close'){close();return}if(a==='panel'){open(id);return}if(a==='spin'){spinWheel();return}if(a==='exclusive'&&s.exclusiveRod){s.useExclusive=true;s.specialEquipped=null}if(a==='equiprod'&&n>=0&&n<=s.rod){s.normalEquipped=n;s.specialEquipped=null;s.useExclusive=false}if(a==='buyspecial'&&specialRods[n]&&!s.specialOwned.includes(n)&&spend(specialRods[n].cost)){s.specialOwned.push(n);s.specialEquipped=n;s.useExclusive=false}if(a==='equipspecial'&&s.specialOwned.includes(n)){s.specialEquipped=n;s.useExclusive=false}if(a==='normalrod'){s.useExclusive=false;s.specialEquipped=null;}if(a==='page')filter.page+=n;if(a==='rod'&&n===s.rod+1&&spend(rodCosts[n])){s.rod=n;s.normalEquipped=n;s.specialEquipped=null;s.useExclusive=false}if(a==='equip'&&s.stock[n])s.bait=n;if(a==='buybait'&&spend(baits[n].cost))s.stock[n]+=10;if(a==='rescue'&&s.coins<baits[0].cost&&!s.stock.some(x=>x>0)){s.stock[0]=5;s.bait=0}if(a==='sellall'){s.coins+=s.bag.reduce((v,f)=>v+f.value,0);s.bag=[]}if(['sell','keep','return'].includes(a)){let src=a==='return'?s.tank:s.bag,idx=src.findIndex(f=>f.key===id);if(idx>=0){if(a==='keep'&&!canKeepCatch(src[idx])){toast('Vật phẩm này chỉ có thể bán');return}if(a==='keep'&&s.tank.length>=s.capacity){toast('Hồ nuôi đã đầy');return}let [f]=src.splice(idx,1);if(a==='sell')s.coins+=f.value;if(a==='keep')s.tank.push(f);if(a==='return')s.bag.push(f)}}if(a==='expand'&&spend(s.capacity*160))s.capacity+=4;if(a==='unlock'&&n===s.unlocked&&spend(costs[n]))s.unlocked++;if(a==='decor-tab'){decorTab=id==='tank'?'tank':'fishing';}if(a==='buy-decor'){const d=decorations.find(x=>x[0]===id);if(d&&!Object.hasOwn(s.decorations,id)&&spend(d[4])){s.decorations[id]=true;toast('Đã mua và trang trí '+d[2]);}}if(a==='toggle-decor'&&Object.hasOwn(s.decorations,id)){s.decorations[id]=!s.decorations[id];}render();draw()};
$('prev').onclick=()=>changeSelected(selected-1);$('next').onclick=()=>changeSelected(selected+1);let swipeX=0;$('locationCard').addEventListener('touchstart',e=>swipeX=e.touches[0].clientX,{passive:true});$('locationCard').addEventListener('touchend',e=>{let d=e.changedTouches[0].clientX-swipeX;if(Math.abs(d)>30){changeSelected(selected+(d<0?1:-1))}},{passive:true});$('start').onclick=()=>{if(selected<s.unlocked){s.place=selected;go('fishing')}};$('back').onclick=()=>{if(phase!=='idle')toast('Đã bỏ lượt câu');go('home')};$('time').onclick=()=>{if(phase!=='idle'){toast('Đổi giờ sau lượt câu');return}s.time=(s.time+1)%3;render();toast(times[s.time])};$('sound').onclick=()=>{muted=!muted;$('sound').textContent=muted?'♫':'♪';$('sound').setAttribute('aria-pressed',String(!muted));syncBGM();if(muted)stopAllSFX();else syncReelSFX();tone()};$('close').onclick=close;$('modal').onclick=e=>{if(e.target===$('modal'))close()};document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>open(b.dataset.panel));// Animated feedback layer. Simulation and save format remain unchanged.
const fx=(()=>{
 const canvas=$('waterFX'),ctx=canvas.getContext('2d'),game=$('game');let W=0,H=0,particles=[],rings=[],castAt=-1e6,hookAt=-1e6,landAt=0,landFish=null,insideLast=false,good=0,emit=0,lastBite=0,flashTimer=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function resize(){let b=game.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=b.width;H=b.height;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0)}new ResizeObserver(resize).observe(game);resize();
 const point=()=>({x:W*.71,y:H*.49});
 function ring(x,y,n=1){for(let i=0;i<n;i++)rings.push({x,y,age:-i*.13,life:1.05});}
 function burst(x,y,n=12,color='#d9f8ed'){for(let i=0;i<n;i++){let a=Math.random()*Math.PI*2,v=20+Math.random()*85;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-45,age:0,life:.45+Math.random()*.55,color,size:1.5+Math.random()*3})}}
 function label(t,kind=''){const el=$('actionFX');el.textContent=t;el.className=kind;clearTimeout(flashTimer);flashTimer=setTimeout(()=>{el.textContent='';el.className=''},1050)}
 function state(){game.dataset.phase=phase;game.dataset.screen=screen;game.classList.toggle('on-target',insideLast&&phase==='reeling')}
 function reset(){landFish=null;insideLast=false;good=0;emit=0;game.classList.remove('zone-shift','on-target');$('reelFeedback').textContent='Tìm vùng xanh';state()}
 function cast(){castAt=performance.now();good=0;lastBite=0;label('Thả mồi…');state()}
 function bite(){let p=point();ring(p.x,p.y,4);burst(p.x,p.y,18);label('CÁ CẮN CÂU!','alert');if(!muted)navigator.vibrate?.(35);state()}
 function hook(){hookAt=performance.now();let p=point();ring(p.x,p.y,2);burst(p.x,p.y,12);label('Giữ đúng vùng xanh');state()}
 function shift(){game.classList.remove('zone-shift');void game.offsetWidth;game.classList.add('zone-shift');label('Cá đổi hướng!','alert');setTimeout(()=>game.classList.remove('zone-shift'),500)}
 function reel(inside,dt){good=inside?good+dt:0;emit+=dt; if(inside!==insideLast){insideLast=inside;}if(emit>.35){emit=0;let p=point();ring(p.x,p.y);if(inside)burst(p.x,p.y,3,'#f9eab0')} $('reelFeedback').textContent=inside?(good>1.1?'Kéo rất tốt!':'Đúng vùng · tiếp tục giữ'):'Điều chỉnh lực kéo';}
 function land(f){landFish=f;landAt=performance.now();let p=point();ring(p.x,p.y,4);burst(p.x,p.y,28);label('BẮT ĐƯỢC RỒI!','success');$('cast').textContent='ĐƯỢC!';$('status').textContent=f.canKeep?'Cá đang được kéo lên bờ…':'Đang kéo vật phẩm lên bờ…';}
 function reward(f,fresh){let p=point();burst(p.x,p.y,fresh?36:18,colors[f.r]);}
 function frame(now,dt){state();ctx.clearRect(0,0,W,H);if(screen==='home'){rings=[];particles=[];return}let p=point(),t=now/1000,active=['waiting','bite','reeling','landing'].includes(phase);if(screen==='fishing'){let pull=phase==='reeling'?(holding?1:.35):phase==='bite'?.65:0;ctx.strokeStyle='#795a35';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(W*147/480,H*327/800);ctx.quadraticCurveTo(W*.42,H*(.31+pull*.035),W*.48,H*(.36+pull*.045));ctx.stroke();}if(active){let u=Math.min(1,(now-castAt)/550),x=p.x,y=p.y+Math.sin(t*3)*2;if(u<1){x=W*.35+(p.x-W*.35)*u;y=H*.44+(p.y-H*.44)*u-Math.sin(u*Math.PI)*H*.12;if(u>.94&&rings.length===0)ring(p.x,p.y,3)}if(phase==='bite'){y+=Math.sin(t*24)*7;if(now-lastBite>650){lastBite=now;ring(p.x,p.y,2);burst(p.x,p.y,5)}}if(phase==='reeling'){x+=Math.sin(t*(insideLast?5:9))*(insideLast?4:12);y+=Math.sin(t*12)*4}if(phase!=='landing'){ctx.strokeStyle='#f6ebd5cf';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(W*.48,H*(.36+(phase==='reeling'?(holding?1:.35):phase==='bite'?.65:0)*.045));ctx.quadraticCurveTo(x-10,y-45,x,y);ctx.stroke();ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*5)*.12);ctx.fillStyle='#f8eee0';ctx.beginPath();ctx.ellipse(0,0,7,10,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#d66e51';ctx.beginPath();ctx.ellipse(0,3,7,6,0,0,Math.PI*2);ctx.fill();ctx.fillRect(-1,-15,2,8);ctx.restore()}}
 if(phase==='landing'&&landFish){let u=Math.min(1,(now-landAt)/850),x=p.x+(W*.39-p.x)*u,y=p.y-Math.sin(u*Math.PI)*H*.19-u*H*.06;ctx.save();ctx.translate(x,y);ctx.rotate(-.5+u*1.2);if(!landFish.canKeep){ctx.font='42px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(objectIcon(landFish.name),0,0);}else{ctx.fillStyle=colors[landFish.r];ctx.strokeStyle='#506e61';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,21,11,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(33,-12);ctx.lineTo(33,12);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-12,-3,3,0,Math.PI*2);ctx.fill();}ctx.restore();if(u>=1){landFish=null;catchFish()}}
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
const prizes=[{label:'100 xu',w:12,coins:100},{label:'Chúc may mắn',w:10},{label:'10 giun',w:10,bait:0,count:10},{label:'250 xu',w:8,coins:250},{label:'Chúc may mắn',w:10},{label:'10 mồi thơm',w:8,bait:1,count:10},{label:'Cần Hải Vương',w:1,rod:true},{label:'Chúc may mắn',w:10},{label:'500 xu',w:5,coins:500},{label:'10 mồi cá nhỏ',w:8,bait:2,count:10},{label:'Chúc may mắn',w:10},{label:'10 mồi đêm',w:8,bait:3,count:10}];
let spinning=false;
function gachaHTML(){return `<div class="wheel-wallet">🐚 ${fmt(s.shells)} vỏ sò</div><div class="wheel-stage"><div class="wheel-pointer"></div><div id="prizeWheel" class="prize-wheel">${prizes.map((p,i)=>`<div class="wheel-label" style="--a:${i*30}deg"><span>${p.rod?'🎣':p.coins?'🪙':p.bait!==undefined?'🪱':'✦'}<small>${p.label}</small></span></div>`).join('')}<div class="wheel-hub">🐚</div></div></div><button class="gold spin-button" data-act="spin" ${spinning||s.shells<spinCost?'disabled':''}>QUAY · ${spinCost} 🐚</button><p id="spinResult" class="spin-result">${s.lastSpin||'Thử vận may của bạn!'}</p><p class="hint">4 ô chúc may mắn: 40% tổng · Cần độc quyền: 1%. Nếu đã sở hữu cần, nhận 2.000 xu thay thế.</p><details><summary>Tỷ lệ từng ô</summary><div class="odds-grid">${prizes.map(p=>`<span>${p.label}</span><b>${p.w}%</b>`).join('')}</div></details>`}
function spinWheel(){if(spinning||panel!=='gacha'||s.shells<spinCost)return;let roll=Math.random()*100,i=0;while(i<prizes.length-1&&roll>=prizes[i].w)roll-=prizes[i++].w;const p=prizes[i];s.shells-=spinCost;let result=p.label;if(p.rod){if(s.exclusiveRod){s.coins+=2000;result='2.000 xu (đã có cần)'}else{s.exclusiveRod=true;result='Đã nhận Cần Hải Vương!'}}else if(p.coins)s.coins+=p.coins;else if(p.bait!==undefined)s.stock[p.bait]+=p.count;s.lastSpin=result;save();spinning=true;render();const wheel=$('prizeWheel'),button=document.querySelector('.spin-button');button.disabled=true;$('spinResult').textContent='Đang quay…';wheel.style.transition='none';wheel.style.transform='rotate(0deg)';void wheel.offsetWidth;wheel.style.transition='transform 3.4s cubic-bezier(.12,.7,.14,1)';wheel.style.transform=`rotate(${1800-i*30}deg)`;setTimeout(()=>{spinning=false;if(panel==='gacha'){const resultEl=$('spinResult');if(resultEl)resultEl.textContent=s.lastSpin;const b=document.querySelector('.spin-button');if(b)b.disabled=s.shells<spinCost;}},3500)}
$('wallet').addEventListener('click',e=>{if(e.target.closest('[data-shell-wheel]'))open('gacha')});render();requestAnimationFrame(tick);

// Prevent native mobile long-press menus without disabling scrolling.
for (const type of ['contextmenu', 'selectstart', 'dragstart', 'copy']) {
  document.addEventListener(type, event => {
    if (event.target.closest?.('#game') && !event.target.closest?.('input, textarea, [contenteditable="true"]')) event.preventDefault();
  });
}
