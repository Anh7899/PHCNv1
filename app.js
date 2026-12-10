'use strict';
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opt=(values,labels={})=>values.map(v=>[String(v),labels[v]!==undefined?`${v} — ${labels[v]}`:String(v)]), range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i), sel=(id,label,options,required=true)=>({id,label,options,required}), selCards=(id,label,options,required=true)=>({id,label,options,required,presentation:'cards'}), num=(id,label,min,max,step=1,required=true)=>({id,label,min,max,step,required,type:'number'}), slider=(id,label,min,max,step=1,required=true,unit='',ends={})=>({id,label,min,max,step,required,type:'range',unit,ends}), txt=(id,label,required=false)=>({id,label,required,type:'text'}), group=label=>({group:label}), choices=(...a)=>a.map(x=>[x,x]), sum=(v,keys)=>keys.reduce((s,k)=>s+Number(v[k]),0), has=(v,k)=>v[k]!==undefined&&v[k]!=='';
const borgRows=[
 {v:'10',score:'10',desc:'Tối đa / không thể chịu nổi',tone:'borg-10',face:10},
 {v:'9',score:'9',desc:'Rất rất nặng',tone:'borg-9',face:9},
 {v:'8',score:'8',desc:'Mức trung gian',tone:'borg-8',face:8},
 {v:'7',score:'7',desc:'Rất nặng',tone:'borg-7',face:7},
 {v:'6',score:'6',desc:'Mức trung gian',tone:'borg-6',face:6},
 {v:'5',score:'5',desc:'Nặng',tone:'borg-5',face:5},
 {v:'4',score:'4',desc:'Hơi nặng',tone:'borg-4',face:4},
 {v:'3',score:'3',desc:'Trung bình',tone:'borg-3',face:3},
 {v:'2',score:'2',desc:'Nhẹ',tone:'borg-2',face:2},
 {v:'1',score:'1',desc:'Rất nhẹ',tone:'borg-1',face:1},
 {v:'0.5',score:'0,5',desc:'Rất rất nhẹ',tone:'borg-half'},
 {v:'0',score:'0',desc:'Không khó thở / mệt',tone:'borg-zero'}
];
const cr=borgRows.map(row=>[row.v,`${row.score} — ${row.desc}`]);
const mrc=opt(range(0,5),{0:'Không co cơ',1:'Co cơ thoáng qua / co cơ rất nhẹ, chưa tạo vận động khớp',2:'Vận động hết tầm khi loại bỏ trọng lực',3:'Vận động hết tầm chống lại trọng lực, không thắng được lực cản',4:'Vận động chống trọng lực và một phần lực cản, yếu hơn bình thường',5:'Sức cơ bình thường, thắng được lực cản tối đa'});
const fim=opt(range(1,7),{1:'Trợ giúp hoàn toàn',2:'Trợ giúp tối đa',3:'Trợ giúp trung bình',4:'Trợ giúp tối thiểu',5:'Giám sát/chuẩn bị',6:'Độc lập có điều chỉnh',7:'Độc lập hoàn toàn'});
const catLabels=['Ho','Đờm trong ngực','Cảm giác nặng ngực','Khó thở khi lên dốc / một tầng cầu thang','Hạn chế hoạt động ở nhà','Tự tin khi rời khỏi nhà','Giấc ngủ','Sức lực / năng lượng'];
const catEnds=[
 ['Tôi hoàn toàn không ho','Tôi ho thường xuyên'],
 ['Tôi không có chút đờm nào trong ngực','Trong ngực tôi có rất nhiều đờm'],
 ['Tôi không có cảm giác nặng ngực','Tôi có cảm giác rất nặng ngực'],
 ['Tôi không khó thở khi lên dốc hoặc một tầng cầu thang','Tôi rất khó thở khi lên dốc hoặc một tầng cầu thang'],
 ['Tôi không bị hạn chế trong các hoạt động ở nhà','Tôi rất bị hạn chế trong các hoạt động ở nhà'],
 ['Tôi tự tin khi rời khỏi nhà mặc dù có bệnh phổi','Tôi không tự tin khi rời khỏi nhà vì bệnh phổi'],
 ['Tôi ngủ ngon giấc','Tôi không ngủ ngon giấc vì bệnh phổi'],
 ['Tôi có rất nhiều sức lực','Tôi gần như không còn sức lực']
];
const actLabels=['Hạn chế hoạt động','Tần suất khó thở','Triệu chứng về đêm / sáng sớm','Sử dụng thuốc cắt cơn','Tự nhận định kiểm soát hen'];
const actOptions=[['Suốt thời gian','Phần lớn thời gian','Một phần thời gian','Ít thời gian','Không bị hạn chế'],['Nhiều hơn 1 lần/ngày','1 lần/ngày','3–6 lần/tuần','1–2 lần/tuần','Không'],['≥4 đêm/tuần','2–3 đêm/tuần','1 đêm/tuần','1–2 lần trong 4 tuần','Không'],['≥3 lần/ngày','1–2 lần/ngày','2–3 lần/tuần','≤1 lần/tuần','Không'],['Không kiểm soát','Kém','Một phần','Tốt','Hoàn toàn']];
const fimLabels=['Ăn uống','Vệ sinh cá nhân','Tắm rửa','Mặc áo','Mặc quần','Vệ sinh khi đi đại tiểu tiện','Kiểm soát bàng quang','Kiểm soát trực tràng','Chuyển giường – ghế – xe lăn','Chuyển tới bồn cầu','Chuyển tới bồn tắm / buồng tắm','Đi bộ / xe lăn','Cầu thang','Hiểu','Diễn đạt','Tương tác xã hội','Giải quyết vấn đề','Trí nhớ'];
const barthelItems=[
 {id:'b0',name:'1. Ăn uống',guide:'Đưa thức ăn từ dụng cụ chứa vào miệng, bao gồm cầm dụng cụ, lấy thức ăn, nhai và nuốt.',options:[['10','10 điểm · Tự ăn độc lập'],['5','5 điểm · Cần trợ giúp một phần'],['0','0 điểm · Cần trợ giúp nhiều / phụ thuộc hoặc nuôi ăn qua ống']]},
 {id:'b1',name:'2. Tắm',guide:'Tự thực hiện quá trình tắm toàn thân sau khi đã chuẩn bị nước và đồ dùng.',options:[['5','5 điểm · Tự tắm độc lập sau khi chuẩn bị'],['0','0 điểm · Cần người khác trợ giúp khi tắm']]},
 {id:'b2',name:'3. Vệ sinh cá nhân',guide:'Rửa mặt, đánh răng, chải tóc, cạo râu và các thao tác chăm sóc cá nhân cơ bản.',options:[['5','5 điểm · Tự thực hiện độc lập'],['0','0 điểm · Cần người khác trợ giúp']]},
 {id:'b3',name:'4. Mặc / cởi quần áo',guide:'Bao gồm mặc/cởi quần áo, cài cúc, kéo khóa, mang giày dép và buộc dây giày.',options:[['10','10 điểm · Tự thực hiện độc lập'],['5','5 điểm · Cần trợ giúp một phần'],['0','0 điểm · Cần trợ giúp nhiều / phụ thuộc']]},
 {id:'b4',name:'5. Kiểm soát đại tiện',guide:'Khả năng tự chủ đại tiện; ghi nhận tình trạng mất kiểm soát và nhu cầu nhắc nhở.',options:[['10','10 điểm · Kiểm soát đại tiện'],['5','5 điểm · Đôi khi không kiểm soát hoặc cần nhắc nhở'],['0','0 điểm · Hoàn toàn không kiểm soát']]},
 {id:'b5',name:'6. Kiểm soát tiểu tiện',guide:'Khả năng tự chủ tiểu tiện; lưu ý trường hợp không tự quản lý được ống thông tiểu.',options:[['10','10 điểm · Kiểm soát tiểu tiện'],['5','5 điểm · Đôi khi không kiểm soát hoặc cần nhắc nhở'],['0','0 điểm · Không kiểm soát hoặc đặt ống thông tiểu']]},
 {id:'b6',name:'7. Sử dụng nhà vệ sinh',guide:'Di chuyển tới nhà vệ sinh, xử lý quần áo, vệ sinh sau đại/tiểu tiện và chỉnh trang.',options:[['10','10 điểm · Tự thực hiện độc lập'],['5','5 điểm · Cần trợ giúp một phần'],['0','0 điểm · Cần trợ giúp nhiều / phụ thuộc']]},
 {id:'b7',name:'8. Di chuyển giường – ghế',guide:'Chuyển từ nằm/ngồi trên giường sang ghế và ngược lại.',options:[['15','15 điểm · Tự chuyển độc lập'],['10','10 điểm · Cần trợ giúp một phần'],['5','5 điểm · Cần trợ giúp nhiều'],['0','0 điểm · Hoàn toàn phụ thuộc']]},
 {id:'b8',name:'9. Đi lại trên mặt phẳng',guide:'Khả năng đi bộ trên mặt phẳng tối thiểu 45 m; đánh giá mức trợ giúp thực tế.',options:[['15','15 điểm · Tự đi độc lập ≥45 m'],['10','10 điểm · Cần trợ giúp một phần'],['5','5 điểm · Cần trợ giúp nhiều'],['0','0 điểm · Hoàn toàn phụ thuộc']]},
 {id:'b9',name:'10. Lên xuống cầu thang',guide:'Khả năng tự lên và xuống liên tục khoảng 10–15 bậc thang.',options:[['10','10 điểm · Tự lên xuống độc lập'],['5','5 điểm · Cần trợ giúp một phần'],['0','0 điểm · Cần trợ giúp nhiều / phụ thuộc']]}
];
const result=(text,detail='',danger=false)=>({text,detail,danger});
function parseBP(value){const match=String(value??'').trim().match(/^(\d{2,3})\s*\/\s*(\d{2,3})$/);return match?{systolic:Number(match[1]),diastolic:Number(match[2])}:null;}
function validPatientMetrics(){const p=state.patient||{},age=Number(p.patientAge),height=Number(p.patientHeight),weight=Number(p.patientWeight),weightEntered=has(p,'patientWeight');const validWeight=!weightEntered||(Number.isFinite(weight)&&weight>=10&&weight<=400);return Number.isFinite(age)&&age>=1&&age<=120&&Number.isFinite(height)&&height>=50&&height<=250&&validWeight&&['Nam','Nữ'].includes(p.patientGender)&&(p.patientGender!=='Nữ'||(weightEntered&&Number.isFinite(weight)&&weight>=10&&weight<=400));}
function predicted6MWD(method='byt2026'){
 const p=state.patient||{},age=Number(p.patientAge),height=Number(p.patientHeight),weight=Number(p.patientWeight),gender=p.patientGender;
 if(method==='enright1998'){
  if(!Number.isFinite(age)||age<40||age>80||!Number.isFinite(height)||height<50||height>250||!Number.isFinite(weight)||weight<10||weight>400||!['Nam','Nữ'].includes(gender))
   return {value:null,formula:'Enright & Sherrill (1998) được xây dựng trên người trưởng thành khỏe mạnh 40–80 tuổi; cần nhập tuổi, giới tính, chiều cao và cân nặng hợp lệ.'};
  const value=gender==='Nam'?(7.57*height)-(5.02*age)-(1.76*weight)-309:(2.11*height)-(2.29*weight)-(5.78*age)+667;
  const formula=gender==='Nam'?'Nam: (7,57 × chiều cao cm) − (5,02 × tuổi) − (1,76 × cân nặng kg) − 309.':'Nữ: (2,11 × chiều cao cm) − (2,29 × cân nặng kg) − (5,78 × tuổi) + 667.';
  if(!Number.isFinite(value)||value<=0)return {value:null,formula:'Kết quả dự đoán không hợp lệ; kiểm tra lại dữ liệu nhân trắc.'};
  return {value,formula:`Enright & Sherrill 1998 · ${formula} Nghiên cứu tham chiếu trên người khỏe mạnh 40–80 tuổi; chỉ diễn giải khi điều kiện test và quần thể phù hợp.`};
 }
 if(!validPatientMetrics())return {value:null,formula:'Chưa đủ dữ liệu hồ sơ hợp lệ (tuổi 1–120, giới tính, chiều cao 50–250 cm; cân nặng 10–400 kg khi cần theo công thức nữ).'};
 let value,formula;
 if(gender==='Nam'){value=867-(5.71*age)+(1.03*height);formula='Nam: 867 − 5,71 × tuổi + 1,03 × chiều cao (cm), theo QĐ 2131/QĐ-BYT 2026.';}
 else{const bmi=weight/((height/100)**2);value=525-(2.86*age)+(2.71*height)-(6.22*bmi);formula='Nữ: 525 − 2,86 × tuổi + 2,71 × chiều cao (cm) − 6,22 × BMI, theo QĐ 2131/QĐ-BYT 2026.';}
 if(!Number.isFinite(value)||value<=0)return {value:null,formula:'Kết quả dự đoán không hợp lệ; kiểm tra lại tuổi, giới tính, chiều cao và cân nặng.'};return {value,formula};
}
function walkMethod(v){return v?.predMethod||'byt2026';}
function walkPrediction(v){
 const method=walkMethod(v);
 if(method==='manual'){
  if(!has(v,'ref'))return {value:null,formula:'Đã chọn nhập thủ công: nhập quãng đường dự đoán và nguồn phương trình ở phần bên dưới.'};
  return {value:Number(v.ref),formula:`Quãng đường dự đoán do người dùng nhập. Nguồn phương trình: ${String(v.refsrc||'Chưa ghi nguồn')}.`};
 }
 return predicted6MWD(method);
}
function walkSafetyMessages(v){
 const messages=[];if(has(v,'prehr')&&Number(v.prehr)>120)messages.push('CẢNH BÁO: Mạch trước test >120 lần/phút; cần bác sĩ/người phụ trách đánh giá nguy cơ trước khi thực hiện hoặc diễn giải test.');
 const bp=parseBP(v.prebp);if(has(v,'prebp')&&!bp)messages.push('Kiểm tra định dạng huyết áp trước test; nhập theo dạng tâm thu/tâm trương, ví dụ 120/80.');
 if(bp&&(bp.systolic>180||bp.diastolic>100))messages.push(`CẢNH BÁO: Huyết áp trước test ${bp.systolic}/${bp.diastolic} mmHg vượt ngưỡng cần bác sĩ xem xét (>180 tâm thu hoặc >100 tâm trương).`);
 const post=parseBP(v.postbp);if(has(v,'postbp')&&!post)messages.push('Kiểm tra định dạng huyết áp sau test; nhập theo dạng tâm thu/tâm trương, ví dụ 120/80.');return messages;
}
function walkExtra(v){
 if(v.permission!=='Có')return 'Chưa được phép thực hiện nghiệm pháp.';
 if(Number(v.track)<10||Number(v.track)>200)return 'Chiều dài hành lang phải từ 10 đến 200 m.';
 if(Number(v.duration)<360&&!String(v.reason??'').trim())return 'Ghi lý do kết thúc sớm.';
 if(walkMethod(v)==='manual'&&(!has(v,'ref')||!String(v.refsrc??'').trim()))return 'Với phương pháp nhập thủ công, cần nhập cả quãng đường dự đoán và nguồn phương trình.';
 if(has(v,'lowest')){const recorded=['presp','postsp',...range(1,6).map(i=>'sp'+i)].filter(k=>has(v,k)).map(k=>({key:k,value:Number(v[k])}));const higher=recorded.find(item=>Number(v.lowest)>item.value);if(higher)return `SpO₂ thấp nhất (${v.lowest}%) không thể cao hơn ${higher.key} (${higher.value}%). Kiểm tra lại số liệu.`;}
 const track=Number(v.track),partial=has(v,'partial')?Number(v.partial):0;
 if(has(v,'partial')&&partial>=2*track)return 'Quãng đường vòng cuối phải nhỏ hơn 2 lần chiều dài hành lang.';
 if(has(v,'laps')){const calculated=Number(v.laps)*2*track+partial;if(has(v,'dist')&&Math.abs(calculated-Number(v.dist))>2)return `Số vòng và quãng đường không khớp: ${v.laps} × 2 × ${track} + ${partial} = ${calculated.toFixed(1)} m, khác tổng quãng đường đã nhập (${v.dist} m).`;}
 return '';
}
function news(v){
 const n=k=>Number(v[k]),rr=n('rr'),s=n('spo'),bp=n('bp'),hr=n('hr'),t=n('temp'),oxygen=v.oxy==='Có';
 const rrScore=rr<=8||rr>=25?3:rr<=11?1:rr<=20?0:2;
 let spoScore=0;
 if(v.scale==='1'){
  spoScore=s<=91?3:s<=93?2:s<=95?1:0;
 }else{
  // NEWS2 Scale 2: the score depends on whether supplemental oxygen is being given.
  if(s<=83)spoScore=3;
  else if(s<=85)spoScore=2;
  else if(s<=87)spoScore=1;
  else if(s<=92)spoScore=0;
  else if(!oxygen)spoScore=0;
  else if(s<=94)spoScore=1;
  else if(s<=96)spoScore=2;
  else spoScore=3;
 }
 const oxygenScore=oxygen?2:0;
 const bpScore=bp<=90?3:bp<=100?2:bp<=110?1:bp<=219?0:3;
 const hrScore=hr<=40?3:hr<=50?1:hr<=90?0:hr<=110?1:hr<=130?2:3;
 const consciousnessScore=v.alert==='A – Tỉnh táo'?0:3;
 const tempScore=t<=35?3:t<=36?1:t<=38?0:t<=39?1:2;
 const a=[rrScore,spoScore,oxygenScore,bpScore,hrScore,consciousnessScore,tempScore];
 const total=a.reduce((x,y)=>x+y,0),single=a.includes(3);
 const urgency=total>=7?'Tổng điểm ≥7: nguy cơ cao, cần đáp ứng cấp cứu theo quy trình.':total>=5?'Tổng điểm 5–6: nguy cơ trung bình, cần đánh giá khẩn và tăng cường theo dõi.':single?'Có một thông số đạt 3 điểm: cần đánh giá khẩn theo quy trình dù tổng điểm thấp.':'Tổng điểm 0–4: nguy cơ thấp theo NEWS2; vẫn phải đánh giá lâm sàng và theo dõi.';
 return result(`${total}/20 điểm`,
  `Nhịp thở ${rrScore} · SpO₂ ${spoScore} · Oxy ${oxygenScore} · HA tâm thu ${bpScore} · Mạch ${hrScore} · Tri giác ${consciousnessScore} · Nhiệt độ ${tempScore}. ${urgency}`,
  total>=5||single);
}
const defs=[
{id:'news2',title:'NEWS2',sub:'Cảnh báo diễn biến xấu',category:'An toàn & toàn thân',hint:'Dùng cho người lớn, không dùng thay đánh giá cấp cứu. Chỉ chọn SpO₂ Scale 2 khi có suy hô hấp tăng CO₂ được xác nhận và chỉ định của bác sĩ; không mặc định cho mọi COPD.',source:['Royal College of Physicians – NEWS2, chart and escalation guidance','https://www.rcp.ac.uk/resources/national-early-warning-score-news-2/'],fields:[num('rr','Nhịp thở (lần/phút)',1,100),num('spo','SpO₂ (%)',1,100),sel('scale','Thang SpO₂',[['1','Scale 1 – thông thường'],['2','Scale 2 – theo chỉ định bác sĩ']]),sel('oxy','Đang bổ sung oxy?',choices('Không','Có')),txt('flow','Thiết bị / lưu lượng oxy (nếu có)'),num('bp','Huyết áp tâm thu (mmHg)',30,300),num('hr','Mạch (lần/phút)',10,300),num('temp','Nhiệt độ (°C)',25,45,.1),sel('alert','Tri giác ACVPU',choices('A – Tỉnh táo','C – Lú lẫn mới','V – Đáp ứng lời nói','P – Đáp ứng đau','U – Không đáp ứng'))],calc:news,extra:v=>v.scale==='2'&&!v.scaleConfirmed?'Xác nhận có chỉ định của bác sĩ cho SpO₂ Scale 2.':v.oxy==='Có'&&!v.flow?.trim()?'Ghi thiết bị và lưu lượng oxy đang sử dụng.':''},
{id:'gcs',title:'GCS',sub:'Ý thức Glasgow',category:'An toàn & toàn thân',hint:'Đánh giá đáp ứng tốt nhất. NT = không thể kiểm tra, không quy đổi thành 1 và không cộng tổng khi có NT. Báo ngay nếu tri giác giảm mới xuất hiện.',source:['Glasgow Coma Scale – Assessment aid','https://www.glasgowcomascale.org/'],fields:[selCards('e','E – Mở mắt',[['4','4 – Tự nhiên'],['3','3 – Theo âm thanh'],['2','2 – Khi kích thích áp lực'],['1','1 – Không đáp ứng'],['NT','NT – Không thể kiểm tra']]),selCards('v','V – Lời nói',[['5','5 – Định hướng tốt'],['4','4 – Lú lẫn'],['3','3 – Từ rời rạc'],['2','2 – Âm thanh không thành lời'],['1','1 – Không đáp ứng'],['NT','NT – Không thể kiểm tra']]),selCards('m','M – Vận động',[['6','6 – Làm theo lệnh'],['5','5 – Định vị kích thích'],['4','4 – Gấp bình thường, rút lui khỏi kích thích áp lực'],['3','3 – Gấp bất thường'],['2','2 – Duỗi'],['1','1 – Không đáp ứng'],['NT','NT – Không thể kiểm tra']]),txt('ntReason','Lý do không thể kiểm tra (nếu có)',false)],calc:v=>{const parts=[['e',4],['v',5],['m',6]],nt=parts.some(([k])=>v[k]==='NT'),reduced=parts.some(([k,max])=>v[k]!=='NT'&&Number(v[k])<max),s=`E${v.e} V${v.v} M${v.m}`;if(nt)return result(s,`Không tính tổng vì có thành phần NT. ${reduced?'CẢNH BÁO: Có thành phần đánh giá được thấp hơn mức tối đa; cần đánh giá và theo dõi giảm ý thức.':''} ${v.ntReason?`Lý do NT: ${v.ntReason}`:''}`.trim(),true);const t=sum(v,['e','v','m']);return result(`${t}/15 — ${s}`,t===15?'Điểm tối đa.':'Giảm điểm ý thức; đối chiếu mức nền và báo nhân viên phụ trách khi thay đổi.',t<15)}},
{id:'bmi',title:'BMI',sub:'Dinh dưỡng & thể trạng',category:'An toàn & toàn thân',hint:'Phân loại BMI người lớn theo WHO chung và ngưỡng tham chiếu Châu Á–Thái Bình Dương. Trong COPD, BMI <21 kg/m² là dấu hiệu cần lưu ý nguy cơ dinh dưỡng; đánh giá thêm sụt cân và khối cơ.',source:['WHO – BMI / dinh dưỡng','https://apps.who.int/nutrition/landscape/help.aspx?helpid=420'],fields:[num('kg','Cân nặng hiện tại (kg)',10,400,.1),num('cm','Chiều cao (cm)',50,250,.1),num('old','Cân nặng 6 tháng trước (kg)',10,400,.1,false)],calc:v=>{const b=Number(v.kg)/((Number(v.cm)/100)**2),loss=has(v,'old')?((Number(v.old)-Number(v.kg))/Number(v.old))*100:null;const who=b<18.5?'Thiếu cân':b<25?'Bình thường':b<30?'Thừa cân':'Béo phì';const asia=b<18.5?'Thiếu cân':b<23?'Bình thường':b<25?'Thừa cân / nguy cơ tăng':b<30?'Béo phì độ I':'Béo phì độ II';const notes=[`WHO chung: ${who}.`,`Châu Á–TBD: ${asia}.`];let danger=false;if(b<21){notes.push('CẢNH BÁO COPD: BMI <21 kg/m², cần đánh giá nguy cơ suy dinh dưỡng và khối cơ.');danger=true;}if(loss!==null){notes.push(`Thay đổi cân nặng 6 tháng: ${loss.toFixed(1)}% ${loss>=10?'— giảm ≥10%, nguy cơ dinh dưỡng đáng lưu ý.':loss>=5?'— giảm ≥5%, cần đánh giá nguy cơ suy dinh dưỡng.':loss>0?'— giảm cân dưới 5%.':'— không ghi nhận giảm cân.'}`);if(loss>=5)danger=true;}return result(`${b.toFixed(2)} kg/m²`,notes.join(' '),danger)}},
{id:'mmrc',title:'mMRC',sub:'Khó thở khi hoạt động · 5 mức độ',category:'Triệu chứng hô hấp',hint:'Chọn MỘT mô tả phù hợp nhất với mức khó thở thường ngày của người bệnh. Không yêu cầu người bệnh đi thử để lấy điểm. Có thể ghi thêm điểm nền trước đợt cấp để so sánh, nếu có dữ liệu.',source:['Bộ Y tế – QĐ 2131/QĐ-BYT 2026, Phụ lục 3','https://qlcl.net/van-ban/2131qd-byt'],fields:[sel('score','Mức khó thở hiện tại',[['0','0 — Chỉ khó thở khi gắng sức mạnh'],['1','1 — Thở gấp khi đi vội trên đường bằng hoặc lên dốc nhẹ'],['2','2 — Đi chậm hơn người cùng tuổi vì khó thở hoặc phải dừng lại để thở khi đi cùng tốc độ trên đường bằng'],['3','3 — Phải dừng lại để thở sau khoảng 100 m hoặc vài phút đi bộ trên đường bằng'],['4','4 — Quá khó thở để rời khỏi nhà hoặc khó thở khi thay quần áo']]),sel('baseline','Điểm trước đợt cấp (nếu biết)',opt(range(0,4)),false)],calc:v=>result(`mMRC ${v.score}/4`,Number(v.score)>=2?'mMRC ≥2: nhiều triệu chứng khó thở.': 'mMRC 0–1: ít triệu chứng khó thở.') },
{id:'cat',title:'CAT',sub:'Ảnh hưởng của COPD · 8 câu / 40 điểm',category:'Triệu chứng hô hấp',hint:'Người bệnh tự chọn MỘT mức 0–5 cho mỗi câu, dựa trên tình trạng hiện tại. Mức 0 tương ứng mô tả bên trái; mức 5 tương ứng mô tả bên phải. Đây là bản điền số hóa để hỗ trợ ghi nhận; khi cần bảo đảm tính chuẩn hóa, đối chiếu phiếu CAT tiếng Việt chính thức.',source:['CAT official Vietnamese questionnaire; Bộ Y tế QĐ 2131/QĐ-BYT 2026, Phụ lục 2','https://www.catestonline.org/content/dam/global/catestonline/questionnaires/Vietnamese_CAT_combined.pdf'],sourceExtra:[['Bộ Y tế – Hướng dẫn COPD 2026','https://qlcl.net/van-ban/2131qd-byt']],fields:catLabels.map((l,i)=>sel('q'+i,`${i+1}. ${l}`,opt(range(0,5),{0:catEnds[i][0],5:catEnds[i][1]}))),calc:v=>{let n=sum(v,catLabels.map((_,i)=>'q'+i));let band=n<=10?'Ít ảnh hưởng (0–10)':n<=20?'Ảnh hưởng trung bình (11–20)':n<=30?'Ảnh hưởng nặng (21–30)':'Ảnh hưởng rất nặng (31–40)';let threshold=n<10?'Khi phân nhóm GOLD ABE: CAT <10 thuộc mức ít triệu chứng.':n<20?'Khi phân nhóm GOLD ABE: CAT ≥10 thuộc mức nhiều triệu chứng; chưa đạt ngưỡng ≥20.':'Khi phân nhóm GOLD ABE: CAT ≥20 thuộc mức rất nhiều triệu chứng.';let note=n===10?' Lưu ý: phụ lục CAT mô tả 0–10 là ít ảnh hưởng, trong khi ngưỡng phân nhóm ABE xếp CAT ≥10 vào nhóm nhiều triệu chứng; dùng ngưỡng ABE khi phân nhóm.':'';return result(`${n}/40 điểm`,`${band}. ${threshold}${note} Điểm càng cao, ảnh hưởng của COPD càng lớn.`)}},
{id:'abe',title:'GOLD ABE 2026',sub:'Phân nhóm COPD theo triệu chứng và đợt cấp',category:'Đánh giá COPD tổng hợp',hint:'Phân nhóm ABE theo Hướng dẫn COPD Bộ Y tế 2026. Có từ 1 đợt cấp trung bình hoặc nặng trong 12 tháng qua: nhóm E. Nếu không có đợt cấp trung bình/nặng: nhóm A khi CAT <10 và mMRC 0–1; nhóm B khi CAT ≥10 hoặc mMRC ≥2. Nếu chỉ có một thang triệu chứng, kết luận nhóm A chỉ là tạm tính.',source:['Bộ Y tế – QĐ 2131/QĐ-BYT 2026, mục 1.4.2–1.4.4','https://qlcl.net/van-ban/2131qd-byt'],fields:[num('catScore','Điểm CAT /40 (nếu đã đánh giá)',0,40,1,false),num('mmrcScore','Điểm mMRC /4 (nếu đã đánh giá)',0,4,1,false),num('moderate','Số đợt cấp mức độ trung bình trong 12 tháng qua',0,20,1),num('severe','Số đợt cấp mức độ nặng trong 12 tháng qua',0,20,1)],extra:v=>Number(v.moderate)+Number(v.severe)>=1?'':(!has(v,'catScore')&&!has(v,'mmrcScore')?'Nhập ít nhất một điểm CAT hoặc mMRC, trừ khi đã có ≥1 đợt cấp trung bình/nặng để xếp nhóm E.':''),calc:v=>{const exac=Number(v.moderate)+Number(v.severe);if(exac>=1)return result('GOLD nhóm E',`Có ${v.moderate} đợt cấp trung bình và ${v.severe} đợt cấp nặng trong 12 tháng qua. Chỉ cần ≥1 đợt cấp trung bình hoặc nặng để xếp nhóm E theo QĐ 2131/QĐ-BYT 2026. ${has(v,'catScore')||has(v,'mmrcScore')?'Điểm triệu chứng vẫn được khuyến nghị nhập để theo dõi.':'Khuyến nghị bổ sung CAT và mMRC để theo dõi triệu chứng.'}`,true);const hasCat=has(v,'catScore'),hasMmrc=has(v,'mmrcScore');const high=(hasCat&&Number(v.catScore)>=10)||(hasMmrc&&Number(v.mmrcScore)>=2);const lowCat=hasCat&&Number(v.catScore)<10,lowMmrc=hasMmrc&&Number(v.mmrcScore)<2;const provisional=!high&&((lowCat&&!hasMmrc)||(lowMmrc&&!hasCat));const details=['Không ghi nhận đợt cấp trung bình/nặng trong 12 tháng qua.'];if(hasCat)details.push(`CAT ${v.catScore}/40 (${Number(v.catScore)>=10?'≥10':'<10'}).`);if(hasMmrc)details.push(`mMRC ${v.mmrcScore}/4 (${Number(v.mmrcScore)>=2?'≥2':'0–1'}).`);if(high)details.push('Có ít nhất một ngưỡng triệu chứng cao (CAT ≥10 hoặc mMRC ≥2), xếp nhóm B.');else if(provisional)details.push('Nhóm A tạm tính theo thang hiện có; nếu đánh giá thang còn lại vượt ngưỡng (CAT ≥10 hoặc mMRC ≥2), chuyển sang nhóm B.');else details.push('CAT <10 và mMRC 0–1, xếp nhóm A.');return result(high?'GOLD nhóm B':'GOLD nhóm A',details.join(' '),false)}},{id:'act',title:'ACT',sub:'Kiểm soát hen phế quản',category:'Triệu chứng hô hấp',hint:'Chỉ áp dụng cho người bệnh có chẩn đoán hen phế quản (thường từ 12 tuổi), hồi cứu 4 tuần. Nếu không có hoặc chưa xác định hen, chọn “Không áp dụng”. Nhập điểm từ phiếu ACT hợp lệ; ứng dụng không thay thế bản câu hỏi được cấp phép.',source:['ATS – ACT','https://www.thoracic.org/members/assemblies/assemblies/srn/questionaires/act.php'],fields:[selCards('asthma','Bệnh nhân có chẩn đoán hen?',choices('Có','Không / chưa xác định')),...actLabels.map((l,i)=>selCards('q'+i,`${i+1}. ${l}`,actOptions[i].map((a,j)=>[String(j+1),`${j+1} — ${a}`])))],extra:v=>v.asthma!=='Có'?'ACT không áp dụng khi không có hoặc chưa xác định chẩn đoán hen. Chọn “Không áp dụng” và ghi lý do.':'',calc:v=>{const n=sum(v,actLabels.map((_,i)=>'q'+i));if(n===25)return result('25/25 điểm','Kiểm soát hen hoàn toàn.');if(n>=20)return result(`${n}/25 điểm`,'Kiểm soát hen tốt.');if(n>=16)return result(`${n}/25 điểm`,'CẢNH BÁO NHẸ: Chưa kiểm soát tốt; cần rà soát triệu chứng, tuân thủ và kỹ thuật dùng thuốc.',false);return result(`${n}/25 điểm`,'Kiểm soát hen rất kém; cần đánh giá lại sớm theo hướng dẫn chuyên môn.',true)}},
{id:'borg',title:'Borg CR10',sub:'Khó thở và mỏi cơ 0–10',category:'Triệu chứng hô hấp',hint:'Bệnh nhân tự lượng giá khó thở và mỏi chân riêng biệt. Có thể đánh giá lúc nghỉ, không cần gắng sức khi đang sốt.',source:['Bộ Y tế – QĐ 2131/QĐ-BYT 2026, Phụ lục 8 (Borg CR10)','https://qlcl.net/van-ban/2131qd-byt'],sourceExtra:[['NIH NINDS – Borg Rating of Perceived Exertion','https://cde-fe.ninds.nih.gov/ninds/noc-report/F1805/Borg%20Rating%20of%20Perceived%20Exertion%20%28RPE%29%20Scale']],fields:[sel('context','Thời điểm',choices('Lúc nghỉ','Trong vận động','Sau vận động')),selCards('dysp','Mức độ khó thở',cr),selCards('fatigue','Mức độ mỏi chân',cr)],calc:v=>result(`Khó thở ${v.dysp}/10 · Mỏi chân ${v.fatigue}/10`,v.context)},
{id:'vas',title:'VAS đau',sub:'Cường độ đau',category:'Triệu chứng hô hấp',hint:'Đo khoảng cách bệnh nhân đánh dấu trên đường VAS dài 10 cm (0 = không đau; 10 = đau tối đa). Nếu chỉ hỏi số 0–10 bằng lời, đó là NRS, không phải VAS.',source:['European Society for Emergency Medicine – Acute Pain Guideline, VAS 100 mm','https://eusem.org/images/EUSEM_EPI_GUIDELINES_MARCH_2020.pdf'],fields:[slider('pain','Mức đau hiện tại trên đường VAS 100 mm',0,10,.1,true,'cm',{min:'0 cm · Không đau',max:'10 cm · Đau tệ nhất có thể tưởng tượng',help:'Kéo nút hoặc chạm trên đường trượt tại vị trí người bệnh chỉ. Bản số hiển thị cm và quy đổi mm; VAS giấy chuẩn là đường ngang 100 mm không có vạch chia.'}),txt('location','Vị trí đau'),sel('timing','Thời điểm / hoàn cảnh đau',choices('Lúc nghỉ','Khi vận động','Khi ho hoặc hít sâu','Liên tục')),txt('trigger','Yếu tố làm tăng / giảm đau')],calc:v=>{const mm=Number(v.pain)*10;return result(`${mm.toFixed(0)} mm / 100 mm (${Number(v.pain).toFixed(1)} cm)`,mm===0?'Không đau.':'Cường độ đau được đo từ mốc 0 đến vị trí người bệnh đánh dấu trên đường VAS.')}},
{id:'rpe',title:'Borg RPE 6–20',sub:'Mức độ gắng sức toàn thân',category:'Khả năng vận động',hint:'Tự lượng giá mức gắng sức tại thời điểm ghi. Không yêu cầu vận động chỉ để lấy điểm khi bệnh nhân đang sốt/chưa ổn định.',source:['British Heart Foundation – Borg RPE Scale 6–20','https://www.bhf.org.uk/-/media/files/information-and-support/cardiac-rehab/rpescale.pdf'],fields:[sel('context','Thời điểm',choices('Lúc nghỉ','Trong vận động','Sau vận động')),slider('score','Mức độ gắng sức theo Borg RPE',6,20,1,true,'điểm',{min:'6 · Không gắng sức',max:'20 · Gắng sức tối đa',ticks:range(6,20),anchors:[['6','Không gắng sức'],['7','Cực nhẹ'],['9','Rất nhẹ'],['11','Nhẹ'],['13','Hơi nặng'],['15','Nặng'],['17','Rất nặng'],['19','Cực nặng'],['20','Tối đa']],help:'Chọn mức bệnh nhân tự cảm nhận tại đúng thời điểm ghi nhận; không tạo gắng sức chỉ để lấy điểm.'}),txt('activity','Hoạt động đang / vừa thực hiện')],calc:v=>{const n=Number(v.score),labels={6:'Không gắng sức',7:'Cực nhẹ',9:'Rất nhẹ',11:'Nhẹ',13:'Hơi nặng',15:'Nặng',17:'Rất nặng',19:'Cực nặng',20:'Gắng sức tối đa'};const band=labels[n]||'Mức trung gian giữa các mô tả chuẩn';return result(`${v.score}/20 điểm`,`${v.context} · ${band}. Ghi nhận cùng hoạt động, triệu chứng và dấu hiệu sinh tồn.`)}},
{id:'walk',title:'6MWT',sub:'Nghiệm pháp đi bộ 6 phút',category:'Khả năng vận động',guard:true,hint:'Nghiệm pháp gắng sức; chỉ thực hiện khi đã sàng lọc chống chỉ định, người bệnh ổn định, có nhân viên được đào tạo giám sát và phương tiện xử trí cấp cứu. Chống chỉ định tuyệt đối theo hướng dẫn Bộ Y tế 2026: đau ngực không ổn định hoặc nhồi máu cơ tim trong 1 tháng gần đây. Cần bác sĩ xem xét nếu mạch nghỉ >120 lần/phút, HA tâm thu >180 mmHg hoặc tâm trương >100 mmHg. Hành lang thẳng, phẳng, khuyến nghị ≥30 m; cho phép ghi nhận 10–200 m nhưng cần thận trọng khi <30 m. Ghi rõ oxy, dụng cụ trợ giúp, số vòng, thời gian nghỉ, SpO₂ thấp nhất và Borg trước/sau. Dừng ngay nếu đau ngực, khó thở dữ dội không hồi phục, co thắt chân, choáng/lảo đảo, vã mồ hôi hoặc tái nhợt; dừng khi SpO₂ <80% theo ERS/ATS. Đồng hồ vẫn chạy khi người bệnh nghỉ; ghi thời điểm nghỉ và đi lại. Chiều dài hành lang nhập theo một chiều; một vòng hoàn chỉnh là lượt đi và về.',source:['Bộ Y tế – QĐ 2131/QĐ-BYT 2026, Phụ lục 8','https://qlcl.net/van-ban/2131qd-byt'],sourceExtra:[['ERS/ATS Technical Standard 2014','https://publications.ersnet.org/content/erj/44/6/1428'],['Enright & Sherrill 1998 · PubMed','https://pubmed.ncbi.nlm.nih.gov/9817683/']],fields:[sel('permission','Đã sàng lọc chống chỉ định và được bác sĩ / người phụ trách cho phép?',choices('Có','Chưa')),num('track','Chiều dài hành lang một chiều (m)',10,200,.5),num('dist','Tổng quãng đường thực tế (m)',0,2000,.1),num('laps','Số vòng hoàn chỉnh (nếu có)',0,100,1,false),num('partial','Quãng đường vòng cuối (m; nếu có)',0,400,.1,false),num('duration','Thời gian thực hiện (giây)',0,360),num('rest','Số lần nghỉ',0,100),num('resttime','Tổng thời gian nghỉ (giây)',0,360,1,false),txt('reason','Lý do nghỉ / dừng sớm'),txt('assist','Oxy thường ngày và khi test; lưu lượng, dụng cụ, cách mang theo',true),group('Trước nghiệm pháp · sau nghỉ ít nhất 10 phút'),num('prehr','Mạch trước (lần/phút)',10,300),num('presp','SpO₂ trước (%)',1,100),txt('prebp','Huyết áp trước (mmHg, dạng 120/80)',true),num('prerr','Nhịp thở trước (lần/phút)',1,100),sel('predy','Borg khó thở trước',cr),sel('prefat','Borg mệt chân trước',cr),group('Trong nghiệm pháp · ghi SpO₂ và mạch theo phút nếu có'),...range(1,6).flatMap(i=>[num('sp'+i,`SpO₂ phút ${i} (%)`,1,100,1,false),num('hr'+i,`Mạch phút ${i} (lần/phút)`,10,300,1,false)]),num('lowest','SpO₂ thấp nhất trong test (%)',1,100),txt('events','Diễn biến / triệu chứng trong test'),group('Sau nghiệm pháp'),num('posthr','Mạch ngay sau (lần/phút)',10,300),num('postsp','SpO₂ ngay sau (%)',1,100),txt('postbp','Huyết áp sau (mmHg, dạng 120/80)',true),num('postrr','Nhịp thở sau (lần/phút)',1,100),sel('postdy','Borg khó thở sau',cr),sel('postfat','Borg mệt chân sau',cr),num('recovery','Thời gian hồi phục (phút)',0,120,.1,false),selCards('predMethod','Phương pháp tính 6MWD dự đoán',[['byt2026','Bộ Y tế · QĐ 2131/2026'],['enright1998','Enright & Sherrill · 1998'],['manual','Nhập từ phương trình khác']],true),num('ref','Quãng đường dự đoán (m; nhập khi chọn phương pháp thủ công)',1,2000,.1,false),num('prevDist','Quãng đường lần đánh giá trước (m; nếu có)',0,2000,.1,false),txt('refsrc','Nguồn phương trình dự đoán (bắt buộc khi nhập thủ công)'),txt('complication','Biến chứng / xử trí (nếu có)'),txt('conclusion','Nhận xét / kết luận lâm sàng')],extra:walkExtra,calc:v=>{
 const prediction=walkPrediction(v),predicted=prediction.value,safety=walkSafetyMessages(v);
 let detail=`${Number(v.duration)<360?'Kết thúc sớm; ghi rõ lý do và không xem như test đủ 6 phút. ':''}${Number(v.track)<30?'Hành lang dưới 30 m; ghi rõ điều kiện và thận trọng khi so sánh. ':''}SpO₂ thấp nhất ${v.lowest}%; giảm ${(Number(v.presp)-Number(v.lowest)).toFixed(0)} điểm % so với trước test. ${has(v,'resttime')?'Tổng thời gian nghỉ '+v.resttime+' giây. ':''}`;
 if(has(v,'laps')){const partial=has(v,'partial')?Number(v.partial):0,calculated=Number(v.laps)*2*Number(v.track)+partial;detail+=`Đối chiếu quãng đường: ${v.laps} vòng × 2 × ${v.track} m + đoạn cuối ${partial} m = ${calculated.toFixed(1)} m. `;}
 if(predicted&&predicted>0){detail+=`Quãng đường dự đoán ${predicted.toFixed(1)} m; đạt ${(Number(v.dist)/predicted*100).toFixed(1)}% dự đoán. ${prediction.formula}`;}
 else detail+=prediction.formula;
 if(has(v,'prevDist')){const delta=Number(v.dist)-Number(v.prevDist);detail+=` Thay đổi so với lần trước: ${delta>=0?'+':''}${delta.toFixed(0)} m.`;}
 if(Number(v.lowest)<80)detail+=' SpO₂ <80%: kiểm tra quy trình dừng test và xử trí.';
 if(Number(v.duration)<360)detail+=' Nghiệm pháp kết thúc trước 6 phút.';
 if(safety.length)detail+=' '+safety.join(' ');
 return result(`${v.dist} m / ${v.duration} giây`,detail,Number(v.lowest)<80||Number(v.duration)<360||safety.length>0)
}},
{id:'fim',title:'FIM',sub:'Độc lập chức năng · 18 mục',category:'Khả năng vận động',hint:'Ghi điểm dựa trên phiếu FIM chuẩn và quan sát hoạt động thực tế. 7 độc lập hoàn toàn; 6 có điều chỉnh; 5 giám sát; 4–1 mức trợ giúp tăng dần. Đây là công cụ nhập điểm hỗ trợ học tập, không phải bản FIM được cấp phép.',source:['',''],fields:fimLabels.flatMap((l,i)=>[...([0,6,8,11,13,15].includes(i)?[group(({0:'Tự chăm sóc',6:'Kiểm soát cơ tròn',8:'Dịch chuyển',11:'Di chuyển',13:'Giao tiếp',15:'Nhận thức xã hội'})[i])]:[]),sel('q'+i,`${i+1}. ${l}`,fim)]),calc:v=>result(`${sum(v,fimLabels.map((_,i)=>'q'+i))}/126 điểm`,`Vận động ${sum(v,range(0,12).map(i=>'q'+i))}/91 · Nhận thức ${sum(v,range(13,17).map(i=>'q'+i))}/35. Điểm cao hơn phản ánh độc lập hơn; xem từng mục.`)},
 {id:'barthel',title:'Barthel',sub:'Chỉ số độc lập hoạt động hằng ngày · 10 mục / 100 điểm',category:'Khả năng vận động',hint:'Đánh giá 10 hoạt động sinh hoạt hằng ngày dựa trên khả năng thực hiện thực tế. Chọn một mức điểm cho mỗi mục. Theo WS/T 431—2023: ≤40 phụ thuộc nặng; 41–60 phụ thuộc trung bình; 61–99 phụ thuộc nhẹ; 100 không phụ thuộc. Đây là mức tự chăm sóc theo Barthel, không tự động thay thế quyết định phân cấp chăm sóc của cơ sở.',source:['WS/T 431—2023 · Phụ lục A: Barthel Index','https://www.nhc.gov.cn/wjw/pjl/202309/7e933e1560ef4b5c970db5facb74db63/files/1739783480846_74444.pdf'],fields:barthelItems.map(item=>selCards(item.id,item.name,item.options,true)),calc:v=>{const total=sum(v,barthelItems.map(item=>item.id));const band=total<=40?'Phụ thuộc nặng (≤40 điểm) · cần người khác chăm sóc toàn bộ':total<=60?'Phụ thuộc trung bình (41–60 điểm) · phần lớn cần người khác chăm sóc':total<=99?'Phụ thuộc nhẹ (61–99 điểm) · cần hỗ trợ một phần':'Không phụ thuộc (100 điểm) · không cần trợ giúp theo các mục Barthel';return result(`${total}/100 điểm`,band+' Đánh giá theo thực tế thực hiện từng hoạt động; ghi chú các yếu tố ảnh hưởng và điều kiện hỗ trợ.')}},
{id:'mrc',title:'MRC sức cơ',sub:'MRC Sum Score · 6 nhóm cơ hai bên / 60 điểm',category:'Khả năng vận động',guard:true,hint:'Đánh giá 6 nhóm cơ hai bên theo bậc 0–5. Tổng điểm <48/60 có thể gợi ý yếu cơ có ý nghĩa lâm sàng / ICU-acquired weakness trong bối cảnh hồi sức; không áp dụng ngưỡng này độc lập ngoài bối cảnh phù hợp. Chênh lệch tổng hai bên ≥3 điểm cần đánh giá bất đối xứng và từng nhóm cơ.',source:['UKRI – MRC Muscle Scale','https://www.ukri.org/councils/mrc/facilities-and-resources/find-an-mrc-facility-or-resource/mrc-muscle-scale/'],sourceExtra:[['Australian Blood Authority – MRC Sum Score','https://criteria.blood.gov.au/NeurologicalScales']],fields:[...['Dạng vai','Gấp khuỷu','Duỗi cổ tay','Gấp háng','Duỗi gối','Gấp mu cổ chân'].flatMap((name,i)=>[sel(`r${i}`,`${name} – Phải`,mrc),sel(`l${i}`,`${name} – Trái`,mrc)])],calc:v=>{const right=range(0,5).reduce((a,i)=>a+Number(v['r'+i]),0),left=range(0,5).reduce((a,i)=>a+Number(v['l'+i]),0),total=right+left,diff=Math.abs(right-left),notes=[`Bên phải ${right}/30 · Bên trái ${left}/30 · Chênh lệch ${diff} điểm.`];let danger=false;if(total<48){notes.push('CẢNH BÁO: Tổng điểm <48/60; gợi ý yếu cơ có ý nghĩa lâm sàng / ICU-AW khi phù hợp bối cảnh hồi sức.');danger=true;}if(diff>=3){notes.push('CẢNH BÁO: Chênh lệch hai bên ≥3 điểm; đánh giá thêm bất đối xứng và từng nhóm cơ.');danger=true;}return result(`${total}/60 điểm`,notes.join(' '),danger)}},
{id:'chest',title:'Giãn nở lồng ngực',sub:'Biên độ hô hấp tại 1 hoặc 3 mốc',category:'Khám chuyên biệt',guard:true,hint:'Đo bằng thước dây ở cùng tư thế và cùng mốc giải phẫu. Có thể ghi 3 mốc chuẩn (nách, ngang núm vú, mũi ức) hoặc chọn một mốc tùy chọn. Chênh lệch chu vi hít vào tối đa và thở ra tối đa <2,5 cm gợi ý biên độ giãn nở giảm; diễn giải theo tuổi, giới, thể trạng và bệnh cảnh.',source:['Hướng dẫn thăm khám PHCN hô hấp; ghi nhận theo quy trình cơ sở',''],fields:[sel('mode','Cách đo',choices('3 mốc chuẩn','1 mốc tùy chọn')),sel('site','Mốc đo (khi chọn 1 mốc)',choices('Nách','Ngang núm vú','Mũi ức','Khác'),false),txt('customSite','Tên mốc khác (nếu chọn Khác)',false),num('in1','Nách – Chu vi hít vào tối đa (cm)',30,250,.1,false),num('out1','Nách – Chu vi thở ra tối đa (cm)',30,250,.1,false),num('in2','Ngang núm vú – Chu vi hít vào tối đa (cm)',30,250,.1,false),num('out2','Ngang núm vú – Chu vi thở ra tối đa (cm)',30,250,.1,false),num('in3','Mũi ức – Chu vi hít vào tối đa (cm)',30,250,.1,false),num('out3','Mũi ức – Chu vi thở ra tối đa (cm)',30,250,.1,false)],extra:v=>{const indexes=v.mode==='3 mốc chuẩn'?[1,2,3]:v.mode==='1 mốc tùy chọn'?[1]:[];if(!indexes.length)return 'Chọn cách đo: 3 mốc chuẩn hoặc 1 mốc tùy chọn.';if(v.mode==='1 mốc tùy chọn'&&!has(v,'site'))return 'Chọn mốc giải phẫu cần đo.';if(v.mode==='1 mốc tùy chọn'&&v.site==='Khác'&&!String(v.customSite??'').trim())return 'Ghi tên mốc giải phẫu tùy chọn.';for(const i of indexes){if(!has(v,'in'+i)||!has(v,'out'+i))return `Nhập đủ chu vi hít vào và thở ra tại mốc ${i}.`;if(Number(v['in'+i])<Number(v['out'+i]))return `Chu vi hít vào không được nhỏ hơn chu vi thở ra tại mốc ${i}.`;}return ''},calc:v=>{const indexes=v.mode==='3 mốc chuẩn'?[1,2,3]:[1],names=v.mode==='3 mốc chuẩn'?['Nách','Ngang núm vú','Mũi ức']:[v.site==='Khác'?v.customSite:v.site],values=indexes.map((i,j)=>({name:names[j],delta:Number(v['in'+i])-Number(v['out'+i])})),low=values.filter(x=>x.delta<2.5);return result(values.map(x=>`${x.name}: ${x.delta.toFixed(1)} cm`).join(' · '),`${low.length?`CẢNH BÁO: ${low.map(x=>x.name).join(', ')} có biên độ <2,5 cm, gợi ý giãn nở giảm.`:'Biên độ tại các mốc đo ≥2,5 cm.'} Đối chiếu cùng tư thế, cùng mốc và phương pháp đo.`,low.length>0)}},
{id:'resp',title:'MIP / MEP / PCF',sub:'Sức cơ hô hấp & lực ho',category:'Khám chuyên biệt',guard:true,hint:'Chỉ ghi số đo bằng dụng cụ phù hợp và khi được phép. MIP/MEP ghi độ lớn áp lực (số dương); PCF là lưu lượng đỉnh khi ho. MIP thấp gợi ý yếu cơ hít vào và cần so với giá trị dự đoán/tham chiếu phù hợp tuổi, giới và phương pháp đo. PCF <270 L/phút gợi ý giảm hiệu quả ho; <160 L/phút gợi ý ho không hiệu quả.',source:['Bài giảng PHCN hô hấp; đối chiếu tiêu chuẩn đo của cơ sở',''],fields:[num('mip','MIP (cmH₂O, độ lớn)',0,300,.1,false),num('mep','MEP (cmH₂O)',0,400,.1,false),num('pcf','PCF (L/phút)',0,1000,.1,false),txt('device','Dụng cụ / phương pháp đo',true)],extra:v=>!['mip','mep','pcf'].some(k=>has(v,k))?'Nhập ít nhất một kết quả thực đo.':'',calc:v=>{const parts=['mip','mep','pcf'].filter(k=>has(v,k)).map(k=>`${k.toUpperCase()} ${v[k]} ${k==='pcf'?'L/phút':'cmH₂O'}`),notes=[];let danger=false;if(has(v,'mip'))notes.push('MIP thấp so với giá trị dự đoán/tham chiếu phù hợp gợi ý yếu cơ hít vào; cần đối chiếu phương pháp và quần thể.');if(has(v,'pcf')&&Number(v.pcf)<270)notes.push(Number(v.pcf)<160?'CẢNH BÁO: PCF <160 L/phút, gợi ý ho không hiệu quả.':'PCF <270 L/phút, gợi ý giảm hiệu quả ho.');if(has(v,'pcf')&&Number(v.pcf)<270)danger=true;return result(parts.join(' · '),notes.join(' ')||'Diễn giải theo giá trị tham chiếu, kỹ thuật đo và bệnh cảnh.',danger)}},
{id:'inhaler',title:'Kỹ thuật dụng cụ hít',sub:'Quan sát kỹ thuật sử dụng thuốc',category:'Khám chuyên biệt',hint:'Kiểm tra theo hướng dẫn riêng của đúng thiết bị. Quan sát người bệnh tự thực hiện trước khi hướng dẫn; không áp dụng kỹ thuật pMDI cho DPI hoặc ngược lại.',source:['',''],fields:[txt('device','Tên thuốc / dụng cụ',true),sel('type','Loại thiết bị',choices('pMDI','DPI','SMI','Khác')),...['Chuẩn bị đúng thiết bị','Thở ra trước khi hít (không vào thiết bị)','Ngậm kín đầu ngậm','Kỹ thuật hít phù hợp thiết bị','Nín thở nếu có thể','Xử lý sau sử dụng theo hướng dẫn'].map((l,i)=>sel('q'+i,l,choices('Đúng','Sai','Không áp dụng'))),txt('errors','Lỗi cụ thể / hướng dẫn lại')],calc:v=>{const wrong=range(0,5).filter(i=>v['q'+i]==='Sai').length,guidance={pMDI:'Hít chậm và sâu; phối hợp nhấn bình với thì hít vào, cân nhắc buồng đệm nếu phù hợp.',DPI:'Hít nhanh và mạnh đủ lực để phân tán bột; không thở ra vào dụng cụ.',SMI:'Hít chậm và sâu theo làn sương; phối hợp thao tác kích hoạt theo đúng hướng dẫn thiết bị.',Khác:'Tra cứu hướng dẫn sử dụng của đúng loại thiết bị.'};return result(`${wrong} bước ghi nhận sai`,`${guidance[v.type]||guidance.Khác} Checklist quan sát, không phải thang điểm chuẩn hóa.`,wrong>0)}},
{id:'nutrition',title:'Dinh dưỡng & tâm lý',sub:'Sàng lọc triệu chứng bổ sung',category:'Khám chuyên biệt',hint:'Ghi nhận để xây dựng mục tiêu ICF; không thay NRS-2002, MUST, MNA hoặc HADS chuẩn hóa.',source:['',''],fields:[sel('appetite','Ăn uống',choices('Bình thường','Giảm ăn','Khó thở khi ăn')),sel('weightloss','Sụt cân không chủ ý',choices('Có','Không','Chưa rõ')),sel('sleep','Giấc ngủ',choices('Tốt','Gián đoạn do ho/khó thở','Khác')),sel('anxiety','Lo âu / sợ khó thở',choices('Có','Không','Chưa rõ')),sel('muscle','Dấu hiệu giảm khối cơ',choices('Có','Không','Chưa rõ')),txt('goal','Mong muốn của bệnh nhân'),txt('more','Kết quả thang chuẩn (nếu đã làm)')],calc:v=>result('Đã ghi nhận sàng lọc','Cân nhắc đánh giá dinh dưỡng hoặc tâm lý chuyên sâu nếu có bất thường.')}
];
const KEY='phcn-ho-hap-v1';let storageOK=true;let state={patient:{},records:{}};try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.patient&&s.records)state=s;}catch(e){storageOK=false;}
let active='news2';const statuses={todo:'Chưa đánh giá',draft:'Đang nhập',done:'Đã đánh giá',defer:'Trì hoãn',na:'Không áp dụng'};const rec=id=>{const record=state.records[id]||(state.records[id]={values:{},status:'todo',note:'',updated:''});if(id==='walk'&&!record.values.predMethod)record.values.predMethod='byt2026';return record;};const current=()=>defs.find(d=>d.id===active);const isAcute=()=>!!state.patient.acute;
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));$('storageStatus').textContent='Đã lưu cục bộ.';}catch(e){storageOK=false;$('storageStatus').textContent='Không lưu được cục bộ; xuất Word trước khi đóng trang.';}}
function validation(d,r){
 for(const f of d.fields){
  if(f.group)continue;
  if(d.id==='act'&&f.id.startsWith('q')&&r.values.asthma!=='Có')continue;
  if(d.id==='walk'&&['ref','refsrc'].includes(f.id)&&walkMethod(r.values)!=='manual')continue;
  let v=r.values[f.id];
  if(f.required&&(!has(r.values,f.id)||!String(v).trim()))return 'Cần nhập: '+f.label;
  if(!has(r.values,f.id))continue;
  if(f.type==='number'||f.type==='range'){
   let n=Number(v);
   if(!Number.isFinite(n)||n<f.min||n>f.max||Math.abs((n-f.min)/f.step-Math.round((n-f.min)/f.step))>1e-6)return 'Giá trị không hợp lệ: '+f.label;
  }
  if(f.options&&!f.options.some(a=>a[0]===v))return 'Lựa chọn không hợp lệ: '+f.label;
 }
 return d.extra?.(r.values)||'';
}
function effective(d,r){return r.status==='done'&&validation(d,r)?'draft':r.status;}
function getResult(d,r){
 if(r.status==='defer'||r.status==='na')return result(statuses[r.status],r.note||'');
 const error=validation(d,r);
 if(error){
  if(d.id==='walk'){
   const safety=walkSafetyMessages(r.values);
   return result('Chưa đủ dữ liệu',`${error}${safety.length?' '+safety.join(' '):''}`,safety.length>0);
  }
  return result('Chưa đủ dữ liệu',error);
 }
 return d.calc(r.values);
}
function renderNav(){
 let query=$('search').value.toLowerCase(),filter=$('filter').value,cat='',html='';
 const glyph={todo:'○',draft:'◐',done:'✓',defer:'Ⅱ',na:'—'};
 for(const d of defs){
  let r=rec(d.id),s=effective(d,r);
  if(!(d.title+' '+d.sub+' '+d.category).toLowerCase().includes(query))continue;
  if(filter==='done'&&s!=='done'||filter==='todo'&&!['todo','draft'].includes(s)||filter==='defer'&&!['defer','na'].includes(s))continue;
  if(cat!==d.category){cat=d.category;html+=`<div class="groupname"><span></span>${esc(cat)}</div>`;}
  html+=`<button class="folder ${active===d.id?'active':''}" data-id="${d.id}"><span class="folder-icon">▤</span><span class="foldertext"><strong>${esc(d.title)}</strong><small>${esc(d.sub)}</small></span><span class="folder-status ${s}" title="${statuses[s]}">${glyph[s]}</span></button>`;
 }
 $('folders').innerHTML=html||'<p class="empty">Không tìm thấy thang đánh giá phù hợp.</p>';
 $('folders').querySelectorAll('button').forEach(b=>b.onclick=()=>{active=b.dataset.id;renderNav();renderDetail();if(innerWidth<=850)$('detail').scrollIntoView({behavior:'smooth',block:'start'});});
 const folderCount=document.querySelector('.folder-count');if(folderCount)folderCount.textContent=defs.length;
  let n=defs.filter(d=>effective(d,rec(d.id))==='done').length;
 $('progressText').textContent=`${n}/${defs.length}`;$('progress').max=defs.length;$('progress').value=n;
 $('doneCount').textContent=n;$('todoCount').textContent=defs.filter(d=>['todo','draft'].includes(effective(d,rec(d.id)))).length;
}
function formatRange(f,v){if(v===undefined||v==='')return 'Chưa chọn';const n=Number(v);return `${Number.isInteger(n)?n:n.toFixed(1)}${f.unit?' '+f.unit:''}`;}

function catFormHTML(values){
 const rows=catLabels.map((label,i)=>`<tr class="cat-row" data-cat-row="${i}">
  <td class="cat-low"><div class="cat-item-no">${i+1}</div><strong>${esc(label)}</strong><span>${esc(catEnds[i][0])}</span></td>
  <td class="cat-choices" aria-label="Chọn điểm cho câu ${i+1}">${range(0,5).map(n=>`<button type="button" class="cat-choice ${String(values['q'+i])===String(n)?'selected':''}" data-choice-field="q${i}" data-choice="${n}" aria-label="Câu ${i+1}, ${n} điểm" aria-pressed="${String(values['q'+i])===String(n)?'true':'false'}">${n}</button>`).join('')}</td>
  <td class="cat-high"><span>${esc(catEnds[i][1])}</span></td>
  <td class="cat-score" data-cat-score="q${i}">${has(values,'q'+i)?`<strong>${esc(values['q'+i])}</strong>`:'—'}</td>
 </tr>`).join('');
 const completed=catLabels.filter((_,i)=>has(values,'q'+i)).length;
 const total=catLabels.reduce((a,_,i)=>a+(has(values,'q'+i)?Number(values['q'+i]):0),0);
 return `<div class="cat-form wide">
  <div class="cat-instruction"><strong>PHIẾU CAT · 8 câu hỏi</strong><span>Đánh dấu một mức duy nhất cho mỗi câu. 0 = mô tả bên trái · 5 = mô tả bên phải.</span></div>
  <div class="cat-example"><b>Ví dụ cách đánh dấu</b><span>Tôi rất vui</span><div class="cat-example-scale">${range(0,5).map(n=>`<i class="${n===1?'marked':''}">${n===1?'×':n}</i>`).join('')}</div><span>Tôi rất buồn</span></div>
  <div class="cat-table-wrap"><table class="cat-table"><thead><tr><th>Triệu chứng / mô tả mức 0</th><th>Chọn 1 mức (0–5)</th><th>Mô tả mức 5</th><th>Điểm</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td colspan="3">TỔNG ĐIỂM · <span data-cat-completed>${completed}</span>/8 câu đã chọn</td><td><span data-cat-total>${total}</span>/40</td></tr></tfoot></table></div>
  <div class="cat-footnote">Chọn một ô duy nhất trong từng hàng. Điểm được cộng tự động; câu chưa chọn sẽ được tính là chưa hoàn thành, không tự mặc định bằng 0.</div>
 </div>`;
}
function mmrcFormHTML(values){
 const descriptions=[
  'Chỉ khó thở khi gắng sức mạnh',
  'Thở gấp khi đi vội trên đường bằng hoặc đi lên dốc nhẹ',
  'Đi bộ chậm hơn người cùng tuổi vì khó thở, hoặc phải dừng lại để thở khi đi cùng tốc độ trên đường bằng',
  'Phải dừng lại để thở sau khoảng 100 m hoặc vài phút đi bộ trên đường bằng',
  'Quá khó thở để rời khỏi nhà hoặc khó thở ngay cả khi thay quần áo'
 ];
 return `<div class="mmrc-form wide">
  <div class="mmrc-heading"><strong>PHIẾU mMRC · Chọn một mức duy nhất</strong><span>Chọn mô tả phù hợp nhất với khó thở thường ngày.</span></div>
  <div class="mmrc-table">${descriptions.map((d,i)=>`<button type="button" class="mmrc-row ${String(values.score)===String(i)?'selected':''}" data-choice-field="score" data-choice="${i}" aria-pressed="${String(values.score)===String(i)?'true':'false'}">
    <span class="mmrc-radio">${String(values.score)===String(i)?'✓':''}</span><span class="mmrc-grade">mMRC ${i}</span><span class="mmrc-description">${esc(d)}</span><span class="mmrc-point">${i} điểm</span>
   </button>`).join('')}</div>
  <div class="mmrc-note">Điểm càng cao, mức độ khó thở càng nhiều. Theo hướng dẫn COPD Bộ Y tế 2026: mMRC 0–1 là ít triệu chứng; mMRC ≥2 là nhiều triệu chứng.</div>
 </div>
 <div class="fields wide">${fieldHTML({id:'baseline',label:'Điểm mMRC trước đợt cấp (nếu biết)',options:opt(range(0,4)),required:false},values.baseline??'')}</div>`;
}

function mrcFormHTML(values){
 const muscles=['Dạng vai','Gấp khuỷu','Duỗi cổ tay','Gấp háng','Duỗi gối','Gấp mu cổ chân'];
 const rows=muscles.map((name,i)=>`<div class="mrc-row">
  <div class="mrc-muscle">${i+1}. ${name}</div>
  ${[['Phải','r'],['Trái','l']].map(([side,prefix])=>`<div class="mrc-side-row"><span>${side}</span><div class="mrc-score-buttons">${range(0,5).map(n=>`<button type="button" class="mrc-score ${String(values[prefix+i])===String(n)?'selected':''}" data-choice-field="${prefix+i}" data-choice="${n}" title="${n} điểm: ${esc(mrc.find(x=>x[0]===String(n))?.[1]||'')}" aria-label="${name} ${side}, ${n} điểm" aria-pressed="${String(values[prefix+i])===String(n)?'true':'false'}">${n}</button>`).join('')}</div><b class="mrc-score-value" data-mrc-value="${prefix+i}">${has(values,prefix+i)?esc(values[prefix+i]):'—'}</b></div>`).join('')}
 </div>`).join('');
 return `<div class="mrc-form wide">
  <div class="mrc-heading"><strong>PHIẾU MRC SUM SCORE · 6 nhóm cơ hai bên</strong><span>Chọn một điểm 0–5 cho từng nhóm cơ ở mỗi bên.</span></div>
  <div class="mrc-legend">${mrc.map(([n,label])=>`<div><b>${n}</b><span>${esc(label)}</span></div>`).join('')}</div>
  <div class="mrc-table">${rows}</div>
  <div class="mrc-footnote">Tổng điểm tối đa 60. MRC Sum Score &lt;48/60 có thể gợi ý yếu cơ có ý nghĩa lâm sàng trong bối cảnh hồi sức; chênh lệch hai bên ≥3 điểm cần đánh giá bất đối xứng. Diễn giải theo bối cảnh và lần đo trước.</div>
 </div>`;
}

function clinicalFaceSVG(level, color='#ffd54f'){
 const n=Number(level);
 const eyeY=25;
 const brows=n>=7?'<path d="M17 18l9 3m21-3l-9 3" stroke="#76532b" stroke-width="2.8" stroke-linecap="round"/>':'';
 const eyes=`<circle cx="22" cy="${eyeY}" r="3" fill="#493b2c"/><circle cx="42" cy="${eyeY}" r="3" fill="#493b2c"/>`;
 let mouth;
 if(n<=1) mouth='<path d="M20 38q12 13 24 0" fill="none" stroke="#754b30" stroke-width="3" stroke-linecap="round"/>';
 else if(n<=3) mouth='<path d="M21 39q11 7 22 0" fill="none" stroke="#754b30" stroke-width="3" stroke-linecap="round"/>';
 else if(n<=5) mouth='<path d="M22 40h20" fill="none" stroke="#754b30" stroke-width="3" stroke-linecap="round"/>';
 else if(n<=7) mouth='<path d="M21 45q11-12 22 0" fill="none" stroke="#754b30" stroke-width="3.5" stroke-linecap="round"/>';
 else if(n<=9) mouth='<ellipse cx="32" cy="42" rx="7" ry="9" fill="#754b30"/><path d="M25 47q7 5 14 0" fill="none" stroke="#fff" stroke-width="2"/>';
 else mouth='<ellipse cx="32" cy="42" rx="9" ry="11" fill="#754b30"/><path d="M24 48q8 7 16 0" fill="none" stroke="#fff" stroke-width="2"/>';
 const sweat=n>=8?'<path d="M52 7q-7 9 0 12q7-3 0-12" fill="#72bce5" stroke="#3d91c2" stroke-width="1"/>':'';
 const tears=n>=9?'<path d="M17 29q-5 8 0 11q5-3 0-11M47 29q-5 8 0 11q5-3 0-11" fill="#62b8e5"/>':'';
 return `<svg class="clinical-face" viewBox="0 0 64 64" role="img" aria-label="Biểu tượng mức ${n}"><circle cx="32" cy="32" r="27" fill="${color}" stroke="#967a39" stroke-width="2"/>${brows}${eyes}${mouth}${sweat}${tears}</svg>`;
}
const vasBands=[
 {score:'0',range:'0',label:'Không đau',color:'#159447',face:0},
 {score:'1–3',range:'1–3',label:'Đau nhẹ',color:'#83bf19',face:2},
 {score:'4–6',range:'4–6',label:'Đau vừa',color:'#e9d51c',face:5},
 {score:'7–9',range:'7–9',label:'Đau nặng',color:'#ed8a16',face:8},
 {score:'10',range:'10',label:'Đau dữ dội nhất',color:'#cf2028',face:10}
];
function vasFormHTML(values,d){
 const chosen=has(values,'pain'),v=chosen?Number(values.pain):5,pct=v*10;
 const nums=range(0,10).map(n=>`<span>${n}</span>`).join('');
 const bands=vasBands.map(b=>`<div class="vas-band"><div class="vas-band-face">${clinicalFaceSVG(b.face,b.color)}</div><strong>${b.label}</strong><small>${b.range}</small></div>`).join('');
 return `<div class="vas-form wide">
  <div class="clinical-scale-heading"><div><span class="clinical-kicker">THANG ĐÁNH GIÁ ĐAU</span><strong>THANG ĐAU TRỰC QUAN · ĐƯỜNG 100 mm</strong></div><span class="clinical-chip">VAS · 100 mm</span></div>
  <details class="vas-visual-details">
   <summary>Hiển thị thang hình minh họa hỗ trợ giải thích</summary>
   <div class="vas-visual-guide">
    <div class="vas-number-line">${nums}</div>
    <div class="vas-spectrum" aria-label="Dải màu mức độ đau từ không đau đến đau dữ dội"></div>
    <div class="vas-band-grid">${bands}</div>
   </div>
  </details>
  <div class="vas-measure-panel">
   <div class="vas-measure-head"><div><strong>ĐƯỜNG ĐO VAS LIÊN TỤC · 100 mm</strong><small>Đề nghị người bệnh chỉ vị trí đau trên đường không chia vạch; chỉ ghi nhận khi người bệnh chạm hoặc kéo tới vị trí lựa chọn.</small></div><div class="vas-live-score"><strong data-range-output="pain">${chosen?v.toFixed(1)+' cm':'Chưa chọn'}</strong><span id="vas-mm-value">${chosen?Math.round(v*10)+' mm':'— mm'}</span></div></div>
   <input class="range-input vas-range ${chosen?'is-touched':'vas-unselected'}" id="field-pain" data-field="pain" type="range" min="0" max="10" step="0.1" value="${v}" style="--range-fill:${chosen?pct:0}%" aria-label="Vị trí đau trên đường VAS 100 mm">
   <div class="vas-endpoints"><span><b>0 mm</b> · Không đau</span><span><b>100 mm</b> · Đau dữ dội nhất có thể tưởng tượng</span></div>
   <div class="vas-footnote">Đường đo liên tục không có vạch chia ở giữa. Dải số và khuôn mặt là hình minh họa tùy chọn, không phải các mức lựa chọn thay thế. Nếu yêu cầu người bệnh chọn trực tiếp một số 0–10 thì đó là NRS, không phải VAS chuẩn.</div>
  </div>
  <div class="fields vas-additional">${fieldHTML(d.fields[1],values.location??'')}${fieldHTML(d.fields[2],values.timing??'')}${fieldHTML(d.fields[3],values.trigger??'')}</div>
 </div>`;
}
function borgMetricHTML(field,label,values){
 const selected=has(values,field)?String(values[field]):'';
 return `<section class="borg-metric">
  <div class="borg-metric-heading"><strong>${label}</strong><span data-borg-status="${field}">${selected?`Đã chọn: ${selected.replace('.',',')}/10`:'Chưa chọn mức'}</span></div>
  <div class="borg-scale-table" role="group" aria-label="${label} – thang Borg CR10">
   ${borgRows.map(row=>`<button type="button" class="borg-scale-row ${row.tone} ${selected===row.v?'selected':''}" data-choice-field="${field}" data-choice="${row.v}" aria-pressed="${selected===row.v?'true':'false'}">
    <span class="borg-score">${row.score}</span><span class="borg-description">${row.desc}</span><span class="borg-face">${row.face===undefined?'':clinicalFaceSVG(row.face,'#e8e5dc')}</span>
   </button>`).join('')}
  </div>
 </section>`;
}
function borgFormHTML(values,d){
 return `<div class="borg-form wide">
  <div class="clinical-scale-heading"><div><span class="clinical-kicker">THANG ĐIỂM GẮNG SỨC TỰ CẢM NHẬN</span><strong>BORG CR10</strong></div><span class="clinical-chip">12 mức · 0–10</span></div>
  <div class="borg-instruction">Chọn một mức phù hợp nhất với cảm nhận của người bệnh. Đánh giá riêng mức khó thở và mức mỏi chân; không tự suy điểm từ biểu cảm khuôn mặt.</div>
  <div class="borg-context">${fieldHTML(d.fields[0],values.context??'')}</div>
  ${borgMetricHTML('dysp','1. MỨC ĐỘ KHÓ THỞ',values)}
  ${borgMetricHTML('fatigue','2. MỨC ĐỘ MỎI CHÂN / MỎI CƠ',values)}
  <div class="borg-footnote">Các mô tả và thứ tự điểm được trình bày theo mẫu Borg CR10 tiếng Việt bạn cung cấp. Chọn đúng cảm nhận tại thời điểm đánh giá và ghi kèm hoạt động / điều kiện đo.</div>
 </div>`;
}

function getCATScoreIfComplete(){
 const values=rec('cat').values;
 if(!catLabels.every((_,i)=>has(values,'q'+i)))return null;
 return sum(values,catLabels.map((_,i)=>'q'+i));
}
function getMRCScoreIfComplete(){
 const values=rec('mmrc').values;
 return has(values,'score')?Number(values.score):null;
}
function actFormHTML(d,r){
 const asthma=r.values.asthma||'';
 const questionFields=d.fields.slice(1);
 return `<div class="act-form wide">
  <div class="fields">${fieldHTML(d.fields[0],asthma)}</div>
  <div id="act-guidance" class="clinical-message" ${asthma==='Có'?'hidden':''}>${asthma==='Không / chưa xác định'?'ACT không áp dụng khi không có hoặc chưa xác định chẩn đoán hen. Hãy ghi lý do và chọn nút “Không áp dụng” bên dưới.':'Chọn tình trạng chẩn đoán hen. Chỉ khi chọn “Có” mới hiển thị 5 câu hỏi ACT.'}</div>
  <div id="act-questions" class="fields" ${asthma==='Có'?'':'hidden'}>${questionFields.map(f=>fieldHTML(f,r.values[f.id]??'')).join('')}</div>
 </div>`;
}
function bmiFormHTML(d,r){
 return `<div class="bmi-form wide">
  <div class="bmi-import-row"><button type="button" class="secondary" id="copyPatientBMI">↓ Lấy chiều cao / cân nặng từ Thông tin lần khám</button><span>Điền nhanh từ hồ sơ phía trên; có thể chỉnh lại tại phiếu BMI.</span></div>
  <div class="fields">${d.fields.map(f=>fieldHTML(f,r.values[f.id]??'')).join('')}</div>
 </div>`;
}
function abeFormHTML(d,r){
 const cat=getCATScoreIfComplete(),mmrc=getMRCScoreIfComplete();
 const hint=cat!==null||mmrc!==null?`Có dữ liệu để lấy tự động: ${cat!==null?`CAT ${cat}/40`:''}${cat!==null&&mmrc!==null?' · ':''}${mmrc!==null?`mMRC ${mmrc}/4`:''}.`:'Chưa có đủ dữ liệu CAT 8 câu hoặc mMRC đã chọn để tự động lấy điểm.'; 
 return `<div class="abe-form wide">
  <div class="fields">${d.fields.map(f=>fieldHTML(f,r.values[f.id]??'')).join('')}</div>
  <div class="abe-import-row"><button type="button" class="secondary" id="pullSymptoms">↙ Tự động lấy điểm từ phiếu CAT &amp; mMRC đã nhập</button><span id="abe-auto-hint">${esc(hint)}</span></div>
 </div>`;
}
function chestFormHTML(d,r){
 const f=id=>d.fields.find(x=>x.id===id),mode=r.values.mode||'';
 const siteFields=['site','customSite'].map(id=>fieldHTML(f(id),r.values[id]??'')).join('');
 const points=[1,2,3].map(i=>`<div class="chest-point" id="chest-point-${i}">
  <strong>${['Nách','Ngang núm vú','Mũi ức'][i-1]}</strong>
  <div class="fields">${['in'+i,'out'+i].map(id=>fieldHTML(f(id),r.values[id]??'')).join('')}</div>
 </div>`).join('');
 return `<div class="chest-form wide">
  <div class="fields">${fieldHTML(f('mode'),mode)}</div>
  <div id="chest-site-fields" ${mode==='1 mốc tùy chọn'?'':'hidden'}>${siteFields}</div>
  <div id="chest-measure-points">${points}</div>
  <p class="field-help">Một mốc: chọn vị trí giải phẫu hoặc nhập tên mốc khác. Ba mốc: ghi riêng nách, ngang núm vú và mũi ức.</p>
 </div>`;
}
function inhalerFormHTML(d,r){
 return `<div class="inhaler-form wide">
  <div class="fields">${d.fields.map(f=>fieldHTML(f,r.values[f.id]??'')).join('')}</div>
  <div class="clinical-message" id="inhaler-guidance">Chọn loại dụng cụ để hiển thị hướng dẫn kỹ thuật hít tương ứng.</div>
 </div>`;
}
function barthelSummaryHTML(values){
 const completed=barthelItems.filter(item=>has(values,item.id)).length;
 const total=barthelItems.reduce((acc,item)=>acc+(has(values,item.id)?Number(values[item.id]):0),0);
 return `<div class="barthel-summary"><div><span>ĐÃ CHỌN</span><strong data-barthel-completed>${completed}/10</strong></div><div><span>TỔNG ĐIỂM</span><strong data-barthel-total>${total}/100</strong></div></div>`;
}
function barthelFormHTML(values){
 const rows=barthelItems.map(item=>{
  const selected=String(values[item.id]??'');
  return `<section class="barthel-item">
   <div class="barthel-item-heading"><strong>${esc(item.name)}</strong><span class="barthel-selected">${selected?`Đã chọn ${selected} điểm`:'Chưa chọn'}</span></div>
   <p>${esc(item.guide)}</p>
   <div class="barthel-options" role="group" aria-label="${esc(item.name)}">
    ${item.options.map(([score,label])=>`<button type="button" class="barthel-option ${selected===score?'selected':''}" data-choice-field="${item.id}" data-choice="${score}" aria-pressed="${selected===score?'true':'false'}"><b>${score}</b><span>${esc(label.replace(/^\d+ điểm · /,''))}</span></button>`).join('')}
   </div>
  </section>`;
 }).join('');
 return `<div class="barthel-form wide">
  <div class="barthel-heading"><div><span class="clinical-kicker">ĐÁNH GIÁ HOẠT ĐỘNG SINH HOẠT HẰNG NGÀY</span><strong>BARTHEL INDEX · 10 MỤC</strong></div><span class="clinical-chip">0–100 điểm</span></div>
  <p class="barthel-instruction">Chọn một mức điểm phù hợp nhất với khả năng thực hiện thực tế của người bệnh ở từng hoạt động. Không chấm dựa trên khả năng giả định hoặc chỉ dẫn bằng lời nếu người bệnh không tự thực hiện được.</p>
  ${rows}
  ${barthelSummaryHTML(values)}
  <div class="barthel-interpretation"><strong>Phân mức tự chăm sóc theo WS/T 431—2023</strong><div><span>≤40: Phụ thuộc nặng</span><span>41–60: Phụ thuộc trung bình</span><span>61–99: Phụ thuộc nhẹ</span><span>100: Không phụ thuộc</span></div><small>Phân mức này là diễn giải theo tiêu chuẩn tham khảo; đối chiếu quy định và quy trình của cơ sở trước khi áp dụng.</small></div>
 </div>`;
}
function walkPredictionHTML(v){
 const prediction=walkPrediction(v),method=walkMethod(v),dist=has(v,'dist')?Number(v.dist):null;
 const percentage=prediction.value!==null&&prediction.value>0&&dist!==null?`<span class="walk-percent">Đạt ${((dist/prediction.value)*100).toFixed(1)}% giá trị dự đoán</span>`:'';
 return `<div class="walk-prediction" id="walk-prediction">
  <div><span class="clinical-kicker">${method==='manual'?'6MWD DỰ ĐOÁN · NHẬP THỦ CÔNG':'6MWD DỰ ĐOÁN · PHƯƠNG TRÌNH ĐÃ CHỌN'}</span><strong>${prediction.value!==null?`${prediction.value.toFixed(1)} m`:'Chưa tính được'}</strong>${percentage}</div>
  <p>${esc(prediction.formula)}</p>
 </div>`;
}
function walkMethodUI(v){
 const method=walkMethod(v);
 const notes={
  byt2026:'Tự tính từ tuổi, giới tính, chiều cao và cân nặng theo phương trình nêu trong Hướng dẫn COPD Bộ Y tế 2026.',
  enright1998:'Tự tính theo Enright & Sherrill (1998), nghiên cứu trên người trưởng thành khỏe mạnh 40–80 tuổi. Cần đủ tuổi, giới tính, chiều cao và cân nặng; không ngoại suy ngoài nhóm tuổi nghiên cứu.',
  manual:'Dùng khi cơ sở áp dụng phương trình khác: nhập quãng đường dự đoán đã tính và ghi rõ tên/tài liệu nguồn. Ứng dụng không tự suy diễn công thức chưa được khai báo.'
 };
 return `<div class="walk-method-panel">
  <div class="walk-method-heading"><strong>PHẦN RIÊNG · LỰA CHỌN CÁCH TÍNH 6MWD DỰ ĐOÁN</strong><span>Chỉ chọn một phương pháp</span></div>
  <div class="fields">${fieldHTML({id:'predMethod',label:'Phương pháp tính',options:[['byt2026','Bộ Y tế · QĐ 2131/2026'],['enright1998','Enright & Sherrill · 1998'],['manual','Nhập từ phương trình khác']],presentation:'cards',required:true},method)}</div>
  <p class="walk-method-note" id="walk-method-note">${esc(notes[method]||notes.byt2026)}</p>
  <div id="walk-manual-fields" class="fields" ${method==='manual'?'':'hidden'}>${fieldHTML({id:'ref',label:'Quãng đường dự đoán (m)',min:1,max:2000,step:.1,type:'number',required:true},v.ref??'')}${fieldHTML({id:'refsrc',label:'Nguồn phương trình / tài liệu',type:'text',required:true},v.refsrc??'')}</div>
 </div>`;
}
function walkFormHTML(d,r){
 const common=d.fields.filter(f=>!['predMethod','ref','refsrc'].includes(f.id));
 return `<div class="walk-form wide">${walkMethodUI(r.values)}${walkPredictionHTML(r.values)}<div class="fields">${common.map(f=>fieldHTML(f,r.values[f.id]??'')).join('')}</div></div>`;
}
function renderFields(d,r){
 if(d.id==='barthel')return barthelFormHTML(r.values);
 if(d.id==='cat')return catFormHTML(r.values);
 if(d.id==='mmrc')return mmrcFormHTML(r.values);
 if(d.id==='mrc')return mrcFormHTML(r.values);
 if(d.id==='vas')return vasFormHTML(r.values,d);
 if(d.id==='borg')return borgFormHTML(r.values,d);
 if(d.id==='act')return actFormHTML(d,r);
 if(d.id==='bmi')return bmiFormHTML(d,r);
 if(d.id==='abe')return abeFormHTML(d,r);
 if(d.id==='chest')return chestFormHTML(d,r);
 if(d.id==='inhaler')return inhalerFormHTML(d,r);
 if(d.id==='walk')return walkFormHTML(d,r);
 return `<div class="fields">${d.fields.map(f=>fieldHTML(f,r.values[f.id]??'')).join('')}</div>`;
}

function fieldHTML(f,v){
 if(f.group)return `<div class="fieldgroup"><span class="fieldgroup-mark">✦</span>${esc(f.group)}</div>`;
 if(f.type==='range'){
  const chosen=has({value:v},'value'),n=chosen?Number(v):f.min,pct=((n-f.min)/(f.max-f.min))*100;
  const ticks=(f.ends?.ticks||[]).map(t=>`<span>${esc(t)}</span>`).join('');
  return `<div class="range-field field-shell wide"><div class="range-head"><label for="field-${f.id}">${esc(f.label)}${f.required?' <em>*</em>':''}</label><output class="range-value" data-range-output="${f.id}">${formatRange(f,v)}</output></div><input id="field-${f.id}" data-field="${f.id}" class="range-input" type="range" min="${f.min}" max="${f.max}" step="${f.step}" value="${n}" style="--range-fill:${pct}%" aria-label="${esc(f.label)}"><div class="range-endpoints"><span>${esc(f.ends?.min??f.min)}</span><span>${esc(f.ends?.max??f.max)}</span></div>${ticks?`<div class="range-ticks">${ticks}</div>`:''}${f.ends?.anchors?`<div class="scale-anchors">${f.ends.anchors.map(a=>`<span class="scale-anchor"><b>${esc(a[0])}</b><small>${esc(a[1])}</small></span>`).join('')}</div>`:''}${f.ends?.help?`<p class="field-help">${esc(f.ends.help)}</p>`:''}</div>`;
 }
 if(f.options&&f.presentation==='cards'){
  const wide=f.options.length>3?' wide':'';
  return `<fieldset class="choice-field field-shell${wide}"><legend>${esc(f.label)}${f.required?' <em>*</em>':''}</legend><div class="choice-grid">${f.options.map(([k,l])=>`<button type="button" class="choice-option ${v===k?'selected':''}" data-choice-field="${f.id}" data-choice="${esc(k)}" aria-pressed="${v===k?'true':'false'}"><span class="choice-radio"></span><span>${esc(l)}</span></button>`).join('')}</div></fieldset>`;
 }
 let input=f.options?`<select id="field-${f.id}" data-field="${f.id}"><option value="">— Chọn —</option>${f.options.map(([k,l])=>`<option value="${esc(k)}" ${v===k?'selected':''}>${esc(l)}</option>`).join('')}</select>`:`<input id="field-${f.id}" data-field="${f.id}" type="${f.type}" ${f.type==='number'?`min="${f.min}" max="${f.max}" step="${f.step}"`:''} value="${esc(v)}" placeholder="${f.required?'Nhập kết quả':'Không bắt buộc'}">`;
 return `<label class="standard-field">${esc(f.label)}${f.required?' <em>*</em>':''}${input}</label>`;
}
function updateActVisibility(){
 const r=rec('act'),yes=r.values.asthma==='Có';
 const questions=$('act-questions'),guidance=$('act-guidance');
 if(questions)questions.hidden=!yes;
 if(guidance){guidance.hidden=yes;guidance.textContent=r.values.asthma==='Không / chưa xác định'?'ACT không áp dụng khi không có hoặc chưa xác định chẩn đoán hen. Hãy ghi lý do và chọn “Không áp dụng” bên dưới.':'Chỉ hiển thị 5 câu hỏi khi xác nhận người bệnh có chẩn đoán hen.';}
}
function updateChestModeUI(){
 const mode=rec('chest').values.mode||'';
 if($('chest-site-fields'))$('chest-site-fields').hidden=mode!=='1 mốc tùy chọn';
 [1,2,3].forEach(i=>{
  const point=$(`chest-point-${i}`);
  if(point)point.hidden=!mode||(mode==='1 mốc tùy chọn'&&i>1);
  const title=point?.querySelector('strong');
  if(title&&i===1)title.textContent=mode==='1 mốc tùy chọn'?'Mốc tùy chọn': 'Mốc nách';
 });
 const site=rec('chest').values.site||'',custom=$('field-customSite');
 if(custom){const wrap=custom.closest('label');if(wrap)wrap.hidden=mode!=='1 mốc tùy chọn'||site!=='Khác';}
}
function updateInhalerGuidance(){
 const type=rec('inhaler').values.type,el=$('inhaler-guidance');if(!el)return;
 const text={
  pMDI:'pMDI: thở ra nhẹ nhàng trước khi dùng; ngậm kín đầu ngậm; phối hợp nhấn bình và hít chậm, sâu; nín thở khoảng 5–10 giây nếu có thể. Cân nhắc buồng đệm khi phù hợp.',
  DPI:'DPI: thở ra xa khỏi dụng cụ; ngậm kín đầu ngậm; hít vào nhanh, mạnh và sâu đủ lực; không thở ra vào dụng cụ.',
  SMI:'SMI: thở ra nhẹ trước khi dùng; ngậm kín đầu ngậm; kích hoạt theo hướng dẫn thiết bị và hít chậm, sâu; nín thở nếu có thể.',
  Khác:'Thiết bị khác: đối chiếu tờ hướng dẫn của đúng dụng cụ / nhà sản xuất.'
 };
 el.textContent=text[type]||'Chọn loại dụng cụ để hiển thị hướng dẫn kỹ thuật hít tương ứng.';
}
function updateABEHint(){
 const cat=getCATScoreIfComplete(),mmrc=getMRCScoreIfComplete(),el=$('abe-auto-hint');
 if(el)el.textContent=cat!==null||mmrc!==null?`Có dữ liệu để lấy tự động: ${cat!==null?`CAT ${cat}/40`:''}${cat!==null&&mmrc!==null?' · ':''}${mmrc!==null?`mMRC ${mmrc}/4`:''}.`:'Chưa có đủ dữ liệu CAT 8 câu hoặc mMRC đã chọn để tự động lấy điểm.';
}
function updateCatSummary(){
 const values=rec('cat').values,completed=catLabels.filter((_,i)=>has(values,'q'+i)).length;
 const total=catLabels.reduce((a,_,i)=>a+(has(values,'q'+i)?Number(values['q'+i]):0),0);
 const c=document.querySelector('[data-cat-completed]'),t=document.querySelector('[data-cat-total]');
 if(c)c.textContent=completed;if(t)t.textContent=total;
}
function updateChoiceUI(d,r,id){
 const selector=`[data-choice-field="${id}"]`;
 $('detail').querySelectorAll(selector).forEach(b=>{
  const on=b.dataset.choice===String(r.values[id]);
  b.classList.toggle('selected',on);b.setAttribute('aria-pressed',on?'true':'false');
  if(d.id==='mmrc'){const radio=b.querySelector('.mmrc-radio');if(radio)radio.textContent=on?'✓':'';}
 });
 if(d.id==='cat'){
  const row=$('detail').querySelector(`[data-cat-row="${id.slice(1)}"]`);
  const score=row?.querySelector(`[data-cat-score="${id}"]`);
  if(score)score.innerHTML=`<strong>${esc(r.values[id])}</strong>`;
  updateCatSummary();
 }
 if(d.id==='mrc'){
  const value=$('detail').querySelector(`[data-mrc-value="${id}"]`);
  if(value)value.textContent=r.values[id];
 }
 if(d.id==='barthel')updateBarthelSummary();
 if(d.id==='borg'){
  const status=$('detail').querySelector(`[data-borg-status="${id}"]`);
  if(status)status.textContent=`Đã chọn: ${String(r.values[id]).replace('.',',')}/10`;
 }
 if(d.id==='act'&&id==='asthma')updateActVisibility();
}
function syncRangeValue(el,d,r){
 const id=el.dataset.field,f=d.fields.find(x=>x.id===id);
 r.values[id]=el.value;r.status='draft';r.updated='';
 const output=document.querySelector(`[data-range-output="${id}"]`);
 if(output)output.textContent=d.id==='vas'?`${Number(el.value).toFixed(1)} cm`:formatRange(f,el.value);
 if(d.id==='vas'&&id==='pain'){
  el.classList.add('is-touched');el.classList.remove('vas-unselected');
  if($('vas-mm-value'))$('vas-mm-value').textContent=`${Math.round(Number(el.value)*10)} mm`;
 }
 el.style.setProperty('--range-fill',`${((Number(el.value)-Number(el.min))/(Number(el.max)-Number(el.min)))*100}%`);
}
function renderDetail(){
 let d=current(),r=rec(active),s=effective(d,r),blocked=d.guard&&isAcute();
 const fieldCount=d.fields.filter(f=>!f.group&&!(d.id==='walk'&&['ref','refsrc'].includes(f.id)&&walkMethod(r.values)!=='manual')).length;
 const visiblePageSources=[d.source?.[0],...(d.sourceExtra||[]).map(item=>item[0])].filter(Boolean);
 const pageSourcePanel=visiblePageSources.length?`<div class="sources"><strong>Nguồn / tài liệu đối chiếu</strong><br>${visiblePageSources.map(esc).join('<br>')}. ${r.updated?'Lưu gần nhất: '+esc(r.updated):''}</div>`:'';
 $('detail').innerHTML=`
  <div class="detail-topline"><span class="eyebrow">${esc(d.category.toUpperCase())}</span><span id="detailStatus" class="status ${s}">${statuses[s]}</span></div>
  <div class="detail-title-row"><div><h2>${esc(d.title)}</h2><p class="detail-subtitle">${esc(d.sub)}</p></div><div class="detail-index"><span>PHIẾU LƯỢNG GIÁ</span><strong>${String(defs.findIndex(x=>x.id===d.id)+1).padStart(2,'0')}</strong></div></div>
  <div class="hint"><span class="hint-icon">i</span><div>${esc(d.hint)}${d.source[1]?` <a href="${esc(d.source[1])}" target="_blank" rel="noopener noreferrer">Mở tài liệu tham khảo ↗</a>`:''}${d.sourceExtra?.map(src=>` · <a href="${esc(src[1])}" target="_blank" rel="noopener noreferrer">${esc(src[0])} ↗</a>`).join('')||''}</div></div>
  ${blocked?'<div class="warning active"><strong>Chưa đủ điều kiện thực hiện</strong><br>Đang đánh dấu tình trạng cấp tính. Tạm khóa các phép đo / nghiệm pháp này. Chọn “Trì hoãn” và ghi rõ lý do; chỉ đánh giá lại khi nhân viên phụ trách xác nhận đủ điều kiện.</div>':''}
  <div class="form-section-heading"><div><span class="form-section-label">THÔNG TIN ĐÁNH GIÁ</span><small>${fieldCount} nội dung cần ghi nhận</small></div><span class="required-note">* Bắt buộc</span></div>
  ${renderFields(d,r)}${d.id==='news2'?`<label id="scaleConfirm" class="inline wide confirm-scale" ${r.values.scale==='2'?'':'hidden'}><input type="checkbox" id="confirmed" ${r.values.scaleConfirmed?'checked':''}> Có chỉ định của bác sĩ cho SpO₂ Scale 2 do suy hô hấp tăng CO₂ đã xác nhận.</label>`:''}
  <div id="result" class="result"></div>
  <label class="note-field">Ghi chú lâm sàng / lý do trì hoãn / không áp dụng<textarea id="note" rows="3" placeholder="Ghi nhận quan sát, yếu tố ảnh hưởng, điều kiện thực hiện…">${esc(r.note)}</textarea></label>
  <div class="msg" id="message" role="status"></div>
  <div class="actions"><button class="primary" id="save" ${blocked?'disabled':''}>✓ Lưu phiếu đánh giá</button><button id="defer">Ⅱ Trì hoãn</button><button id="na">— Không áp dụng</button><button id="exportOne">↓ Xuất Word phiếu này</button><button id="clear" class="quiet">Xóa dữ liệu</button></div>
  ${pageSourcePanel}`;
 $('detail').querySelectorAll('[data-field]').forEach(el=>{
  el.disabled=!!blocked;
  const handle=()=>{
   if(el.type==='range')syncRangeValue(el,d,r);
   else{r.values[el.dataset.field]=el.value;r.status='draft';r.updated='';}
   if(d.id==='news2'&&el.dataset.field==='scale'){
    r.values.scaleConfirmed=false;if($('confirmed'))$('confirmed').checked=false;if($('scaleConfirm'))$('scaleConfirm').hidden=el.value!=='2';
   }
   if(d.id==='chest'&&el.dataset.field==='mode'){
    if(el.value==='1 mốc tùy chọn'){for(const key of ['in2','out2','in3','out3']){delete r.values[key];const field=$('field-'+key);if(field)field.value='';}}
    if(el.value==='3 mốc chuẩn'){delete r.values.site;delete r.values.customSite;const site=$('field-site'),custom=$('field-customSite');if(site)site.value='';if(custom)custom.value='';}
    updateChestModeUI();
   }
   if(d.id==='chest'&&el.dataset.field==='site'&&el.value!=='Khác'){delete r.values.customSite;const custom=$('field-customSite');if(custom)custom.value='';updateChestModeUI();}
   if(d.id==='chest'&&el.dataset.field==='site'&&el.value==='Khác')updateChestModeUI();
   if(d.id==='inhaler'&&el.dataset.field==='type')updateInhalerGuidance();
   if(d.id==='abe')updateABEHint();
   refresh();
  };
  el.addEventListener('input',handle);
  el.addEventListener('change',handle);
  if(el.type==='range'){
   el.addEventListener('pointerdown',e=>{
    if(blocked)return;
    if(d.id==='vas'&&el.dataset.field==='pain')el.classList.add('is-touched');
    const rect=el.getBoundingClientRect(),min=Number(el.min),max=Number(el.max),step=Number(el.step)||1;
    if(rect.width>0&&Number.isFinite(e.clientX)){
     const ratio=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));
     const currentRatio=(Number(el.value)-min)/(max-min);
     const tolerance=d.id==='vas'?0.0005:Math.min(0.045,13/rect.width);
     if(Math.abs(ratio-currentRatio)>tolerance){
      const raw=min+ratio*(max-min),snapped=min+Math.round((raw-min)/step)*step;
      el.value=String(Number(snapped.toFixed(4)));
     }
    }
    handle();
   });
   el.addEventListener('click',()=>{if(!blocked)handle();});
  }
 });
 $('detail').querySelectorAll('[data-choice-field]').forEach(btn=>{
  btn.disabled=!!blocked;
  btn.addEventListener('click',()=>{
   const id=btn.dataset.choiceField;r.values[id]=btn.dataset.choice;r.status='draft';r.updated='';
   updateChoiceUI(d,r,id);
   if(d.id==='abe')updateABEHint();
   refresh();
  });
 });
 if($('confirmed'))$('confirmed').onchange=e=>{r.values.scaleConfirmed=e.target.checked;r.status='draft';refresh();};
 $('note').oninput=e=>{r.note=e.target.value;if(r.status==='todo')r.status='draft';persist();renderNav();updateResult();};
 if($('copyPatientBMI'))$('copyPatientBMI').onclick=()=>{
  const p=state.patient;r.values.cm=p.patientHeight||'';r.values.kg=p.patientWeight||'';
  const cm=$('field-cm'),kg=$('field-kg');if(cm)cm.value=r.values.cm;if(kg)kg.value=r.values.kg;
  r.status='draft';refresh();
 };
 if($('pullSymptoms'))$('pullSymptoms').onclick=()=>{
  const cat=getCATScoreIfComplete(),mmrc=getMRCScoreIfComplete();
  if(cat===null&&mmrc===null){$('message').textContent='Cần hoàn thành đủ 8 câu CAT hoặc chọn một mức mMRC trước.';$('message').classList.add('error');return;}
  if(cat!==null){r.values.catScore=String(cat);const el=$('field-catScore');if(el)el.value=cat;}
  if(mmrc!==null){r.values.mmrcScore=String(mmrc);const el=$('field-mmrcScore');if(el)el.value=mmrc;}
  r.status='draft';$('message').textContent='Đã lấy điểm từ các phiếu có dữ liệu.';$('message').classList.remove('error');refresh();
 };
 updateActVisibility();updateChestModeUI();updateInhalerGuidance();updateABEHint();
 $('save').onclick=()=>{
  if(blocked)return;
  const error=validation(d,r);
  if(error){$('message').textContent=error;$('message').classList.add('error');return;}
  r.status='done';r.updated=new Date().toLocaleString('vi-VN');refresh();
  $('message').textContent='Đã lưu phiếu đánh giá thành công.';$('message').classList.remove('error');
 };
 for(const k of ['defer','na'])$(k).onclick=()=>{
  if(!r.note.trim()){$('message').textContent='Vui lòng ghi lý do trong phần ghi chú trước khi chọn '+statuses[k]+'.';$('message').classList.add('error');$('note').focus();return;}
  r.status=k;r.updated=new Date().toLocaleString('vi-VN');refresh();$('message').textContent='Đã cập nhật trạng thái.';$('message').classList.remove('error');
 };
 $('clear').onclick=()=>{if(confirm('Xóa dữ liệu của mục này?')){delete state.records[active];persist();renderNav();renderDetail();}};
 $('exportOne').onclick=()=>exportDoc([d]);
 updateResult();
}
function updateWalkPrediction(){
 const panel=$('walk-prediction');if(!panel)return;
 const replacement=document.createElement('div');replacement.innerHTML=walkPredictionHTML(rec('walk').values);
 panel.replaceWith(replacement.firstElementChild);
 const method=walkMethod(rec('walk').values),manual=$('walk-manual-fields');
 if(manual)manual.hidden=method!=='manual';
 const note=$('walk-method-note');
 if(note){note.textContent=method==='enright1998'?'Tự tính theo Enright & Sherrill (1998), nghiên cứu trên người trưởng thành khỏe mạnh 40–80 tuổi. Cần đủ tuổi, giới tính, chiều cao và cân nặng; không ngoại suy ngoài nhóm tuổi nghiên cứu.':method==='manual'?'Dùng khi cơ sở áp dụng phương trình khác: nhập quãng đường dự đoán đã tính và ghi rõ tên/tài liệu nguồn. Ứng dụng không tự suy diễn công thức chưa được khai báo.':'Tự tính từ tuổi, giới tính, chiều cao và cân nặng theo phương trình nêu trong Hướng dẫn COPD Bộ Y tế 2026.';}
}
function updateBarthelSummary(){
 const values=rec('barthel').values,completed=barthelItems.filter(item=>has(values,item.id)).length,total=barthelItems.reduce((acc,item)=>acc+(has(values,item.id)?Number(values[item.id]):0),0);
 const c=document.querySelector('[data-barthel-completed]'),t=document.querySelector('[data-barthel-total]');
 if(c)c.textContent=`${completed}/10`;if(t)t.textContent=`${total}/100`;
 barthelItems.forEach(item=>{const first=$('detail')?.querySelector(`[data-choice-field="${item.id}"]`);if(first){const section=first.closest('.barthel-item'),status=section?.querySelector('.barthel-selected');if(status)status.textContent=has(values,item.id)?`Đã chọn ${values[item.id]} điểm`:'Chưa chọn';}});
}
function updateResult(){let d=current(),r=rec(active),out=getResult(d,r);updateWalkPrediction();$('result').className='result'+(out.danger?' danger':'');$('result').innerHTML=`<small>KẾT QUẢ ${r.status==='done'?'ĐÃ LƯU':r.status==='draft'?'TẠM TÍNH':''}</small><strong>${esc(out.text)}</strong><div>${esc(out.detail)}</div>`;let s=effective(d,r);$('detailStatus').className='status '+s;$('detailStatus').textContent=statuses[s];}
function refresh(){persist();renderNav();updateResult();}
function formatCmComma(value){return Number(value).toFixed(1).replace('.',',');}
function exportRows(d,r){
 if(d.id==='barthel')return barthelItems.map(item=>{const selected=item.options.find(option=>option[0]===String(r.values[item.id]));return [item.name,selected?selected[1]:'Chưa chọn'];});
 if(d.id==='walk'){
  const prediction=walkPrediction(r.values),method=walkMethod(r.values),labels={byt2026:'Bộ Y tế · QĐ 2131/2026',enright1998:'Enright & Sherrill · 1998',manual:'Nhập từ phương trình khác'};
  return [['Phương pháp tính 6MWD dự đoán',labels[method]||method],['Quãng đường dự đoán',prediction.value!==null?`${prediction.value.toFixed(1)} m`:'Chưa tính được'],['Công thức / nguồn',prediction.formula],['Tỷ lệ đạt dự đoán',prediction.value!==null&&prediction.value>0&&has(r.values,'dist')?`${(Number(r.values.dist)/prediction.value*100).toFixed(1)}%`:'Chưa tính được'],...d.fields.filter(f=>!f.group&&!['predMethod','ref','refsrc'].includes(f.id)).map(f=>[f.label,has(r.values,f.id)?(f.options?.find(a=>a[0]===r.values[f.id])?.[1]??r.values[f.id]):'Chưa ghi nhận'])];
 }
 if(d.id==='cat')return catLabels.map((label,i)=>[`${i+1}. ${label}`,has(r.values,'q'+i)?`Điểm ${r.values['q'+i]}/5 · Mức 0: ${catEnds[i][0]} · Mức 5: ${catEnds[i][1]}`:'Chưa chọn']);
 if(d.id==='mmrc'){
  const f=d.fields.find(x=>x.id==='score'),selected=f?.options?.find(x=>x[0]===r.values.score);
  return [['Mức khó thở hiện tại',selected?selected[1]:'Chưa chọn'],['Điểm nền trước đợt cấp',has(r.values,'baseline')?r.values.baseline:'Chưa ghi nhận']];
 }
 if(d.id==='vas'){
  const pain=has(r.values,'pain')?`${Math.round(Number(r.values.pain)*10)} mm / 100 mm (${formatCmComma(r.values.pain)} cm)`:'Chưa chọn';
  return [['Mức đau VAS',pain],['Vị trí đau',r.values.location||'Chưa ghi nhận'],['Thời điểm / hoàn cảnh đau',r.values.timing||'Chưa ghi nhận'],['Yếu tố làm tăng / giảm đau',r.values.trigger||'Chưa ghi nhận']];
 }
 if(d.id==='borg'){
  const selectedDesc=key=>{const row=borgRows.find(x=>x.v===String(r.values[key]));return row?`${row.score} — ${row.desc}`:'Chưa chọn';};
  return [['Thời điểm',r.values.context||'Chưa ghi nhận'],['Mức độ khó thở',selectedDesc('dysp')],['Mức độ mỏi chân / mỏi cơ',selectedDesc('fatigue')]];
 }
 return d.fields.filter(f=>!f.group).map(f=>[f.label,has(r.values,f.id)?(f.type==='range'?`${r.values[f.id]} ${f.unit}`:f.options?.find(a=>a[0]===r.values[f.id])?.[1]??r.values[f.id]):'Chưa ghi nhận']);
}

function xmlEscape(s){
 return String(s??'').replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,'')
  .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
}
function wordPara(text,style=''){
 return `<w:p>${style?`<w:pPr><w:pStyle w:val="${style}"/></w:pPr>`:''}<w:r><w:t xml:space="preserve">${xmlEscape(text)}</w:t></w:r></w:p>`;
}
function wordTable(rows){
 let out='<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders><w:top w:val="single" w:sz="4" w:color="CBD5E1"/><w:left w:val="single" w:sz="4" w:color="CBD5E1"/><w:bottom w:val="single" w:sz="4" w:color="CBD5E1"/><w:right w:val="single" w:sz="4" w:color="CBD5E1"/><w:insideH w:val="single" w:sz="4" w:color="CBD5E1"/><w:insideV w:val="single" w:sz="4" w:color="CBD5E1"/></w:tblBorders></w:tblPr><w:tblGrid><w:gridCol w:w="4600"/><w:gridCol w:w="4400"/></w:tblGrid>';
 rows.forEach((row,i)=>{
  out+='<w:tr><w:trPr><w:cantSplit/>'+(i===0?'<w:tblHeader/>':'')+'</w:trPr>';
  row.forEach((value,j)=>{
   out+=`<w:tc><w:tcPr><w:tcW w:w="${j===0?'4600':'4400'}" w:type="dxa"/>${i===0?'<w:shd w:fill="E8F3FB"/>':''}</w:tcPr>${wordPara(String(value))}</w:tc>`;
  });
  out+='</w:tr>';
 });
 return out+'</w:tbl>';
}
const crcTable=(()=>{
 const table=new Uint32Array(256);
 for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);table[n]=c>>>0;}
 return table;
})();
function crc32(bytes){
 let c=0xFFFFFFFF;
 for(let i=0;i<bytes.length;i++)c=crcTable[(c^bytes[i])&0xFF]^(c>>>8);
 return (c^0xFFFFFFFF)>>>0;
}
function makeStoredZip(files){
 const encoder=new TextEncoder(),localParts=[],centralParts=[];
 let offset=0;
 const u16=n=>{const a=new Uint8Array(2);new DataView(a.buffer).setUint16(0,n,true);return a;};
 const u32=n=>{const a=new Uint8Array(4);new DataView(a.buffer).setUint32(0,n>>>0,true);return a;};
 const join=parts=>{let size=parts.reduce((n,p)=>n+p.length,0),out=new Uint8Array(size),at=0;for(const p of parts){out.set(p,at);at+=p.length;}return out;};
 for(const [name,content] of Object.entries(files)){
  const nameBytes=encoder.encode(name),data=encoder.encode(content),crc=crc32(data),size=data.length;
  const local=join([u32(0x04034b50),u16(20),u16(0),u16(0),u16(0),u16(33),u32(crc),u32(size),u32(size),u16(nameBytes.length),u16(0),nameBytes,data]);
  localParts.push(local);
  const central=join([u32(0x02014b50),u16(20),u16(20),u16(0),u16(0),u16(0),u16(33),u32(crc),u32(size),u32(size),u16(nameBytes.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset),nameBytes]);
  centralParts.push(central);offset+=local.length;
 }
 const localData=join(localParts),centralData=join(centralParts);
 const end=join([u32(0x06054b50),u16(0),u16(0),u16(centralParts.length),u16(centralParts.length),u32(centralData.length),u32(localData.length),u16(0)]);
 return new Blob([localData,centralData,end],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function downloadDocx(report){
 let docBody=wordPara('PHIẾU LƯỢNG GIÁ PHỤC HỒI CHỨC NĂNG HÔ HẤP','Title');
 Object.entries(report.patient||{}).forEach(([k,v])=>{docBody+=wordPara(`${k}: ${v}`);});
 (report.sections||[]).forEach((s,i)=>{
  docBody+=wordPara(`${i+1}. ${s.title||''}`,'Heading1');
  docBody+=wordPara(`Trạng thái: ${s.status||''}`);
  docBody+=wordPara(`Kết quả: ${s.result||''}`);
  const rows=[['Nội dung','Ghi nhận']];
  (s.rows||[]).forEach(row=>{if(Array.isArray(row)&&row.length===2)rows.push([String(row[0]),String(row[1])]);});
  if(rows.length>1)docBody+=wordTable(rows);
  if(s.note)docBody+=wordPara(`Ghi chú: ${s.note}`);
  if(s.source)docBody+=wordPara(`Tham khảo: ${s.source}`,'Note');
 });
 docBody+=wordPara('Người thực hiện: ........................................      Người kiểm tra: ........................................');
 const ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
 const documentXml=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="${ns}"><w:body>${docBody}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>`;
 const styles=`<?xml version="1.0" encoding="UTF-8"?><w:styles xmlns:w="${ns}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="90" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style><w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:pPr><w:keepNext/><w:spacing w:after="240"/></w:pPr><w:rPr><w:b/><w:color w:val="124C53"/><w:sz w:val="32"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:pPr><w:keepNext/><w:spacing w:before="260" w:after="110"/></w:pPr><w:rPr><w:b/><w:color w:val="124C53"/><w:sz w:val="26"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Note"><w:name w:val="Note"/><w:rPr><w:color w:val="475569"/><w:sz w:val="18"/></w:rPr></w:style></w:styles>`;
 const files={
  '[Content_Types].xml':'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',
  '_rels/.rels':'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
  'word/document.xml':documentXml,
  'word/styles.xml':styles,
  'word/_rels/document.xml.rels':'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'
 };
 const blob=makeStoredZip(files),url=URL.createObjectURL(blob),a=document.createElement('a');
 const safeName=String(report.filename||'PHCN').replace(/[^a-zA-Z0-9_-]/g,'')||'PHCN';
 a.href=url;a.download=safeName+'.docx';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1500);
}

function dateTag(value){
 const match=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})/);
 if(match)return `${match[1]}${match[2]}${match[3]}`;
 const now=new Date();return `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}`;
}
function formatDateTimeForDocx(value){
 const match=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
 return match?`${match[3]}/${match[2]}/${match[1]} ${match[4]}:${match[5]}`:(value||'Chưa nhập');
}
function safePatientCode(value){return String(value||'Khong_ma').trim().replace(/[^a-zA-Z0-9_-]+/g,'_').replace(/^_+|_+$/g,'')||'Khong_ma';}
function exportDoc(list){
 let sections=list.map(d=>{let r=rec(d.id),s=effective(d,r),out=getResult(d,r);const sourceLabels=[d.source?.[0],...(d.sourceExtra||[]).map(item=>item[0])].filter(Boolean);return {title:d.title+' – '+d.sub,status:statuses[s],result:s==='todo'?'Chưa đánh giá':s==='draft'?'Chưa lưu kết quả chính thức. '+(validation(d,r)?'Chưa đủ dữ liệu.':out.text+' (tạm tính).'):out.text+(out.detail?' — '+out.detail:''),rows:exportRows(d,r).concat(d.id==='news2'&&r.values.scale==='2'?[['Xác nhận chỉ định Scale 2',r.values.scaleConfirmed?'Có':'Chưa']]:[]),note:r.note+(r.updated?' | Lưu: '+r.updated:''),source:sourceLabels.join(' — ')};});
 let p=state.patient,code=safePatientCode(p.patientCode),date=dateTag(p.patientDate),suffix=list.length===1?safePatientCode(list[0].id):'Tong_hop';
 const report={filename:`PHCN_${code}_${date}_${suffix}`,patient:{'Mã bệnh nhân':p.patientCode||'Chưa nhập','Tuổi':p.patientAge||'Chưa nhập','Giới tính':p.patientGender||'Chưa nhập','Chiều cao (cm)':p.patientHeight||'Chưa nhập','Cân nặng (kg)':p.patientWeight||'Chưa nhập','Ngày giờ đánh giá':formatDateTimeForDocx(p.patientDate),'Chẩn đoán / tình trạng':p.patientDiagnosis||'Chưa nhập','Đang có tình trạng cấp tính':p.acute?'Có':'Chưa đánh dấu (không đồng nghĩa đã ổn định)'},sections};
 downloadDocx(report);
}
function populatePatientForm(){
 for(const id of ['patientCode','patientAge','patientDate','patientDiagnosis','patientGender','patientHeight','patientWeight'])$(id).value=state.patient[id]||'';
 $('acute').checked=isAcute();
}
function downloadLocalFile(blob,filename){
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function exportBackupJSON(){
 const payload={format:'PHCN_HO_HAP_BACKUP',version:1,exportedAt:new Date().toISOString(),state};
 const code=safePatientCode(state.patient.patientCode),date=dateTag(state.patient.patientDate);
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
 downloadLocalFile(blob,`PHCN_${code}_${date}_Sao_luu.json`);
}
async function importBackupJSON(file){
 if(!file)return;
 if(file.size>5*1024*1024){alert('Tệp sao lưu vượt quá 5 MB.');return;}
 try{
  const parsed=JSON.parse(await file.text());
  if(!parsed||parsed.format!=='PHCN_HO_HAP_BACKUP'||parsed.version!==1||!parsed.state)throw new Error('Sai định dạng hoặc phiên bản sao lưu.');
  const incoming=parsed.state;
  if(!incoming.patient||typeof incoming.patient!=='object'||Array.isArray(incoming.patient)||!incoming.records||typeof incoming.records!=='object'||Array.isArray(incoming.records))throw new Error('Thiếu dữ liệu patient hoặc records.');
  const allowed=new Set(defs.map(d=>d.id));
  for(const [id,record] of Object.entries(incoming.records)){
   if(!allowed.has(id)||!record||typeof record!=='object'||!record.values||typeof record.values!=='object'||Array.isArray(record.values))throw new Error(`Bản ghi "${id}" không hợp lệ.`);
   if(!['todo','draft','done','defer','na'].includes(record.status||'todo'))throw new Error(`Trạng thái phiếu "${id}" không hợp lệ.`);
  }
  if(!confirm('Nhập hồ sơ sẽ thay thế toàn bộ dữ liệu hiện tại trên trình duyệt này. Bạn có muốn tiếp tục?'))return;
  state={patient:incoming.patient,records:incoming.records};
  persist();populatePatientForm();safety();renderNav();renderDetail();
  alert('Đã nhập hồ sơ sao lưu thành công.');
 }catch(error){alert(`Không thể nhập hồ sơ JSON: ${error.message||'Tệp không hợp lệ.'}`);}
}
function migrateLegacyChestRecord(){
 const record=state.records?.chest,values=record?.values;
 if(values&&has(values,'in')&&has(values,'out')&&!has(values,'mode')){
  const oldSite=values.site;values.mode='1 mốc tùy chọn';values.site='Khác';values.customSite=oldSite||'Mốc đo cũ';
  values.in1=values.in;values.out1=values.out;
 }
}
migrateLegacyChestRecord();
populatePatientForm();
function safety(){$('safety').classList.toggle('active',isAcute());}
for(const id of ['patientCode','patientAge','patientDate','patientDiagnosis','patientGender','patientHeight','patientWeight']){
 const updatePatient=()=>{
  state.patient[id]=$(id).value;persist();
  if(active==='walk')updateResult();
 };
 $(id).addEventListener('input',updatePatient);
 $(id).addEventListener('change',updatePatient);
}
$('acute').onchange=e=>{state.patient.acute=e.target.checked;persist();safety();renderDetail();};
$('search').oninput=renderNav;
$('filter').onchange=renderNav;
$('exportAll').onclick=()=>exportDoc(defs);
if($('exportBackup'))$('exportBackup').onclick=exportBackupJSON;
if($('importBackupBtn'))$('importBackupBtn').onclick=()=>$('importBackupFile').click();
if($('importBackupFile'))$('importBackupFile').onchange=e=>{const file=e.target.files?.[0];importBackupJSON(file);e.target.value='';};
$('reset').onclick=()=>{
 if(confirm('Tạo hồ sơ mới sẽ xóa toàn bộ dữ liệu đang lưu trên trình duyệt này. Hãy xuất Word hoặc sao lưu JSON nếu cần giữ lại.')){
  state={patient:{},records:{}};
  for(const id of ['patientCode','patientAge','patientDate','patientDiagnosis','patientGender','patientHeight','patientWeight'])$(id).value='';
  $('acute').checked=false;active='news2';persist();safety();renderNav();renderDetail();
 }
};
safety();renderNav();renderDetail();
if(!storageOK)$('storageStatus').textContent='Lưu cục bộ có thể không khả dụng.';