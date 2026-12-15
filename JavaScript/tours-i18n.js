/* =========================================================
   Tours page translations  (loads AFTER script.js)
   - UI labels: all 6 languages (km, vi, th, zh, ja, ko)
   - Tour content (titles, bullets, itinerary, included/excluded...):
       Khmer (km) for the 5 Moto tours. Other languages fall back to
       English for tour content until their text is added to TOURS below.
   - Works with the site's language switcher: it listens for "langchange".
   ========================================================= */
(function(){
'use strict';

var EN = {
  startPrice:'*starting price', perPerson:'*per person, group tour', perRider:'*per rider, group tour',
  details:'Details', hideItin:'Hide itinerary', showItin:'Show itinerary',
  useLoc:'Use my location', usingLoc:'Using your location', locating:'Locating…',
  locDenied:'Location permission denied', locUnsupported:'Location not supported by this browser',
  fromLoc:'From your location · ', routeStops:'{n} route stops', mainStop:'Main stop',
  h_highlights:'Highlights', h_itinerary:'Tour Itinerary', h_included:'Included', h_excluded:'Excluded', h_about:'About this tour',
  m_location:'Location', m_distance:'Total distance', m_duration:'Duration', m_start:'Tour start',
  bookNow:'Book Now', payLater:'Pay later 😊', pleaseNote:'Please note:',
  tiersTitle:'Price per person, by group size', person1:'{n} person', personN:'{n} people',
  priceNoteTiers:'Price per person depends on group size - see the rates above.',
  tagline:'Ride Different. Explore Deeper. Give Back.', backHome:'← Back to Home',
  viewStatement:'View statement', clearForm:'Clear form', reviewReq:'Review your request',
  reviewSub:'Double-check the details below, then send it straight to us on WhatsApp.',
  editDetails:'Edit details', changePkg:'Change package',
  dateHint:'Tap a start day, then an end day for a multi-day trip.'
};

var UI = {
km:{
  startPrice:'*តម្លៃចាប់ផ្តើម', perPerson:'*ក្នុងមួយនាក់ ដំណើរជាក្រុម', perRider:'*ក្នុងមួយអ្នកបើក ដំណើរជាក្រុម',
  details:'ព័ត៌មានលម្អិត', hideItin:'លាក់កម្មវិធី', showItin:'បង្ហាញកម្មវិធី',
  useLoc:'ប្រើទីតាំងរបស់ខ្ញុំ', usingLoc:'កំពុងប្រើទីតាំងរបស់អ្នក', locating:'កំពុងស្វែងរកទីតាំង…',
  locDenied:'មិនអនុញ្ញាតឱ្យប្រើទីតាំង', locUnsupported:'កម្មវិធីរុករកនេះមិនគាំទ្រទីតាំង',
  fromLoc:'ចាប់ពីទីតាំងរបស់អ្នក · ', routeStops:'ចំណុចឈប់ {n} លើផ្លូវ', mainStop:'ចំណុចសំខាន់',
  h_highlights:'ចំណុចពិសេស', h_itinerary:'កម្មវិធីធ្វើដំណើរ', h_included:'រួមបញ្ចូល', h_excluded:'មិនរួមបញ្ចូល', h_about:'អំពីដំណើរកម្សាន្តនេះ',
  m_location:'ទីតាំង', m_distance:'ចម្ងាយសរុប', m_duration:'រយៈពេល', m_start:'ម៉ោងចាប់ផ្តើម',
  bookNow:'កក់ឥឡូវនេះ', payLater:'បង់ប្រាក់ពេលក្រោយ 😊', pleaseNote:'សូមកត់សម្គាល់៖',
  tiersTitle:'តម្លៃក្នុងមួយនាក់ តាមចំនួនក្រុម', person1:'{n} នាក់', personN:'{n} នាក់',
  priceNoteTiers:'តម្លៃក្នុងមួយនាក់ អាស្រ័យលើចំនួនក្រុម - សូមមើលតម្លៃខាងលើ។',
  tagline:'ជិះឱ្យខុសគេ។ ស្វែងយល់កាន់តែជ្រៅ។ ចែករំលែកវិញ។', backHome:'← ត្រឡប់ទៅទំព័រដើម',
  viewStatement:'មើលសេចក្តីថ្លែងការណ៍', clearForm:'សម្អាតទម្រង់', reviewReq:'ពិនិត្យសំណើរបស់អ្នក',
  reviewSub:'សូមពិនិត្យព័ត៌មានលម្អិតខាងក្រោមម្តងទៀត រួចផ្ញើមកយើងតាម WhatsApp ។',
  editDetails:'កែព័ត៌មាន', changePkg:'ប្តូរកញ្ចប់',
  dateHint:'ចុចជ្រើសថ្ងៃចាប់ផ្តើម រួចថ្ងៃបញ្ចប់ សម្រាប់ដំណើរច្រើនថ្ងៃ។'
},
vi:{
  startPrice:'*giá khởi điểm', perPerson:'*mỗi người, tour ghép nhóm', perRider:'*mỗi tay lái, tour ghép nhóm',
  details:'Chi tiết', hideItin:'Ẩn lịch trình', showItin:'Hiện lịch trình',
  useLoc:'Dùng vị trí của tôi', usingLoc:'Đang dùng vị trí của bạn', locating:'Đang định vị…',
  locDenied:'Chưa được cấp quyền vị trí', locUnsupported:'Trình duyệt này không hỗ trợ định vị',
  fromLoc:'Từ vị trí của bạn · ', routeStops:'{n} điểm dừng', mainStop:'Điểm dừng chính',
  h_highlights:'Điểm nổi bật', h_itinerary:'Lịch trình tour', h_included:'Bao gồm', h_excluded:'Không bao gồm', h_about:'Về tour này',
  m_location:'Địa điểm', m_distance:'Tổng quãng đường', m_duration:'Thời gian', m_start:'Giờ khởi hành',
  bookNow:'Đặt ngay', payLater:'Thanh toán sau 😊', pleaseNote:'Lưu ý:',
  tiersTitle:'Giá mỗi người, theo quy mô nhóm', person1:'{n} người', personN:'{n} người',
  priceNoteTiers:'Giá mỗi người phụ thuộc vào quy mô nhóm - xem bảng giá phía trên.',
  tagline:'Đi khác biệt. Khám phá sâu hơn. Sẻ chia lại.', backHome:'← Về trang chủ',
  viewStatement:'Xem bản tóm tắt', clearForm:'Xóa biểu mẫu', reviewReq:'Xem lại yêu cầu của bạn',
  reviewSub:'Kiểm tra lại các thông tin bên dưới, rồi gửi thẳng cho chúng tôi qua WhatsApp.',
  editDetails:'Sửa thông tin', changePkg:'Đổi gói',
  dateHint:'Chạm vào ngày bắt đầu, rồi ngày kết thúc nếu đi nhiều ngày.'
},
th:{
  startPrice:'*ราคาเริ่มต้น', perPerson:'*ต่อคน ทัวร์กลุ่ม', perRider:'*ต่อผู้ขับ ทัวร์กลุ่ม',
  details:'รายละเอียด', hideItin:'ซ่อนกำหนดการ', showItin:'แสดงกำหนดการ',
  useLoc:'ใช้ตำแหน่งของฉัน', usingLoc:'กำลังใช้ตำแหน่งของคุณ', locating:'กำลังค้นหาตำแหน่ง…',
  locDenied:'ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง', locUnsupported:'เบราว์เซอร์นี้ไม่รองรับตำแหน่ง',
  fromLoc:'จากตำแหน่งของคุณ · ', routeStops:'{n} จุดแวะตามเส้นทาง', mainStop:'จุดหลัก',
  h_highlights:'ไฮไลต์', h_itinerary:'กำหนดการทัวร์', h_included:'รวมอยู่ในราคา', h_excluded:'ไม่รวมในราคา', h_about:'เกี่ยวกับทัวร์นี้',
  m_location:'สถานที่', m_distance:'ระยะทางรวม', m_duration:'ระยะเวลา', m_start:'เวลาเริ่มทัวร์',
  bookNow:'จองเลย', payLater:'ชำระเงินภายหลัง 😊', pleaseNote:'โปรดทราบ:',
  tiersTitle:'ราคาต่อคน ตามขนาดกลุ่ม', person1:'{n} คน', personN:'{n} คน',
  priceNoteTiers:'ราคาต่อคนขึ้นอยู่กับขนาดกลุ่ม - ดูอัตราราคาด้านบน',
  tagline:'ขี่ให้ต่าง สำรวจให้ลึก ตอบแทนสังคม', backHome:'← กลับหน้าแรก',
  viewStatement:'ดูสรุปรายการ', clearForm:'ล้างแบบฟอร์ม', reviewReq:'ตรวจสอบคำขอของคุณ',
  reviewSub:'ตรวจสอบรายละเอียดด้านล่างอีกครั้ง แล้วส่งถึงเราทาง WhatsApp ได้เลย',
  editDetails:'แก้ไขรายละเอียด', changePkg:'เปลี่ยนแพ็กเกจ',
  dateHint:'แตะวันเริ่มต้น แล้วแตะวันสิ้นสุดสำหรับทริปหลายวัน'
},
zh:{
  startPrice:'*起价', perPerson:'*每人，拼团游', perRider:'*每位骑手，拼团游',
  details:'详情', hideItin:'隐藏行程', showItin:'显示行程',
  useLoc:'使用我的位置', usingLoc:'正在使用您的位置', locating:'正在定位…',
  locDenied:'位置权限被拒绝', locUnsupported:'此浏览器不支持定位',
  fromLoc:'从您的位置出发 · ', routeStops:'{n} 个途经点', mainStop:'主要地点',
  h_highlights:'行程亮点', h_itinerary:'行程安排', h_included:'费用包含', h_excluded:'费用不含', h_about:'关于此行程',
  m_location:'地点', m_distance:'总里程', m_duration:'时长', m_start:'出发时间',
  bookNow:'立即预订', payLater:'稍后付款 😊', pleaseNote:'请注意：',
  tiersTitle:'每人价格（按人数）', person1:'{n} 人', personN:'{n} 人',
  priceNoteTiers:'每人价格取决于团队人数，请参见上方价目。',
  tagline:'骑出不同，深度探索，回馈社区。', backHome:'← 返回首页',
  viewStatement:'查看订单摘要', clearForm:'清空表单', reviewReq:'核对您的请求',
  reviewSub:'请再次核对以下信息，然后通过 WhatsApp 直接发送给我们。',
  editDetails:'修改信息', changePkg:'更换套餐',
  dateHint:'先点选开始日期，多日行程再点选结束日期。'
},
ja:{
  startPrice:'*最低料金', perPerson:'*お一人様、グループツアー', perRider:'*ライダー1名あたり、グループツアー',
  details:'詳細', hideItin:'行程を隠す', showItin:'行程を表示',
  useLoc:'現在地を使う', usingLoc:'現在地を使用中', locating:'位置情報を取得中…',
  locDenied:'位置情報の許可がありません', locUnsupported:'このブラウザは位置情報に対応していません',
  fromLoc:'現在地から · ', routeStops:'経由地 {n} か所', mainStop:'主な目的地',
  h_highlights:'ハイライト', h_itinerary:'ツアー行程', h_included:'含まれるもの', h_excluded:'含まれないもの', h_about:'このツアーについて',
  m_location:'場所', m_distance:'総走行距離', m_duration:'所要時間', m_start:'ツアー開始',
  bookNow:'今すぐ予約', payLater:'お支払いは後日 😊', pleaseNote:'ご注意：',
  tiersTitle:'お一人様の料金（人数別）', person1:'{n}名', personN:'{n}名',
  priceNoteTiers:'お一人様の料金はグループの人数により異なります。上記の料金表をご覧ください。',
  tagline:'ひと味違う旅を。より深く探検し、地域に還元。', backHome:'← ホームに戻る',
  viewStatement:'明細を見る', clearForm:'フォームをクリア', reviewReq:'リクエスト内容の確認',
  reviewSub:'下記の内容をご確認のうえ、WhatsAppでそのままお送りください。',
  editDetails:'内容を編集', changePkg:'プランを変更',
  dateHint:'開始日をタップし、複数日の場合は終了日もタップしてください。'
},
ko:{
  startPrice:'*최저가', perPerson:'*1인 기준, 그룹 투어', perRider:'*라이더 1인 기준, 그룹 투어',
  details:'자세히 보기', hideItin:'일정 숨기기', showItin:'일정 보기',
  useLoc:'내 위치 사용', usingLoc:'내 위치 사용 중', locating:'위치 확인 중…',
  locDenied:'위치 권한이 거부되었습니다', locUnsupported:'이 브라우저는 위치 기능을 지원하지 않습니다',
  fromLoc:'내 위치에서 출발 · ', routeStops:'경유지 {n}곳', mainStop:'주요 장소',
  h_highlights:'하이라이트', h_itinerary:'투어 일정', h_included:'포함 사항', h_excluded:'불포함 사항', h_about:'투어 정보',
  m_location:'위치', m_distance:'총 거리', m_duration:'소요 시간', m_start:'투어 시작',
  bookNow:'지금 예약', payLater:'결제는 나중에 😊', pleaseNote:'참고:',
  tiersTitle:'인원별 1인 요금', person1:'{n}명', personN:'{n}명',
  priceNoteTiers:'1인 요금은 그룹 인원에 따라 달라집니다. 위 요금표를 확인해 주세요.',
  tagline:'다르게 달리고, 더 깊이 탐험하고, 나눔을 실천하세요.', backHome:'← 홈으로 돌아가기',
  viewStatement:'내역 보기', clearForm:'양식 지우기', reviewReq:'요청 내용 확인',
  reviewSub:'아래 내용을 다시 확인하신 후 WhatsApp으로 바로 보내 주세요.',
  editDetails:'내용 수정', changePkg:'패키지 변경',
  dateHint:'시작일을 누른 뒤, 여러 날 일정이면 종료일을 누르세요.'
}
};

/* ---------- Tour content (Khmer, Moto tab) ---------- */
var TOURS = { km: { moto: [
{
  title:'ដំណើរកម្សាន្តម៉ូតូពីសៀមរាបទៅភ្នំគូលែន និងទឹកធ្លាក់,  បទពិសោធន៍ភូមិជនបទ',
  caption:'ដំណើរផ្សងព្រេងម៉ូតូទៅភ្នំគូលែន',
  location:'ឧទ្យានជាតិភ្នំគូលែន',
  duration:'9 ម៉ោង (ប្រហែល)', distance:'90-100 គីឡូម៉ែត្រ (ប្រហែល)', start:'7:00 ព្រឹក',
  short:'ជិះម៉ូតូដៃដូចពីសៀមរាប កាត់វាលស្រែ និងផ្លូវព្រៃ ទៅកាន់ឧទ្យានជាតិភ្នំគូលែន ងូតទឹកត្រជាក់នៅទឹកធ្លាក់ពិសិដ្ឋ និងស្វែងរកវត្ថុបុរាណខ្មែរតាមផ្លូវ។',
  full:[
   'ស្វែងយល់ពីសម្រស់ធម្មជាតិ និងបេតិកភណ្ឌវប្បធម៌នៃកម្ពុជា តាមរយៈដំណើរមួយថ្ងៃទៅកាន់ឧទ្យានជាតិភ្នំគូលែន ពីសៀមរាប។ ធ្វើដំណើរកាត់ជនបទដ៏ស្ងប់ស្ងាត់ វាលស្រែ និងភូមិប្រពៃណី មុននឹងឡើងតាមផ្លូវភ្នំដ៏ស្រស់ស្អាតនៃភ្នំគូលែន។',
   'ទៅលេងវត្តរុន និងភូមិត្បែងតាមផ្លូវ បន្ទាប់មកទទួលបានការហែលទឹកដ៏ស្រស់ស្រាយនៅទឹកធ្លាក់គូលែនដ៏ល្បីល្បាញ និងអាហារថ្ងៃត្រង់ដ៏ស្ងប់ស្ងាត់ក្នុងបរិយាកាសធម្មជាតិ។',
   'បន្តស្វែងយល់ពីព្រះពុទ្ធរូបផ្ទុំដ៏ពិសិដ្ឋដែលឆ្លាក់លើថ្មភ្នំ និងស្ទឹងសហស្សលិង្គដ៏អស្ចារ្យ ដែលមានចម្លាក់ហិណ្ឌូបុរាណនៅក្រោមទឹកហូរ។',
   'រីករាយជាមួយបទពិសោធន៍ដែលមិនអាចបំភ្លេចបាននៃធម្មជាតិ វប្បធម៌ក្នុងស្រុក និងប្រវត្តិសាស្ត្រខ្មែរ មុនពេលត្រឡប់ទៅសណ្ឋាគាររបស់អ្នកនៅសៀមរាប។'
  ],
  highlights:['ជិះម៉ូតូដៃដូចពេញមួយថ្ងៃ ពីសៀមរាប → ភ្នំគូលែន','ជិះម៉ូតូកាត់ភូមិជនបទពិតប្រាកដ','សត្វចិញ្ចឹម វាលស្រែ និងចម្ការត្នោត តាមផ្លូវជនបទ','ផ្លូវព្រៃដែលមិនទាន់ចាក់ថ្ម ជាមួយទិដ្ឋភាពភ្នំដ៏ទូលាយ','ហែលទឹកនៅទឹកធ្លាក់គូលែនដ៏ពិសិដ្ឋ','ព្រះពុទ្ធរូបផ្ទុំ និងស្ទឹងសហស្សលិង្គ'],
  included:['ទទួល និងជូនត្រឡប់ពីសណ្ឋាគារក្នុងក្រុងសៀមរាប','មគ្គុទ្ទេសក៍និយាយភាសាអង់គ្លេស','ការដឹកជញ្ជូនដោយម៉ូតូ','អ្នកបើកបរមានបទពិសោធន៍ក្នុងស្រុក','អាហារថ្ងៃត្រង់ជិតទឹកធ្លាក់គូលែន','ទឹកផឹកត្រជាក់','ជំនួយការធ្វើដំណើរពេញមួយដំណើរ'],
  excluded:['សំបុត្រចូលឧទ្យានជាតិភ្នំគូលែន','ចំណាយផ្ទាល់ខ្លួន','អាហារសម្រន់ និងភេសជ្ជៈបន្ថែម','ប្រាក់ទឹកតែ','ធានារ៉ាប់រងការធ្វើដំណើរ'],
  notice:'សូមពាក់ស្បែកជើងបិទជិត និងសម្លៀកបំពាក់ដែលអ្នកមិនខ្វល់ប្រសិនបើប្រឡាក់ធូលី ឬសើម - អ្នកនឹងជិះផ្លូវព្រៃ និងហែលទឹកនៅទឹកធ្លាក់។ សូមគ្របស្មា និងជង្គង់ នៅពេលទៅមើលព្រះពុទ្ធរូបផ្ទុំ។',
  itin:[
   ['7:00 ព្រឹក','មគ្គុទ្ទេសក៍ និងអ្នកបើកបររបស់យើងមកទទួលអ្នកនៅឡូប៊ីសណ្ឋាគារ។ ពិនិត្យឧបករណ៍ និងណែនាំពីផ្លូវដំណើរសង្ខេប មុនចេញដំណើរ។'],
   ['7:30 ព្រឹក','ជិះចេញកាត់ផ្លូវតូចៗក្នុងក្រុងសៀមរាប ចូលទៅជនបទ កាត់វាលស្រែ និងគោក្របីដែលកំពុងស៊ីស្មៅតាមដងផ្លូវ។'],
   ['9:00 ព្រឹក','ឈប់ទស្សនាវត្តរុន ជាវត្តព្រះពុទ្ធសាសនានៅជិតភ្នំបូក ហើយបន្តកាត់ភូមិត្បែងដ៏សាមញ្ញស្រស់ស្អាត។'],
   ['10:30 ព្រឹក','ផ្លូវក្រាលកៅស៊ូប្រែជាផ្លូវព្រៃ នៅពេលផ្លូវឡើងទៅកាន់ភ្នំគូលែន ភ្នំពិសិដ្ឋរបស់កម្ពុជា ជាមួយទិដ្ឋភាពទូលាយបើកចំហនៅគ្រប់វេន។'],
   ['11:15 ព្រឹក','ដល់ទឹកធ្លាក់គូលែន - ហែលក្នុងទឹកត្រជាក់ ជារង្វាន់ស្រស់ស្រាយក្រោយការជិះ (មានបន្ទប់ប្តូរសម្លៀកបំពាក់នៅទីនោះ)។'],
   ['12:30 រសៀល','អាហារថ្ងៃត្រង់ដោយសម្រាកស្រួលជិតទឹកធ្លាក់។'],
   ['1:30 រសៀល','ទស្សនាព្រះពុទ្ធរូបផ្ទុំ ដែលឆ្លាក់លើថ្មនៅសតវត្សរ៍ទី១៦។'],
   ['2:15 រសៀល','ដើរលេងតាមស្ទឹងសហស្សលិង្គ ដែលចម្លាក់បុរាណរាប់សតវត្សរ៍ស្ថិតនៅក្រោមទឹកហូរ។'],
   ['3:00 រសៀល','ចាប់ផ្តើមជិះត្រឡប់ទៅសៀមរាបវិញ តាមភូមិនានា ជាមួយទេសភាពស្រស់ស្អាត។'],
   ['4:00 រសៀល','ត្រឡប់មកដល់សណ្ឋាគាររបស់អ្នកវិញ។']
  ],
  stops:[
   ['7:00 ព្រឹក','ទទួលនៅឡូប៊ីសណ្ឋាគារ និងណែនាំផ្លូវដំណើរសង្ខេប។'],
   ['7:30 ព្រឹក','ជិះកាត់វាលស្រែនៅជនបទ។'],
   ['9:00 ព្រឹក','ឈប់នៅវត្តរុន និងភូមិត្បែង។'],
   ['10:30 ព្រឹក','ផ្លូវព្រៃឡើងភ្នំគូលែន។'],
   ['11:15 ព្រឹក','ហែលទឹកនៅទឹកធ្លាក់គូលែន។'],
   ['12:30 រសៀល','អាហារថ្ងៃត្រង់ជិតទឹកធ្លាក់។'],
   ['1:30 រសៀល','ទស្សនាព្រះពុទ្ធរូបផ្ទុំ។'],
   ['2:15 រសៀល','ដើរលេងស្ទឹងសហស្សលិង្គ។'],
   ['3:00 រសៀល','ជិះត្រឡប់ទៅសៀមរាបវិញតាមទេសភាពស្រស់ស្អាត។'],
   ['4:00 រសៀល','ត្រឡប់មកដល់សណ្ឋាគារវិញ។']
  ]
},
{
  title:'ដំណើរម៉ូតូ ២ ថ្ងៃ ភ្នំគូលែន និងកោះកេរ្តិ៍,  ដំណើរផ្សងព្រេងប្រាសាទក្នុងព្រៃ',
  caption:'ដំណើរបេសកកម្ម ២ ថ្ងៃ ភ្នំគូលែន,  កោះកេរ្តិ៍',
  location:'ភ្នំគូលែន និងកោះកេរ្តិ៍',
  short:'ដំណើរបេសកកម្មម៉ូតូ ២ ថ្ងៃ ពីទឹកធ្លាក់ពិសិដ្ឋគូលែនក្បែរសៀមរាប ទៅកាន់ប្រាសាទពីរ៉ាមីតដាច់ស្រយាលក្នុងព្រៃនៃកោះកេរ្តិ៍ ជាមួយការស្នាក់នៅពេលយប់ប្រកបដោយផាសុកភាព។',
  full:[
   'ដំណើរផ្សងព្រេងមួយចំនួនត្រូវការច្រើនជាងមួយថ្ងៃ - នេះគឺជាមួយក្នុងចំណោមនោះ។ ចេញដំណើរពីសៀមរាប ម៉ូតូរបស់អ្នកនឹងនាំអ្នកកាត់វាលស្រែ និងផ្លូវព្រៃ ទៅកាន់ភ្នំគូលែន ភ្នំដែលគោរពបំផុតរបស់កម្ពុជា។ នៅទីនោះ អ្នកនឹងឈរនៅមុខព្រះពុទ្ធរូបផ្ទុំ ដើរតាមស្ទឹងសហស្សលិង្គ និងងូតទឹកត្រជាក់ក្រោមទឹកធ្លាក់គូលែនដ៏ស្រស់ស្អាត មុននឹងសម្រាកយ៉ាងស្រួលនៅពេលយប់។',
   'ថ្ងៃទីពីរនាំអ្នកចូលជ្រៅទៅក្នុងព្រៃ ឆ្ពោះទៅកោះកេរ្តិ៍ - រាជធានីដែលត្រូវបានបំភ្លេចនៃចក្រភពខ្មែរនៅសតវត្សរ៍ទី១០ ដែលត្រូវបានព្រៃលេបបាត់អស់រាប់សតវត្ស។ ទៅដល់ប្រាសាទធំរាងពីរ៉ាមីតដ៏ខ្ពស់ត្រដែត ហើយដើរក្នុងចំណោមប្រាសាទបាក់បែកឆ្ងាយពីហ្វូងភ្ញៀវទេសចរ ដោយមានអ្នកបើកម៉ូតូដែលស្គាល់គ្រប់ផ្លូវ និងរាល់រឿងរ៉ាវនៅពីក្រោយថ្មទាំងនោះ ជាអ្នកនាំផ្លូវ។'
  ],
  highlights:['ជិះម៉ូតូកាត់ជនបទ និងព្រៃក្រាស់','ហែលទឹកនៅទឹកធ្លាក់ពិសិដ្ឋនៃភ្នំគូលែន','ព្រះពុទ្ធរូបផ្ទុំ និងស្ទឹងសហស្សលិង្គ','ប្រាសាទធំរាងពីរ៉ាមីតនៅកោះកេរ្តិ៍','ស្នាក់នៅរីសតមួយយប់ ជាមួយមគ្គុទ្ទេសក៍មានបទពិសោធន៍ក្នុងស្រុក'],
  included:['ទទួល និងជូនត្រឡប់ពីសណ្ឋាគារក្នុងក្រុងសៀមរាប','ម៉ូតូ និងប្រេងសម្រាប់ដំណើរ','មគ្គុទ្ទេសក៍ម៉ូតូមានបទពិសោធន៍ក្នុងស្រុក','ការស្នាក់នៅមួយយប់','ទឹកផឹកពេញមួយដំណើរ','អាហារថ្ងៃត្រង់ទាំងពីរថ្ងៃ','មួកសុវត្ថិភាព','ទស្សនាភ្នំគូលែន និងកោះកេរ្តិ៍ជាមួយមគ្គុទ្ទេសក៍','ស្វែងយល់ភូមិ និងជនបទក្នុងស្រុក'],
  excluded:['ថ្លៃចូលឧទ្យានជាតិភ្នំគូលែន','សំបុត្រចូលប្រាសាទកោះកេរ្តិ៍','ចំណាយផ្ទាល់ខ្លួន','អាហារពេលព្រឹក និងអាហារពេលល្ងាច','អាហារសម្រន់ និងភេសជ្ជៈបន្ថែម','ប្រាក់ទឹកតែ','ធានារ៉ាប់រងការធ្វើដំណើរ','សេវាកម្មណាដែលមិនបានរៀបរាប់ក្នុងបញ្ជីរួមបញ្ចូល'],
  stops:[
   ['ទទួល','សណ្ឋាគាររបស់អ្នកនៅសៀមរាប ថ្ងៃទី១។'],
   ['ថ្ងៃទី១','ជិះកាត់ជនបទ និងផ្លូវព្រៃ។'],
   ['ថ្ងៃទី១','ហែលទឹកនៅទឹកធ្លាក់ពិសិដ្ឋនៃភ្នំគូលែន។'],
   ['ថ្ងៃទី១','ទស្សនាព្រះពុទ្ធរូបផ្ទុំ និងស្ទឹងសហស្សលិង្គ។'],
   ['ស្នាក់ពេលយប់','ស្នាក់នៅយ៉ាងស្រួលតាមផ្លូវ។'],
   ['ថ្ងៃទី២','ជិះកាត់ព្រៃទៅប្រាសាទធំរាងពីរ៉ាមីតនៅកោះកេរ្តិ៍។'],
   ['ត្រឡប់មកដល់','សណ្ឋាគាររបស់អ្នក នៅចុងថ្ងៃទី២។']
  ]
},
{
  title:'ដំណើរម៉ូតូមួយថ្ងៃទៅប្រាសាទកោះកេរ្តិ៍,  រាជធានីបុរាណខ្មែរពីសៀមរាប',
  caption:'ដំណើរមួយថ្ងៃទៅប្រាសាទពីរ៉ាមីតកោះកេរ្តិ៍',
  location:'កោះកេរ្តិ៍',
  short:'ដំណើរម៉ូតូមួយថ្ងៃពេញកាត់ជនបទកម្ពុជា ទៅកាន់ប្រាសាទពីរ៉ាមីតប្រាសាទធំ ដែលលាក់ខ្លួនក្នុងព្រៃ ធ្លាប់ជារាជធានីនៃចក្រភពខ្មែរដ៏ខ្លាំងពូកែ។',
  full:[
   'ចាកចេញពីផ្លូវដ៏ស្គាល់ក្នុងក្រុងសៀមរាប ខណៈផ្លូវដីក្រហម និងវាលស្រែលាតសន្ធឹងនៅមុខកង់ម៉ូតូរបស់អ្នក។ ដំណើរម៉ូតូមួយថ្ងៃពេញនេះនាំអ្នកកាត់ភូមិដាច់ស្រយាល ដែលជីវិតប្រចាំថ្ងៃដំណើរការយឺតៗតាមចង្វាក់របស់វា រហូតដល់កោះកេរ្តិ៍ - ធ្លាប់ជារាជធានីដ៏រុងរឿងនៃចក្រភពខ្មែរនៅសតវត្សរ៍ទី១០ ឥឡូវត្រូវបានព្រៃយកមកវិញ។',
   'ពេលទៅដល់ប្រាសាទធំ ពីរ៉ាមីតរាងជាន់ៗរបស់វាលេចឡើងយ៉ាងអស្ចារ្យពីលើកំពូលដើមឈើ ផ្តល់ឱ្យអ្នកនូវការមើលឃើញដ៏កម្រ និងស្ងប់ស្ងាត់ អំពីអតីតកាលបុរាណរបស់កម្ពុជា។ ស្វែងយល់ពីប្រាសាទជុំវិញ ដែលរាយប៉ាយដូចជាបំណែករូបភាពនៃអាណាចក្រដែលត្រូវបានបំភ្លេច មុននឹងជិះត្រឡប់មកផ្ទះ - ពេញដោយធូលី ភាពរំភើប និងរឿងរ៉ាវដែលមានតម្លៃក្នុងការនិទាន។'
  ],
  highlights:['ជិះម៉ូតូស្រស់ស្អាតកាត់ជនបទកម្ពុជា','ទស្សនាប្រាសាទពីរ៉ាមីតប្រាសាទធំ','ប្រាសាទបុរាណដែលរុំព័ទ្ធដោយព្រៃ','វាលស្រែ និងទេសភាពភូមិដាច់ស្រយាល','មានអ្នកបើកម៉ូតូមានបទពិសោធន៍ក្នុងស្រុកជាអ្នកនាំផ្លូវ'],
  included:['ទទួល និងជូនត្រឡប់ពីសណ្ឋាគារក្នុងក្រុងសៀមរាប','ម៉ូតូ និងប្រេង','មគ្គុទ្ទេសក៍ម៉ូតូមានបទពិសោធន៍ក្នុងស្រុក','មួកសុវត្ថិភាព','ទឹកផឹកពេញមួយដំណើរ','អាហារថ្ងៃត្រង់','ទស្សនាប្រាសាទកោះកេរ្តិ៍ជាមួយមគ្គុទ្ទេសក៍','ស្វែងយល់ជនបទ និងភូមិក្នុងស្រុក'],
  excluded:['សំបុត្រចូលប្រាសាទកោះកេរ្តិ៍','ចំណាយផ្ទាល់ខ្លួន','អាហារពេលព្រឹក និងអាហារពេលល្ងាច','អាហារសម្រន់ និងភេសជ្ជៈបន្ថែម','ប្រាក់ទឹកតែ','ធានារ៉ាប់រងការធ្វើដំណើរ','សេវាកម្មណាដែលមិនបានរៀបរាប់ក្នុងបញ្ជីរួមបញ្ចូល'],
  stops:[
   ['ទទួល','សណ្ឋាគាររបស់អ្នកនៅសៀមរាប។'],
   ['តាមផ្លូវ','ជិះស្រស់ស្អាតកាត់វាលស្រែ និងភូមិ។'],
   ['ដល់','ប្រាសាទបុរាណនៅកោះកេរ្តិ៍ដែលរុំព័ទ្ធដោយព្រៃ។'],
   ['ស្វែងយល់','ប្រាសាទធំរាងពីរ៉ាមីតដ៏ខ្ពស់ត្រដែត។'],
   ['ត្រឡប់','ជិះត្រឡប់ទៅសៀមរាបវិញ។'],
   ['ត្រឡប់មកដល់','សណ្ឋាគាររបស់អ្នក។']
  ]
},
{
  title:'ដំណើរម៉ូតូទៅភូមិអណ្តែតកំពង់ភ្លុក និងថ្ងៃលិចលើទន្លេសាប សៀមរាប',
  caption:'ដំណើរម៉ូតូទៅភូមិអណ្តែតពេលថ្ងៃលិច',
  location:'កំពង់ភ្លុក បឹងទន្លេសាប',
  short:'ជិះម៉ូតូកាត់វាលស្រែ និងវត្តបុរាណ មុននឹងឡើងទូកចូលភូមិអណ្តែតកំពង់ភ្លុក ហើយបញ្ចប់ដោយថ្ងៃលិចពណ៌មាសលើបឹងទន្លេសាប។',
  full:[
   'ដំណើរផ្សងព្រេងពេលរសៀលនេះចាប់ផ្តើមដោយសំឡេងម៉ូតូហុងដាដ្រីម ដែលនាំអ្នកចេញពីសៀមរាបទៅទិសខាងកើត ចូលទៅក្នុងកម្ពុជាដែលភ្ញៀវទេសចរភាគច្រើនមិនដែលបានឃើញ។ ជិះកាត់ផ្សារក្នុងស្រុកដ៏មមាញឹក និងសាលារៀន រួចជិះតាមកសិករដែលកំពុងថែទាំវាលស្រែពណ៌បៃតងខៀវស្រងាត់។ ការឈប់នៅសិក្ខាសាលាសិប្បកម្មក្នុងស្រុក បង្ហាញពីសិល្បៈនៃការត្បាញកន្ត្រកខ្មែរប្រពៃណីដោយដៃ។',
   'ផ្លូវបន្តកាត់វត្តចេតិយបុរាណ និងចម្ការឈូកដ៏គួរឱ្យចាប់អារម្មណ៍ ដែលជាងសិប្បកម្មបំប្លែងសរសៃឈូកទៅជាក្រណាត់ដ៏កម្រមួយនៅលើពិភពលោក។ អាហារថ្ងៃត្រង់ត្រូវបានទទួលទានក្បែរមាត់អាងទឹកដ៏ស្ងប់ស្ងាត់ មុនពេលភាពអស្ចារ្យពិតប្រាកដចាប់ផ្តើម៖ ជិះម៉ូតូមួយម៉ោងទៅកំពង់ភ្លុក ភូមិផ្ទះលើសសរ ដែលលេចឡើងពីបឹងទន្លេសាប។ ប្តូរម៉ូតូរបស់អ្នកទៅជាទូក ហើយអណ្តែតកាត់សហគមន៍អណ្តែតទឹកនេះ ពេលថ្ងៃលិចចុះទាប ធ្វើឱ្យទឹកមានពណ៌មាស។'
  ],
  highlights:['ទស្សនាផ្សារក្នុងស្រុក និងសាលារៀនភូមិ','ចម្ការឈូកប្រពៃណី និងសិក្ខាសាលាក្រណាត់សរសៃឈូកធ្វើដោយដៃ','វត្តចេតិយបុរាណ','បង្ហាញសិប្បកម្មត្បាញកន្ត្រកកម្ពុជា','ជិះទូកមើលថ្ងៃលិចលើបឹងទន្លេសាប'],
  included:['ទទួល និងជូនត្រឡប់ពីសណ្ឋាគារក្នុងក្រុងសៀមរាប','ម៉ូតូហុងដាដ្រីម និងប្រេង','មគ្គុទ្ទេសក៍ម៉ូតូមានបទពិសោធន៍ក្នុងស្រុក','មួកសុវត្ថិភាព','ទស្សនាផ្សារក្នុងស្រុក និងភូមិជនបទ','ទស្សនាសិក្ខាសាលាត្បាញកន្ត្រកប្រពៃណី','ទស្សនាវត្តចេតិយ','ទស្សនាចម្ការសរសៃឈូក','អាហារថ្ងៃត្រង់ក្បែរអាងទឹក','ជិះទូកកាត់ភូមិអណ្តែតកំពង់ភ្លុក','ទឹកផឹកពេញមួយដំណើរ'],
  excluded:['ថ្លៃចូលបឹងទន្លេសាប / កំពង់ភ្លុក','ចំណាយផ្ទាល់ខ្លួន','អាហារសម្រន់ និងភេសជ្ជៈបន្ថែម','ប្រាក់ទឹកតែ','ធានារ៉ាប់រងការធ្វើដំណើរ','សេវាកម្មណាដែលមិនបានរៀបរាប់ក្នុងបញ្ជីរួមបញ្ចូល'],
  stops:[
   ['ទទួល','សណ្ឋាគាររបស់អ្នកនៅសៀមរាប។'],
   ['ទស្សនា','ផ្សារក្នុងស្រុក និងសាលារៀនភូមិ។'],
   ['ឈប់','វត្តចេតិយ និងសិក្ខាសាលាចម្ការឈូក។'],
   ['មើល','ការបង្ហាញត្បាញកន្ត្រកតាមបែបប្រពៃណី។'],
   ['ថ្ងៃលិច','ជិះទូកចូលភូមិអណ្តែតកំពង់ភ្លុក។'],
   ['ត្រឡប់មកដល់','សណ្ឋាគាររបស់អ្នក។']
  ]
},
{
  title:'ដំណើរម៉ូតូ ៣ ថ្ងៃ សៀមរាប,  បាត់ដំបង ល្អាងប្រចៀវ រថភ្លើងឫស្សី និងជនបទកម្ពុជា',
  caption:'ដំណើរផ្សងព្រេងម៉ូតូទៅបាត់ដំបង',
  location:'បាត់ដំបង',
  short:'ដំណើរម៉ូតូ ៣ ថ្ងៃ ពីសៀមរាបទៅបាត់ដំបង ជាមួយទិដ្ឋភាពប្រចៀវចេញពីល្អាងពេលថ្ងៃលិច ការជិះរថភ្លើងឫស្សី និងផ្លូវជនបទដ៏ស្រស់ស្អាតបំផុតរបស់កម្ពុជា។',
  full:[
   'នេះគឺជាដំណើរបើកបរសម្រាប់អ្នកដែលស្វែងរកកម្ពុជាពិតប្រាកដ។ ចេញដំណើរពីសៀមរាប ម៉ូតូរបស់អ្នកដើរតាមផ្លូវតូចៗកាត់ជនបទដ៏ស្រស់ស្អាតបំផុតមួយចំនួនរបស់ប្រទេស ដើរកាត់វាលស្រែ និងភូមិដែលជីវិតប្រព្រឹត្តទៅយ៉ាងស្ងប់ស្ងាត់ មិនប្រញាប់ប្រញាល់ និងគ្មានការសម្តែង។',
   'នៅពេលថ្ងៃដំបូងជិតផុតទៅ សូមទស្សនាទិដ្ឋភាពធម្មជាតិដ៏អស្ចារ្យមួយ៖ ប្រចៀវរាប់ពាន់ក្បាលហោះចេញពីល្អាងប្រចៀវទៅកាន់មេឃដែលកំពុងងងឹត។ ថ្ងៃទីពីរនាំអ្នកចូលទៅក្នុងបាត់ដំបង ជាកន្លែងដែលអ្នកនឹងជិះរថភ្លើងឫស្សីដ៏ល្បីល្បាញ ទស្សនាប្រាសាទដែលមានអាយុរាប់សតវត្ស និងសម្រាកនៅក្បែរទឹកដ៏ស្ងប់ស្ងាត់នៃអាងកំពីងពួយ។ ជាមួយនឹងការស្នាក់នៅដ៏ស្រណុកស្រួលរាល់យប់ និងសកម្មភាពទាំងអស់រួមបញ្ចូលរួចហើយ ដំណើរ ៣ ថ្ងៃនេះបញ្ចូលគ្នានូវការផ្សងព្រេង វប្បធម៌ និងភាពស្ងប់ស្ងាត់នៃជនបទ ក្នុងដំណើរជិះមួយដែលមិនអាចបំភ្លេចបាន។'
  ],
  highlights:['ជិះម៉ូតូស្រស់ស្អាតពីសៀមរាបទៅបាត់ដំបង','ទិដ្ឋភាពប្រចៀវចេញពីល្អាងពេលថ្ងៃលិច','ជិះរថភ្លើងឫស្សីដ៏ល្បីល្បាញ','ទស្សនាប្រាសាទបុរាណ','អាងកំពីងពួយ និងទេសភាពភូមិជនបទ'],
  included:['ទទួល និងជូនត្រឡប់ពីសណ្ឋាគារក្នុងក្រុងសៀមរាប','ម៉ូតូ និងប្រេងពេញមួយដំណើរ','មគ្គុទ្ទេសក៍ម៉ូតូមានបទពិសោធន៍ក្នុងស្រុក','មួកសុវត្ថិភាព','ស្នាក់នៅពីរយប់','បទពិសោធន៍មើលប្រចៀវចេញពីល្អាងពេលថ្ងៃលិច','ជិះរថភ្លើងឫស្សីនៅបាត់ដំបង','ទស្សនាប្រាសាទបុរាណ','ទស្សនាអាងកំពីងពួយ','អាហារថ្ងៃត្រង់ក្នុងអំឡុងដំណើរ','ទឹកផឹកពេញមួយដំណើរ','ស្វែងយល់ជនបទ និងភូមិក្នុងស្រុក'],
  excluded:['ថ្លៃចូលប្រាសាទ (បើមាន)','អាហារពេលព្រឹក និងអាហារពេលល្ងាច','ចំណាយផ្ទាល់ខ្លួន','អាហារសម្រន់ និងភេសជ្ជៈបន្ថែម','ប្រាក់ទឹកតែ','ធានារ៉ាប់រងការធ្វើដំណើរ','សេវាកម្មណាដែលមិនបានរៀបរាប់ក្នុងបញ្ជីរួមបញ្ចូល'],
  stops:[
   ['ទទួល','សណ្ឋាគាររបស់អ្នកនៅសៀមរាប ថ្ងៃទី១។'],
   ['ថ្ងៃទី១','ជិះស្រស់ស្អាតពីសៀមរាបទៅបាត់ដំបង។'],
   ['ថ្ងៃលិច','ទិដ្ឋភាពប្រចៀវចេញពីល្អាង។'],
   ['ថ្ងៃទី២','ជិះរថភ្លើងឫស្សីដ៏ល្បីល្បាញ។'],
   ['ថ្ងៃទី២-៣','ទស្សនាប្រាសាទបុរាណ និងអាងកំពីងពួយ។'],
   ['ត្រឡប់មកដល់','សណ្ឋាគាររបស់អ្នក នៅចុងថ្ងៃទី៣។']
  ]
}
]}};

/* ---------- engine ---------- */
function lang(){ return document.documentElement.getAttribute('lang') || 'en'; }
function ui(key, fallback){
  var l = lang();
  var v = (UI[l] && UI[l][key]) || EN[key];
  return v !== undefined ? v : (fallback !== undefined ? fallback : key);
}
function fmt(key, n){ return ui(key).replace('{n}', n); }
function tourTr(panelKey, idx){
  var d = TOURS[lang()];
  return (d && d[panelKey] && d[panelKey][idx]) || null;
}

// Sidebar itinerary data for the inline panel scripts
function sidebar(panelId, id){
  var tr = tourTr(String(panelId).replace('panel-',''), parseInt(id,10)-1);
  if(!tr) return null;
  var out = {};
  if(tr.title) out.title = tr.title;
  if(tr.stops) out.stops = tr.stops;
  return out;
}

// Static text, mapped by exact English text
var STATIC_MAP = {};
(function(){
  var pairs = {
    '*starting price':'startPrice', '*per person, group tour':'perPerson', '*per rider, group tour':'perRider',
    'Details':'details', 'Hide itinerary':'hideItin', 'Show itinerary':'showItin', 'Use my location':'useLoc',
    'Highlights':'h_highlights', 'Tour Itinerary':'h_itinerary', 'Included':'h_included', 'Excluded':'h_excluded', 'About this tour':'h_about',
    'Book Now':'bookNow', 'Pay later 😊':'payLater', 'Please note:':'pleaseNote',
    'Ride Different. Explore Deeper. Give Back.':'tagline', '← Back to Home':'backHome',
    'View statement':'viewStatement', 'Clear form':'clearForm', 'Review your request':'reviewReq',
    'Double-check the details below, then send it straight to us on WhatsApp.':'reviewSub',
    'Edit details':'editDetails', 'Change package':'changePkg',
    'Tap a start day, then an end day for a multi-day trip.':'dateHint'
  };
  for(var k in pairs) STATIC_MAP[k] = pairs[k];
})();
var STATIC_SEL = '.bt-price-note, .bt-details span, .tl-section h4, ' +
  '.tl-brand-tagline, .tl-brand-back-link, .tl-sticky-paylater, #tlStickyBookBtn span, .tl-pricenote strong, ' +
  '#bkViewStatementBtn span, #bkClearFormBtn, .booking-summary h4, .booking-summary > .booking-sub, ' +
  '#bkEditDetailsBtn, #bkBackToPackageBtn, .bk-date-hint';

function applyStatic(){
  var nodes = document.querySelectorAll(STATIC_SEL);
  var l = lang();
  for(var i=0;i<nodes.length;i++){
    var el = nodes[i];
    if(el.__tiEn === undefined){
      var txt = el.textContent.trim();
      if(!STATIC_MAP[txt]) { el.__tiEn = null; continue; }
      el.__tiEn = txt;
    }
    if(el.__tiEn === null) continue;
    var v = (l === 'en') ? el.__tiEn : ui(STATIC_MAP[el.__tiEn]);
    if(el.textContent !== v) el.textContent = v;
  }
}

var ATTRS = ['full','highlights','included','excluded','shortdesc','notice','itinerary','location','duration','distance','tourstart','pricenote'];

function applyCards(){
  var l = lang();
  var panels = document.querySelectorAll('.tours-panel');
  for(var p=0;p<panels.length;p++){
    var panel = panels[p];
    var pk = panel.id.replace('panel-','');
    var cards = panel.querySelectorAll('.bt-card');
    for(var i=0;i<cards.length;i++){
      var card = cards[i];
      var h3 = card.querySelector('h3');
      var cap = card.querySelector('.bt-card-caption span:last-child');
      var loc = card.querySelector('.bt-badge-location span');
      var lis = card.querySelectorAll('.bt-card-list li');
      if(!card.__tiEn){
        var o = { attrs:{}, h3:h3 ? h3.textContent : '', cap:cap ? cap.textContent : '', loc:loc ? loc.textContent : '', lis:[] };
        ATTRS.forEach(function(a){ o.attrs[a] = card.getAttribute('data-'+a); });
        for(var j=0;j<lis.length;j++) o.lis.push(lis[j].textContent);
        card.__tiEn = o;
        card.setAttribute('data-en-title', o.h3.trim());
      }
      var en = card.__tiEn, tr = tourTr(pk, i);
      function setAttr(a, v){
        if(v === null || v === undefined){ card.removeAttribute('data-'+a); }
        else card.setAttribute('data-'+a, v);
      }
      // text
      if(h3) h3.textContent = (tr && tr.title) || en.h3;
      if(cap) cap.textContent = (tr && tr.caption) || en.cap;
      if(loc) loc.textContent = (tr && tr.location) || en.loc;
      for(var j2=0;j2<lis.length;j2++){
        lis[j2].textContent = (tr && tr.highlights && tr.highlights[j2]) || en.lis[j2];
      }
      // data attributes read by the detail panel
      ATTRS.forEach(function(a){ setAttr(a, en.attrs[a]); });
      if(tr){
        if(tr.full) setAttr('full', tr.full.join('||'));
        if(tr.highlights) setAttr('highlights', tr.highlights.join('|'));
        if(tr.included) setAttr('included', tr.included.join('|'));
        if(tr.excluded) setAttr('excluded', tr.excluded.join('|'));
        if(tr.short) setAttr('shortdesc', tr.short);
        if(tr.notice) setAttr('notice', tr.notice);
        if(tr.itin) setAttr('itinerary', tr.itin.map(function(x){ return x[0]+'::'+x[1]; }).join('||'));
        if(tr.location) setAttr('location', tr.location);
        if(tr.duration) setAttr('duration', tr.duration);
        if(tr.distance) setAttr('distance', tr.distance);
        if(tr.start) setAttr('tourstart', tr.start);
      }
      if(l !== 'en' && en.attrs.pricenote && /see the rates above/.test(en.attrs.pricenote)){
        setAttr('pricenote', ui('priceNoteTiers'));
      }
    }
    // dropdown options
    var opts = panel.querySelectorAll('.tour-select-option');
    for(var k=0;k<opts.length;k++){
      var opt = opts[k];
      if(opt.__tiEn === undefined) opt.__tiEn = opt.textContent.trim();
      var t2 = tourTr(pk, k);
      var nv = (t2 && t2.title) || opt.__tiEn;
      if(opt.textContent !== nv) opt.textContent = nv;
    }
  }
}

function applyDynamic(){
  (window.__srRerender||[]).forEach(function(fn){ try{ fn(); }catch(e){} });
  var tg = document.querySelectorAll('.bt-itin-toggle');
  for(var i=0;i<tg.length;i++){
    var list = document.getElementById('btItinList');
    var hidden = list && list.style.display === 'none';
    tg[i].textContent = ui(hidden ? 'showItin' : 'hideItin');
  }
  var lb = document.querySelectorAll('.bt-itin-map-locate');
  for(var j=0;j<lb.length;j++){
    var sp = lb[j].querySelector('span');
    if(sp && !lb[j].classList.contains('is-active')) sp.textContent = ui('useLoc');
    else if(sp) sp.textContent = ui('usingLoc');
  }
}
function apply(){
  applyCards();
  applyStatic();
  applyDynamic();
}

function merge(panelKey, id, base){
  if(!base) return base;
  var tr = tourTr(panelKey, parseInt(id,10)-1);
  if(!tr) return base;
  var o = {}; for(var k in base) o[k] = base[k];
  if(tr.title) o.title = tr.title;
  if(tr.stops) o.stops = tr.stops;
  return o;
}
window.SR_TI = { ui: ui, fmt: fmt, sidebar: sidebar, apply: apply, tour: tourTr, merge: merge };

document.addEventListener('langchange', apply);
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
else apply();
window.addEventListener('load', apply);
})();
