// 뉴욕 연말 여행 일정 데이터 — index.html(지도)과 table.html(표)이 같이 씀. 일정 수정은 여기서만.
// 필드: t 시간 · n 장소 · k 아이콘 · q 구글맵 검색어 · w 위키 문서 · ll 좌표 · memo 메모
//       must 필수 · rsv 예약완료 · book 예약 방법(예약 전이면 '예약 필요' 표시) · nomap 지도 제외 · noroute 동선 제외 · how {m: walk|subway|taxi|ferry, x: 설명}
const HOTEL={n:'숙소 JGSTAY',k:'hotel',q:'JGSTAY Times Square 765 8th Ave New York',ll:[40.7600,-73.9877],hotel:true};
const P=(o)=>o;
const DAYS=[
 {d:'12/25',w:'금',c:'#EE352E',t:'#fff',title:'도착 · 북창동순두부 · 크리스마스 밤 산책',
  tip:'17:40 도착이라 입국심사·이동하면 숙소는 20시쯤이에요. 짐만 풀고 한인타운에서 순두부로 저녁 → 록펠러 트리 → 타임스퀘어 걸어서 귀가. 크리스마스라 북창동이 여는지 미리 전화로 확인(212-967-1900), 닫았으면 타임스퀘어에서 할랄 카트나 조각 피자. 피곤하면 트리는 다음 날(탑오브더락 가는 길)에 봐도 돼요.',
  s:[
   P({t:'17:40',n:'JFK 공항 도착',k:'plane',q:'JFK Airport',w:'John_F._Kennedy_International_Airport',ll:[40.6413,-73.7781],nomap:true,memo:'입국심사 1~2시간 예상 · 크리스마스 저녁이라 택시 줄 확인'}),
   P({...HOTEL,t:'20:00',memo:'체크인 · 짐 풀기. 엘리베이터 없는 건물이라 큰 짐은 프런트에',how:{m:'taxi',x:'택시·우버 약 50분~1시간'}}),
   P({t:'20:45',n:'북창동순두부 (BCD Tofu House)',k:'food',q:'BCD Tofu House 5 W 32nd St New York',ll:[40.7475,-73.9861],must:true,memo:'순두부찌개 + 돌솥밥 · 예약 없이 줄 서기 · 금요일은 새벽 5시까지 (주문 4시 마감) · 크리스마스 영업은 전화 확인 212-967-1900',how:{m:'taxi',x:'택시 약 10분'}}),
   P({t:'22:00',n:'록펠러센터 트리 · 삭스 라이트쇼',k:'tree',q:'Rockefeller Center Christmas Tree',w:'Rockefeller_Center_Christmas_Tree',ll:[40.7587,-73.9787],must:true,memo:'트리 야경과 맞은편 삭스 백화점 외벽 조명쇼 · 점등·쇼 시간은 당일 확인',how:{m:'subway',x:'34 St-Herald Sq역 → 47-50 Sts-Rockefeller Ctr역 · 약 15분'}}),
   P({t:'22:30',n:'타임스퀘어 야경',k:'star',q:'Times Square New York',w:'Times_Square',ll:[40.7580,-73.9855],memo:'숙소 가는 길에 한 바퀴',how:{m:'walk',x:'도보 10분'}}),
   P({...HOTEL,t:'22:50',memo:'귀가 · 바로 취침 (시차 적응)',how:{m:'walk',x:'도보 5분'}})
 ]},
 {d:'12/26',w:'토',c:'#0039A6',t:'#fff',title:'5번가 · MoMA · 갤러거스 · 세인트패트릭 · 탑오브더락 · 타임스퀘어 · 한인타운',
  tip:'하루 종일 미드타운을 걸어 다니는 날이에요. 5번가 북쪽(플라자 앞)에서 시작해 남쪽으로 내려오고, MoMA 뒤 갤러거스에서 점심, 탑오브더락 16:00 노을 뒤 타임스퀘어 → 한인타운으로 마무리. MoMA는 10:30 개관.',
  s:[
   P({...HOTEL,t:'09:00'}),
   P({t:'09:15',n:'5번가 카페',k:'food',q:'cafe Fifth Avenue 57th Street New York',w:'Fifth_Avenue',ll:[40.7638,-73.9738],memo:'커피 한 잔 하며 5번가 명품관 크리스마스 쇼윈도 구경',how:{m:'walk',x:'도보 15분'}}),
   P({t:'10:00',n:'퓰리처 분수 (그랜드아미 플라자)',k:'pin',q:'Pulitzer Fountain Grand Army Plaza New York',w:'Pulitzer_Fountain',ll:[40.7644,-73.9734],memo:'플라자 호텔 앞 광장 · 센트럴파크 남동쪽 입구',how:{m:'walk',x:'도보 3분'}}),
   P({t:'10:15',n:'트럼프 타워',k:'pin',q:'Trump Tower 725 Fifth Avenue',w:'Trump_Tower',ll:[40.7624,-73.9738],memo:'1층 아트리움 · 폭포 벽 구경 (무료, 보안검색)',how:{m:'walk',x:'도보 3분'}}),
   P({t:'10:30',n:'MoMA',k:'museum',q:'Museum of Modern Art New York',w:'Museum_of_Modern_Art',ll:[40.7614,-73.9776],must:true,memo:'개관 시간 입장 · 고흐 별이 빛나는 밤 · 5층 하이라이트 · 12:30 출발',how:{m:'walk',x:'도보 5분'}}),
   P({t:'12:45',n:'갤러거스 스테이크하우스 (점심)',book:'Gallaghers 공식 사이트·OpenTable · 12/26 12:45 · 1인',k:'food',q:'Gallaghers Steakhouse 228 W 52nd St New York',w:'Gallagher%27s_Steakhouse',ll:[40.7631,-73.9840],must:true,memo:'1927년부터 이어온 스테이크하우스 · 창가 숙성고 고기 구경 · 11:45 오픈 · 13:45 출발',how:{m:'walk',x:'도보 10분'}}),
   P({t:'14:00',n:'세인트패트릭 성당 내부',k:'pin',q:"St. Patrick's Cathedral New York",w:"St._Patrick's_Cathedral_(Manhattan)",ll:[40.7585,-73.9760],memo:'무료 입장 · 미사 시간엔 조용히. 스테인드글라스',how:{m:'walk',x:'도보 12분'}}),
   P({t:'14:30',n:'매그놀리아 베이커리 (록펠러센터점)',k:'shop',q:'Magnolia Bakery Rockefeller Center 1240 6th Ave',w:'Magnolia_Bakery',ll:[40.7596,-73.9811],memo:'바나나 푸딩 · 컵케이크 디저트',how:{m:'walk',x:'도보 7분'}}),
   P({...HOTEL,t:'15:00',memo:'휴식. 15:45에 출발',how:{m:'walk',x:'도보 10분'}}),
   P({t:'16:00',n:'탑오브더락',k:'view',q:'Top of the Rock Observation Deck',w:'30_Rockefeller_Plaza',ll:[40.7593,-73.9794],must:true,rsv:true,memo:'✅ 16:00 예약. 일몰 16:35라 낮·노을·야경을 다 봐요. 엠파이어가 정면',how:{m:'walk',x:'도보 10분'}}),
   P({t:'17:45',n:'타임스퀘어 위싱 월',k:'star',q:'Times Square Wishing Wall',w:'Times_Square',ll:[40.7580,-73.9855],memo:'새해 소원을 종이에 적어 붙이면 12/31 볼드롭 꽃가루로 뿌려져요 · 연말 한정',how:{m:'walk',x:'도보 10분'}}),
   P({t:'18:30',n:'수제버거',k:'food',q:'burger near Times Square New York',ll:[40.7600,-73.9870],memo:'타임스퀘어·헬스키친 쪽 수제버거집',how:{m:'walk',x:'도보 5분'}}),
   P({t:'19:45',n:'한인타운',k:'food',q:'Koreatown 32nd Street New York',w:'Koreatown,_Manhattan',ll:[40.7478,-73.9864],memo:'32가 한인타운 산책 · 디저트·야식 · 한인 마트 구경',how:{m:'subway',x:'N·Q·R·W선 → 34 St-Herald Sq역 · 약 10분 (도보 20분)'}}),
   P({...HOTEL,t:'21:00',memo:'귀가',how:{m:'taxi',x:'택시 약 10분 (도보 20분)'}})
 ]},
 {d:'12/27',w:'일',c:'#FF6319',t:'#fff',title:'서밋 · 자연사박물관 · 센트럴파크 · 5번가 · 트램 · 링컨센터',
  tip:'서밋(08:00)·자연사박물관 예매 완료. 서밋 끝나면 그랜드센트럴에서 아침 먹고 박물관으로. 박물관 옆 쉐이크쉑에서 점심 → 센트럴파크를 가로질러 플라자·애플스토어 → 트램에서 노을(16:35) → 콜럼버스 서클·링컨센터 야경.',
  s:[
   P({...HOTEL,t:'07:35'}),
   P({t:'08:00',n:'서밋 원 밴더빌트',book:'앳홈트립 예매 · 12/27 08:00 입장',k:'view',q:'SUMMIT One Vanderbilt',w:'One_Vanderbilt',ll:[40.7531,-73.9787],must:true,rsv:true,memo:'✅ 08:00 입장 예매 완료 (앳홈트립) · 아침 햇빛에 거울방이 가장 밝고 한산해요. 바닥이 거울이라 치마는 피하세요 · 1시간 30분쯤',how:{m:'walk',x:'도보 15분'}}),
   P({t:'09:45',n:'그랜드센트럴 아침',k:'food',q:'Grand Central Terminal Dining Concourse',w:'Grand_Central_Terminal',ll:[40.7527,-73.9772],memo:'서밋 바로 아래 · 메인 홀 구경하고 지하 푸드코트나 카페에서 아침 · 10:35 출발',how:{m:'walk',x:'도보 2분'}}),
   P({t:'11:00',n:'자연사박물관',k:'museum',q:'American Museum of Natural History',w:'American_Museum_of_Natural_History',ll:[40.7813,-73.9740],must:true,rsv:true,memo:'✅ 예약 완료 · 공룡 화석관 · 대왕고래 모형 · 13:00 출발',how:{m:'taxi',x:'택시 약 20분'}}),
   P({t:'13:05',n:'쉐이크쉑 (어퍼웨스트)',k:'food',q:'Shake Shack Upper West Side 366 Columbus Ave',w:'Shake_Shack',ll:[40.7808,-73.9766],memo:'박물관 바로 옆 · 쉑버거 + 쉐이크',how:{m:'walk',x:'도보 3분'}}),
   P({t:'14:00',n:'센트럴파크 (베데스다 분수 · 더 몰)',k:'park',q:'Bethesda Fountain Central Park',w:'Bethesda_Terrace_and_Fountain',ll:[40.7740,-73.9708],memo:'서쪽 입구로 들어가 베데스다 분수 → 가로수길(더 몰) → 울먼 링크 따라 남쪽으로',how:{m:'walk',x:'공원 가로질러 도보 15분'}}),
   P({t:'15:00',n:'플라자 호텔',k:'pin',q:'The Plaza Hotel New York',w:'Plaza_Hotel',ll:[40.7646,-73.9744],memo:'나 홀로 집에 2 그 호텔 · 로비 크리스마스 장식',how:{m:'walk',x:'공원 남쪽 출구 도보 15분'}}),
   P({t:'15:25',n:'애플스토어 5번가',k:'shop',q:'Apple Fifth Avenue',w:'Apple_Fifth_Avenue',ll:[40.7637,-73.9727],memo:'유리 큐브 매장 · 24시간',how:{m:'walk',x:'도보 2분'}}),
   P({t:'16:05',n:'루즈벨트섬 트램',k:'view',q:'Roosevelt Island Tramway Manhattan',w:'Roosevelt_Island_Tramway',ll:[40.7613,-73.9645],must:true,memo:'메트로카드·OMNY로 타는 케이블카. 이스트강 노을(16:35). 왕복 약 40분',how:{m:'walk',x:'59가 따라 도보 12분'}}),
   P({t:'17:15',n:'콜럼버스 서클',k:'pin',q:'Columbus Circle New York',w:'Columbus_Circle',ll:[40.7681,-73.9819],memo:'원형 광장 야경 · 도이치뱅크 센터 쇼핑몰',how:{m:'taxi',x:'택시 약 15분 (N·R·W선 → 57 St-7 Av)'}}),
   P({t:'18:00',n:'링컨센터',k:'star',q:'Lincoln Center Josie Robertson Plaza',w:'Lincoln_Center_for_the_Performing_Arts',ll:[40.7725,-73.9835],memo:'분수 광장 야경 · 오페라하우스 샹들리에',how:{m:'walk',x:'브로드웨이 따라 도보 10분'}}),
   P({t:'18:45',n:'치폴레',k:'food',q:'Chipotle near Lincoln Center New York',w:'Chipotle_Mexican_Grill',ll:[40.7735,-73.9820],memo:'부리또 볼',how:{m:'walk',x:'도보 3분'}}),
   P({...HOTEL,t:'19:45',memo:'귀가',how:{m:'subway',x:'1선 66 St역 → 50 St역 · 약 15분'}})
 ]},
 {d:'12/28',w:'월',c:'#FCCC0A',t:'#13203A',title:'메트 · 마리.네 핸드롤 · 로켓츠 · 엣지 · 브라이언트파크 · 수트르',
  tip:'로켓츠(14:00) · 엣지(16:00 노을) · 점심 마리.네(12:30)는 시간 지정이라 미리 예약하세요. 저녁 수트르(20:00)는 예약 완료. 메트는 2시간이라 하이라이트만 봐요.',
  s:[
   P({...HOTEL,t:'09:30'}),
   P({t:'10:00',n:'메트로폴리탄 미술관',k:'museum',q:'The Metropolitan Museum of Art',w:'Metropolitan_Museum_of_Art',ll:[40.7794,-73.9632],must:true,memo:'개관 시간에 맞춰 입장. 2시간이라 하이라이트만 (이집트 덴두르 신전 · 유럽 회화) · 12:00 출발',how:{m:'taxi',x:'택시 약 15분'}}),
   P({t:'12:30',n:'마리.네 핸드롤 (Mari.ne Handroll)',book:'Resy · Mari.Ne Handroll · 12/28 12:30 PM · 1인 (12/26 기준 자리 있음)',k:'food',q:'Mari.ne Handroll 135 W 41st St New York',ll:[40.7549,-73.9857],must:true,memo:'점심 · 미쉐린 셰프 심성철의 핸드롤 바 · 가리비·연어 핸드롤, 만두 추천 · 카운터석 · 13:30 출발',how:{m:'taxi',x:'택시 약 20분'}}),
   P({t:'14:00',n:'로켓츠 크리스마스 스펙태큘러',book:'rockettes.com · 12/28 14:00 회차',k:'star',q:'Radio City Music Hall',w:'Radio_City_Music_Hall',ll:[40.7600,-73.9800],must:true,memo:'라디오시티 뮤직홀 · 연말 시즌에만 하는 공연 · 약 90분',how:{m:'walk',x:'6번가 따라 도보 약 12분'}}),
   P({t:'16:00',n:'엣지 전망대 노을',book:'edgenyc.com · 12/28 16:00 전후 회차',k:'view',q:'Edge NYC Hudson Yards',w:'30_Hudson_Yards',ll:[40.7537,-74.0011],must:true,memo:'공연 끝나면(15:30쯤) 바로 택시. 일몰 16:35 → 해 지고 불 켜진 야경까지 보고 17:30 출발',how:{m:'taxi',x:'택시·우버 약 15~20분'}}),
   P({t:'18:00',n:'브라이언트파크 윈터빌리지',k:'shop',q:'Bryant Park Winter Village',w:'Bryant_Park',ll:[40.7536,-73.9832],memo:'크리스마스 마켓 · 아이스링크 구경 · 19:30 출발',how:{m:'subway',x:'7선 34 St-Hudson Yards역 → 5 Av역 · 약 15분'}}),
   P({t:'20:00',n:'수트르 (Soothr · 태국 국수)',book:'opentable.com/r/soothr-new-york · 12/28 8:00 PM · 1인',k:'food',q:'Soothr 204 E 13th St New York',ll:[40.7323,-73.9873],must:true,rsv:true,memo:'✅ 20:00 예약 (1인) · 비빔 게살국수(ba mii pu) · 치킨 카오소이 추천 · 월요일은 22시까지 · 212-844-9789',how:{m:'subway',x:'Times Sq-42 St역 N·Q·R·W선 → 14 St-Union Sq역, 도보 7분 · 약 25분'}}),
   P({...HOTEL,t:'21:45',memo:'귀가 · 휴식',how:{m:'subway',x:'14 St-Union Sq역 N·R·W선 → 49 St역 · 약 25분'}})
 ]},
 {d:'12/29',w:'화',c:'#00933C',t:'#fff',title:'다운타운 · 자유의여신상 · 브루클린 브릿지 · 덤보 · 페리 · 피터루거',
  tip:'자유의여신상 페디스털은 12:00 배로 예약했어요(신분증 지참). 크라운은 여행 기간 내내 매진이에요. 섬에서 돌아와 9/11 메모리얼·오큘러스에서 늦은 점심. 그다음 브루클린 브릿지를 걸어서 건너며 노을(16:35)을 보고, 덤보에서 NYC 페리를 타고 강 위 야경을 보며 피터루거로 가요. 엘리스섬은 시간이 안 돼서 뺐어요.',
  s:[
   P({...HOTEL,t:'10:20',memo:'아침 든든히 먹고 출발 (점심이 14시 넘어서) · 50 St역에서 1선 탑승'}),
   P({t:'10:50',n:'월스트리트 황소상',k:'pin',q:'Charging Bull New York',w:'Charging_Bull',ll:[40.7056,-74.0134],memo:'사진만 찍고 바로 배터리파크로',how:{m:'subway',x:'1선 → Rector St역, 도보 5분 · 약 25분'}}),
   P({t:'11:20',n:'배터리파크 페리 선착장',k:'ferry',q:'Statue City Cruises Battery Park',w:'The_Battery_(Manhattan)',ll:[40.7033,-74.0170],must:true,memo:'12:00 배. 보안검색 때문에 30~40분 전 도착 · 예약자 이름과 같은 신분증 필수',how:{m:'walk',x:'도보 5분'}}),
   P({t:'12:15',n:'자유의여신상 페디스털',book:'statuecitycruises.com · New York (Battery Park) → Pedestal Reserve · 12/29 12:00 PM',k:'statue',q:'Statue of Liberty',w:'Statue_of_Liberty',ll:[40.6892,-74.0445],must:true,rsv:true,memo:'✅ 12:00 배 예약 완료 · 받침대 안 전망대까지 올라가요. 큰 가방은 사물함에 · 배고프면 섬 안 카페에서 간단히',noroute:true,how:{m:'ferry',x:'페리 약 15분'}}),
   P({t:'14:00',n:'배터리파크 복귀',k:'ferry',q:'Statue City Cruises Battery Park',w:'The_Battery_(Manhattan)',ll:[40.7033,-74.0170],memo:'13:45쯤 배 탑승 (엘리스섬은 내리지 않고 통과)',noroute:true,how:{m:'ferry',x:'페리 약 15분'}}),
   P({t:'14:20',n:'9/11 메모리얼 · 오큘러스',k:'pin',q:'9/11 Memorial & Museum',w:'National_September_11_Memorial_%26_Museum',ll:[40.7115,-74.0134],memo:'늦은 점심은 오큘러스나 브룩필드플레이스 푸드홀에서 · 15:45 출발',how:{m:'walk',x:'도보 15분'}}),
   P({t:'16:00',n:'브루클린 브릿지 맨해튼 입구',k:'bridge',q:'Brooklyn Bridge Pedestrian Entrance Manhattan',w:'Brooklyn_Bridge',ll:[40.7123,-74.0040],memo:'다리 위에서 노을을 보려면 16:15 전에는 건너기 시작',how:{m:'walk',x:'도보 12분'}}),
   P({t:'16:35',n:'🌇 다리 위 노을',k:'sunrise',q:'Brooklyn Bridge',w:'Brooklyn_Bridge',ll:[40.7061,-73.9969],must:true,memo:'걸어서 건너며 노을. 뒤돌아보면 맨해튼 스카이라인',how:{m:'walk',x:'도보 약 30분 (다리 건너기)'}}),
   P({t:'16:50',n:'덤보 워싱턴 스트리트',k:'bridge',q:'Washington Street DUMBO Brooklyn',w:'Dumbo,_Brooklyn',ll:[40.7033,-73.9894],must:true,memo:'맨해튼 다리가 배경인 그 골목',how:{m:'walk',x:'도보 10분'}}),
   P({t:'17:05',n:'페블비치 · 제인스 캐러셀',k:'bridge',q:'Pebble Beach DUMBO Brooklyn',w:'Brooklyn_Bridge_Park',ll:[40.7037,-73.9915],memo:'맨해튼 야경 배경 사진',how:{m:'walk',x:'도보 3분'}}),
   P({t:'17:31',n:'NYC 페리 · 덤보 선착장',k:'ferry',q:'NYC Ferry DUMBO Fulton Ferry Landing',w:'NYC_Ferry',ll:[40.7034,-73.9946],memo:'이스트리버 노선 17:31 출발 (놓치면 17:55) → 사우스 윌리엄스버그 17:41 도착. 표는 NYC Ferry 앱이나 선착장 키오스크에서. 연말 시간표 변동 확인',how:{m:'walk',x:'도보 3분'}}),
   P({t:'18:15',n:'피터루거 스테이크하우스',k:'food',q:'Peter Luger Steak House Brooklyn',w:'Peter_Luger_Steak_House',ll:[40.7099,-73.9623],must:true,rsv:true,memo:'✅ 18:15 예약. 혼자면 싱글 스테이크 + 사이드 1개',how:{m:'ferry',x:'페리 10분 → 사우스 윌리엄스버그 하선, 도보 약 10분'}}),
   P({...HOTEL,t:'20:30',memo:'귀가',how:{m:'taxi',x:'택시·우버 약 30분'}})
 ]},
 {d:'12/30',w:'수',c:'#B933AD',t:'#fff',title:'도서관 · 옥동식 · 소호 쇼핑 · 오얏뜨',
  tip:'옥동식은 선착순이라 오픈 전에 가서 줄 서요. 줄이 짧으면 소호에 12시쯤 도착해요. 쇼핑 뒤에는 숙소에서 푹 쉬고 21:00 오얏뜨로. 저녁이 늦으니 출발 전에 가볍게 간식을 드세요. 내일 볼드롭이 있으니 다음 날 오전은 늦잠으로 비워 두세요.',
  s:[
   P({...HOTEL,t:'09:40'}),
   P({t:'10:00',n:'뉴욕공공도서관',k:'museum',q:'New York Public Library Stephen A. Schwarzman Building',w:'Stephen_A._Schwarzman_Building',ll:[40.7532,-73.9822],memo:'10시 개관에 맞춰 로즈 열람실 · 10:25 출발 · 연말 개관 시간 확인',how:{m:'walk',x:'도보 약 18분'}}),
   P({t:'10:45',n:'옥동식 (돼지곰탕)',k:'food',q:'Okdongsik 13 E 30th St New York',ll:[40.7456,-73.9862],must:true,memo:'곰탕은 예약 없이 선착순 · 10석 남짓이라 11:00 오픈 15분 전 도착 · 돼지곰탕 + 김치만두 · 연말 영업 확인 929-237-8164',how:{m:'walk',x:'5번가 따라 도보 약 15분'}}),
   P({t:'12:15',n:'소호 쇼핑 · 슈프림',k:'shop',q:'Supreme 190 Bowery New York',ll:[40.7215,-73.9935],memo:'스투시(50 Prince) → 매드해피(멀베리) → 슈프림(190 Bowery) 순서 추천 · 연말 영업시간 미리 확인 · 매드해피는 18시, 나머지는 19시쯤 닫음 · 16:30쯤 마무리 (더 보고 싶으면 17:30까지)',how:{m:'subway',x:'28 St역 R·W선 → Prince St역 · 약 15분'}}),
   P({...HOTEL,t:'17:00',memo:'쇼핑백 두고 휴식 · 20:40 출발',how:{m:'taxi',x:'택시·우버 약 25분'}}),
   P({t:'21:00',n:'오얏뜨 (Oyatte)',k:'food',q:'Oyatte 125 E 39th St New York',ll:[40.7496,-73.9776],must:true,rsv:true,memo:'✅ 21:00 예약 (1인). 이하성 셰프 테이스팅 코스 + 와인 페어링. 예약금 결제 완료',how:{m:'taxi',x:'택시 약 15분'}}),
   P({...HOTEL,t:'23:30',memo:'귀가',how:{m:'taxi',x:'택시 약 15분'}})
 ]},
 {d:'12/31',w:'목',c:'#A7A9AC',t:'#13203A',title:'타임스퀘어 볼드롭',
  tip:'관람 구역 안에는 화장실도 음식도 없고 재입장이 안 돼요. 16시쯤부터 6·8번가가 통제되니 숙소 예약 확인서와 여권을 꼭 지니세요.',
  s:[
   P({...HOTEL,t:'11:00',memo:'늦잠 → 든든한 브런치 → 화장실 마지막으로'}),
   P({t:'12:00',n:'8번가 쪽 관람 구역 입구',k:'pin',q:'8th Avenue and West 49th Street New York',w:'Times_Square',ll:[40.7613,-73.9871],must:true,memo:'49가 또는 45가 입구로 줄 서기. 핫팩·보조배터리·간식',how:{m:'walk',x:'도보 2분'}}),
   P({t:'23:59',n:'🎆 볼드롭',k:'ball',q:'One Times Square',w:'Times_Square_Ball',ll:[40.7564,-73.9862],must:true,memo:'15시 개방 · 18시 공식 행사 시작 · 자정에 컨페티',how:{m:'walk',x:'관람 구역 안에서 대기'}}),
   P({...HOTEL,t:'00:30',memo:'바로 취침. 다음 날 06:55 출발 (알람!)',how:{m:'walk',x:'도보 약 10분'}})
 ]},
 {d:'1/1',w:'금',c:'#996633',t:'#fff',title:'엠파이어 새해 아침 · 한인타운 떡국 · 베스트뉴욕 크루즈 · 나이트 버스',
  tip:'볼드롭 다음 날이라 짧게 자고 나가요. 엠파이어에서 새해 첫 아침을 보고, 떡국 먹고 낮잠 잔 뒤 13:30 크루즈(2시간 30분)로 맨해튼을 한 바퀴 돌아요. 저녁엔 숙소 근처에서 나이트 버스 투어(약 2시간). 강바람이 세니 모자·장갑 필수. 공휴일이라 쉬는 가게가 많아요.',
  s:[
   P({...HOTEL,t:'06:55',memo:'따뜻하게 입고 출발. 공휴일 새벽이라 택시가 편해요'}),
   P({t:'07:30',n:'🌅 엠파이어스테이트 새해 아침 (얼리 액세스)',book:'esbnyc.com · 86th Floor Observation Deck · 1/1 7:30 AM Early Access · $69 (102층 추가 시 $107)',k:'sunrise',q:'Empire State Building',w:'Empire_State_Building',ll:[40.7484,-73.9857],must:true,rsv:true,memo:'✅ 07:30 얼리 액세스 예약 · 일반 개장 30분 전 입장 · 일출 07:20 직후라 아침 햇살에 물든 맨해튼. 86층 야외 전망대',how:{m:'taxi',x:'택시 약 10분 (도보 20분)'}}),
   P({t:'09:00',n:'한인타운 떡국',k:'food',q:'Koreatown 32nd Street New York',w:'Koreatown,_Manhattan',ll:[40.7478,-73.9864],memo:'새해 첫 끼. 아침부터 여는 24시간 식당 위주로',how:{m:'walk',x:'도보 3분'}}),
   P({...HOTEL,t:'10:00',memo:'낮잠 · 12:50 출발',how:{m:'walk',x:'도보 15분'}}),
   P({t:'13:30',n:'베스트뉴욕 크루즈 (맨해튼 한 바퀴)',book:'앳홈트립 픽패스 · 자유의 여신상 베스트뉴욕 크루즈 · 바우처를 Pier 83 매표소에서 실물 티켓으로 교환 (연말 조기 매진, 숙소에서 도보 15분이라 아무 날 오전에 미리 교환 추천) · 1/1은 13:30 회차만',k:'ferry',q:'Circle Line Pier 83 Midtown',w:'Circle_Line_Sightseeing_Cruises',ll:[40.7625,-74.0012],must:true,memo:'2시간 30분 · 맨해튼 섬 전체 한 바퀴: 허드슨강 → 자유의 여신상 → 이스트강 다리들 → 할렘강·양키스타디움 → 조지워싱턴 다리 · Circle Line 앱 한국어 오디오 가이드 (이어폰 지참) · 실내 난방석 있음 · 30분 전 도착',how:{m:'walk',x:'도보 15분 (택시 7분)'}}),
   P({...HOTEL,t:'16:15',memo:'휴식 · 간단히 저녁 · 17:35 출발',how:{m:'walk',x:'도보 15분'}}),
   P({t:'18:00',n:'🚌 버스 나이트 투어',book:'앳홈트립 예매 완료 · 바우처에서 출발 시간·탑승 장소 확인 (빅버스 기준 18:00 · M&M 월드 7th Ave & W 48th St · 15분 전 도착)',rsv:true,k:'star',q:"M&M's World Times Square 1600 Broadway New York",ll:[40.7613,-73.9840],must:true,memo:'✅ 예매 완료 · 약 2시간 · 2층 오픈탑이라 엄청 추워요: 모자·장갑·핫팩 · 연말 조명 아직 켜져 있을 때',how:{m:'walk',x:'도보 5분'}}),
   P({...HOTEL,t:'20:15',memo:'귀가',how:{m:'walk',x:'도보 5분'}})
 ]},
 {d:'1/2',w:'토',c:'#6CBE45',t:'#13203A',title:'베슬 · 버질 아블로 전시 · 하이라인 · 첼시 · 카츠 델리 · 라쿠 우동 · 출국',
  tip:'1/3 00:30 출발은 1/2 밤 비행기예요. 아침에 체크아웃하고 짐 맡긴 뒤, 베슬 바로 옆 더 셰드에서 버질 아블로 전시를 보고 하이라인 따라 첼시까지 걸어 내려가요. 늦은 점심은 카츠 델리 파스트라미, 숙소에서 쉬고 마지막 저녁은 라쿠 우동.',
  s:[
   P({...HOTEL,t:'09:30',memo:'체크아웃 · 짐 맡기기'}),
   P({t:'10:00',n:'베슬',book:'hudsonyardsnewyork.com · 1/2 10:00 회차',k:'view',q:'Vessel Hudson Yards',w:'Vessel_(structure)',ll:[40.7538,-74.0022],must:true,memo:'개관 직후라 계단 사진이 한산해요. 입장권 온라인 예매',how:{m:'subway',x:'7선 → 34 St-Hudson Yards역 · 약 15분'}}),
   P({t:'11:00',n:'버질 아블로: The Codes (더 셰드)',book:'theshed.org/program/602-virgil-abloh-the-codes · 1/2 (토) 11:00 시간 지정 티켓 · 일반 $25 + 수수료 최대 $9 (VIP $85) · 학생은 학생증 있으면 무료 (예약은 필요)',k:'museum',q:'The Shed 545 W 30th St New York',w:'The_Shed_(Hudson_Yards)',ll:[40.7533,-74.0026],must:true,memo:'버질 아블로 회고전 · 파리 오피스 재현 · 작업 파일 보는 미디어랩 · 무료 커스터마이징 티셔츠·포스터 (줄 김) · 1/18까지, 토 11~20시 · 개관 시간 입장 추천',how:{m:'walk',x:'도보 2분'}}),
   P({t:'12:45',n:'하이라인',k:'park',q:'High Line 30th Street entrance',w:'High_Line',ll:[40.7520,-74.0030],memo:'남쪽으로 산책',how:{m:'walk',x:'도보 3분'}}),
   P({t:'13:15',n:'첼시마켓',k:'food',q:'Chelsea Market',w:'Chelsea_Market',ll:[40.7424,-74.0061],memo:'구경만 · 14:45 카츠에서 점심이라 배고프면 간식 정도',how:{m:'walk',x:'하이라인 따라 도보 20분'}}),
   P({t:'13:50',n:'리틀아일랜드',k:'park',q:'Little Island New York',w:'Little_Island_at_Pier_55',ll:[40.7420,-74.0103],memo:'허드슨강 위 공원 · 무료 · 14:20 출발',how:{m:'walk',x:'도보 5분'}}),
   P({t:'14:45',n:'카츠 델리 (늦은 점심)',k:'food',q:"Katz's Delicatessen 205 E Houston St New York",w:"Katz's_Delicatessen",ll:[40.7223,-73.9874],must:true,memo:'파스트라미 온 라이 · 예약 없이 줄 서기 · 입구에서 받은 종이 티켓 잃어버리면 벌금 · 커터에게 팁 $2~5 · 양이 많으니 남으면 포장 · 15:50 출발',how:{m:'taxi',x:'택시·우버 약 20분'}}),
   P({...HOTEL,t:'16:15',memo:'로비에서 휴식 · 17:45 출발',how:{m:'subway',x:'F선 2 Av → 47-50 Sts-Rockefeller Ctr · 약 25분'}}),
   P({t:'18:00',n:'라쿠 우동 (마지막 저녁)',k:'food',q:'Raku 776 9th Ave New York',ll:[40.7644,-73.9880],must:true,memo:'나베야키 우동이 대표 · 카레우동 · 토요일 11:30~21:30 · 연휴 영업은 구글맵에서 확인',how:{m:'walk',x:'도보 약 10분'}}),
   P({...HOTEL,t:'19:30',memo:'짐 찾기 · 20:30 출발',how:{m:'walk',x:'도보 약 10분'}}),
   P({t:'21:30',n:'JFK 공항',k:'plane',q:'JFK Airport',w:'John_F._Kennedy_International_Airport',ll:[40.6413,-73.7781],nomap:true,memo:'00:30 출발 · 3시간 전 도착 목표',how:{m:'taxi',x:'택시·우버 약 1시간'}})
 ]}
];
