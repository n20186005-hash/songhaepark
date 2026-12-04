import content from '../data/nearby-visit.json';
import type { NearbyLang } from './nearby';

type Localized = Record<NearbyLang, string>;
type VisitCopy = { tagline: string; highlights: string; question: string; answer: string };
export const visitCopy: Record<string, Record<NearbyLang, VisitCopy>> = content;

export const visitLabels = {
  zh: {
    intro: '探索景点', tips: '游览建议', highlights: '景区特色', discovery: '发现魅力', rules: '游览须知', lodging: '住宿建议', arrival: '交通指南', start: '导航至入口', parking: '停车', hasParking: '设有停车位', noParking: '无专用停车场', freeParking: '设有免费停车位', hoursLink: '查看开放日历与访客安排', feeLink: '查看票价、预约及服务费用', official: '场馆参观指南', reading: '点开对应景点的地图条目，先看近期评价，再比较有关步行距离、入口与现场设施的照片。', koAddress: '韩文地址（可复制到韩国地图）', carry: '地址可以复制到 Naver 地图或 Kakao 地图，用来查最后一段公交与步行接驳。',
  },
  en: {
    intro: 'Explore the site', tips: 'Visit tips', highlights: 'Highlights', discovery: 'History, design and things to see', rules: 'Before you go', lodging: 'Where to stay', arrival: 'Address and map', start: 'Navigate to the entrance', parking: 'Parking', hasParking: 'Parking available', noParking: 'No dedicated car park', freeParking: 'Free parking available', hoursLink: 'See opening dates and visitor arrangements', feeLink: 'See admission, reservations and service fees', official: 'Venue visitor guide', reading: 'Open this place’s map listing to read recent reviews and compare visitor photos of walking distances, entrances and facilities.', koAddress: 'Korean address for local map apps', carry: 'Copy the Korean address to Naver Map or Kakao Map for the final bus and walking connection.',
  },
  ja: {
    intro: '見どころを歩く', tips: '見学のヒント', highlights: '主な見どころ', discovery: '歴史・建築・体験', rules: '見学時の注意', lodging: '宿泊の目安', arrival: '住所と地図', start: '入口までの経路を調べる', parking: '駐車場', hasParking: '駐車場あり', noParking: '専用駐車場なし', freeParking: '無料駐車場あり', hoursLink: '公開日・見学案内を確認', feeLink: '料金・予約案内を確認', official: '施設の利用案内', reading: '該当施設の地図で新しい口コミを読み、歩く距離や入口、設備の写真を見比べましょう。', koAddress: '韓国語の住所（地図アプリ用）', carry: '韓国語住所を Naver マップや Kakao マップにコピーして、最後のバスや徒歩の経路を調べられます。',
  },
  ko: {
    intro: '명소 둘러보기', tips: '방문 요령', highlights: '주요 볼거리', discovery: '역사·건축·주요 체험', rules: '방문 전 알아두기', lodging: '숙박 안내', arrival: '주소와 지도', start: '입구까지 길 찾기', parking: '주차', hasParking: '주차 가능', noParking: '전용 주차장 없음', freeParking: '무료 주차 가능', hoursLink: '개방일과 관람 안내 보기', feeLink: '입장료·예약·이용 요금 보기', official: '시설 관람 안내', reading: '해당 명소의 지도에서 최근 후기를 읽고 실제 보행 거리와 입구, 편의시설 사진을 살펴보세요.', koAddress: '지도 앱에 복사할 주소', carry: '주소를 네이버 지도나 카카오맵에 복사해 마지막 버스와 도보 연결을 확인하세요.',
  },
};

const areas = {
  okpo: {
    zh: '把宋海公园、玉浦与花园邑排在同一天时，可从大邱达西区找住宿，次日从同一侧进出达城郡。带车时先看住处的停车安排。',
    en: 'For a day in Songhae Park, Okpo and Hwawon, look for accommodation in Daegu’s Dalseo District. It keeps you on the same side of the city for the Dalseong trip. Check overnight parking if driving.',
    ja: 'ソンヘ公園、玉浦、花園邑を同日に回るなら大邱の達西区を宿泊候補にすると、達城郡方面への移動を同じ側にまとめられます。車なら宿の駐車場も確認します。',
    ko: '송해공원과 옥포·화원을 같은 날 본다면 달서구를 숙박 후보로 두세요. 달성군을 오가기 편한 쪽이며, 자가용이라면 숙소 주차도 확인하세요.',
  },
  south: {
    zh: '在玄风邑、瑜伽邑一带连游时，先从大邱科技城周边找住处，方便把开馆时间较固定的场馆和洛东江或琵瑟山行程分到两天。',
    en: 'For several stops around Hyeonpung and Yuga, look near Daegu Technopolis. Staying nearby lets you split timed museum visits and a Nakdong or Biseulsan outing across two days.',
    ja: '玄風邑と瑜伽邑を続けて回るなら大邱テクノポリス周辺が宿泊候補です。時間指定のある施設と洛東江・琵瑟山を別日に分けられます。',
    ko: '현풍과 유가에서 여러 곳을 본다면 대구 테크노폴리스 주변에서 숙소를 찾아보세요. 시간을 맞춰야 하는 전시 관람과 낙동강·비슬산 일정을 이틀로 나누기 좋습니다.',
  },
  city: {
    zh: '打算把这里与大邱市区景点连在一起时，可选地铁站步行范围内的住处。晚间返回前先把最后一段公交和地铁接驳排好。',
    en: 'For a visit combined with central Daegu, consider staying within walking distance of a metro station. Work out the final bus-to-metro connection for your evening return.',
    ja: '大邱市街の観光と合わせるなら地下鉄駅から歩ける宿が便利です。夜の帰りは最後のバスと地下鉄の接続を先に確認します。',
    ko: '대구 도심 명소와 함께 본다면 지하철역에서 걸어갈 수 있는 숙소를 고려하세요. 저녁에 돌아올 버스와 지하철 연결을 먼저 확인하세요.',
  },
} satisfies Record<string, Localized>;

const south = new Set([
  'biseulsan-yugasa', 'biseulsangullipgongwon', 'dalseonghwaseokbangmulgwan', 'gungnipdaegugwahakgwan',
  'dalseong-hyeonpung-seokbinggo', 'hyeonpunghyanggyo', 'dalseongbojeonmangdae', 'dalseongnoeulgongwon',
  'dodongseowon', 'dalseonggunnakdonggangnepocheubaelli',
]);
const city = new Set([
  'nokdongseowon', 'dalseong-haniruhogwan', 'wolgwangsubyeongongwon',
  'daeguduryugongwon', 'daeguapsangongwon', 'daegu-gyesandongseongdang',
]);

const stayOnSite: Partial<Record<string, Localized>> = {
  hwawonjayeonhyuyangnim: {
    zh: '想在谷地过夜，可直接预订休养林小屋或住宿楼。将办理入住的时间与去龙门寺的步行安排分开。',
    en: 'For a night in the valley, reserve a cabin or lodge at the recreation forest. Leave time for check-in separately from the walk to Yongmunsa.',
    ja: '谷に泊まるなら休養林のキャビンか宿泊棟を予約します。受付の時間と龍門寺への散策は分けておきます。',
    ko: '골짜기에서 묵으려면 휴양림의 숲속의 집이나 숙박동을 예약하세요. 입실 시간과 용문사 산책은 따로 잡습니다.',
  },
  dalseonggunnakdonggangnepocheubaelli: {
    zh: '想在求智河岸过夜，可在预约时选择房车或自驾营位。没有露营装备时先查看房车的配置。',
    en: 'For an overnight stay on the Guji riverfront, choose a caravan or an auto-camping pitch when booking. Check caravan facilities first if travelling without camping equipment.',
    ja: '求智の川辺で泊まるなら、予約時にキャラバンかオートサイトを選びます。道具を持参しない場合はキャラバンの設備を確認します。',
    ko: '구지 강변에서 묵으려면 예약할 때 카라반 또는 자동차 야영 자리를 고르세요. 캠핑 장비가 없다면 카라반의 비품부터 확인하세요.',
  },
};

export function lodgingFor(slug: string, lang: NearbyLang) {
  return stayOnSite[slug]?.[lang] ?? areas[south.has(slug) ? 'south' : city.has(slug) ? 'city' : 'okpo'][lang];
}

export const visitDetails: Partial<Record<string, {
  hours?: Localized;
  admission?: Localized;
  transit?: Localized;
  source?: string;
}>> = {
  'songhaeginyeomgwan-seonbicheheomgwan': {
    hours: { zh: '周二至周日 09:00–18:00，周一休馆', en: 'Tuesday to Sunday 09:00–18:00, closed Mondays', ja: '火〜日曜 09:00–18:00、月曜休館', ko: '화~일요일 09:00–18:00, 월요일 휴관' },
    transit: { zh: '搭 665 路或达城 2 路，在「宋海公园」或对向的「宋海公园对面」下车，往玉浦路56街的纪念馆入口走。', en: 'Take bus 665 or Dalseong 2 to Songhae Park or the stop opposite it, then walk to the memorial hall entrance on Okpo-ro 56-gil.', ja: '665番または達城2番で「ソンヘ公園」か向かいの停留所へ。玉浦路56キルの記念館入口まで歩きます。', ko: '665번 또는 달성2번을 타고 송해공원이나 송해공원 건너 정류장에서 내려 옥포로56길 기념관 입구까지 걸으세요.' },
    source: 'https://www.dsart.or.kr/content/06space/06_01.php',
  },
  samunjinnaruteo: {
    admission: { zh: '观光船平日成人 ₩10,000、儿童 ₩7,000；周末成人 ₩12,000、儿童 ₩9,000。', en: 'Sightseeing boat: weekdays ₩10,000 adult and ₩7,000 child. Weekends ₩12,000 adult and ₩9,000 child.', ja: '遊覧船は平日が大人₩10,000・子供₩7,000、週末が大人₩12,000・子供₩9,000。', ko: '유람선 평일 성인 10,000원·어린이 7,000원, 주말 성인 12,000원·어린이 9,000원.' },
  },
  hwawonjayeonhyuyangnim: {
    hours: { zh: '09:00–18:00，周二休园。住宿 15:00 后办理入住。', en: '09:00–18:00, closed Tuesdays. Lodging check-in starts at 15:00.', ja: '09:00–18:00、火曜休園。宿泊の受付は15:00から。', ko: '09:00–18:00, 화요일 휴무. 숙박 입실은 15:00부터.' },
    admission: { zh: '森林小屋 ₩100,000–200,000，森林文化住宿楼 ₩60,000–240,000。', en: 'Forest cabins ₩100,000–200,000. Forest Culture Lodge ₩60,000–240,000.', ja: '森のキャビン₩100,000〜200,000、森林文化宿泊棟₩60,000〜240,000。', ko: '숲속의 집 100,000~200,000원, 산림문화휴양관 60,000~240,000원.' },
  },
  hwawonsijang: {
    hours: { zh: '五日集每月 1、6、11、16、21、26 日举行，常设商铺各自营业。', en: 'The five-day market runs on the 1st, 6th, 11th, 16th, 21st and 26th. Permanent shops keep their own hours.', ja: '五日市は毎月1・6・11・16・21・26日。常設店の営業時間は店舗ごとに異なります。', ko: '오일장은 매월 1·6·11·16·21·26일에 열립니다. 상설 점포의 영업시간은 점포별로 다릅니다.' },
    admission: { zh: '按摊位或店铺标价购买餐食和商品。', en: 'Food and goods are priced by individual vendors.', ja: '飲食物と商品は各店の表示価格で購入します。', ko: '먹거리와 상품은 각 점포의 표시 가격으로 구입합니다.' },
  },
  'biseulsan-yugasa': {
    admission: { zh: '寺院参观免费，寺院住宿体验另计费。', en: 'Temple admission is free. Temple stays are charged separately.', ja: '拝観無料。テンプルステイは別料金です。', ko: '사찰 관람은 무료이며 템플스테이는 별도 요금입니다.' },
  },
  dalseonghwaseokbangmulgwan: {
    hours: { zh: '09:30–17:30，17:00 停止入场。周一、元旦、春节和中秋节当天休馆；周一逢公休日顺延至首个工作日。', en: '09:30–17:30, last admission 17:00. Closed Mondays, January 1, Lunar New Year’s Day and Chuseok Day. A Monday public holiday shifts closure to the next weekday.', ja: '09:30–17:30、最終入館17:00。月曜、1月1日、旧正月・秋夕当日は休館。月曜が祝日なら次の平日が休館です。', ko: '09:30–17:30, 입장 마감 17:00. 월요일, 1월 1일, 설날·추석 당일 휴관. 월요일이 공휴일이면 그다음 첫 평일에 쉽니다.' },
    admission: { zh: '成人 ₩3,000，儿童及青少年 ₩2,000；达城郡居民成人 ₩1,500，儿童及青少年 ₩1,000。', en: 'Adults ₩3,000, children and teens ₩2,000. Dalseong residents: adults ₩1,500, children and teens ₩1,000.', ja: '大人₩3,000、子供・青少年₩2,000。達城郡民は大人₩1,500、子供・青少年₩1,000。', ko: '일반 성인 3,000원, 어린이·청소년 2,000원. 달성군민 성인 1,500원, 어린이·청소년 1,000원.' },
    source: 'https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=2121019',
  },
  gungnipdaegugwahakgwan: {
    hours: { zh: '09:30–17:30，16:30 停止入场。周一、元旦、春节与中秋节休馆；周一逢公休日则改为次日休馆。', en: '09:30–17:30, last admission 16:30. Closed Mondays, January 1, Lunar New Year and Chuseok. Monday public holiday closures move to the next day.', ja: '09:30–17:30、最終入館16:30。月曜、1月1日、旧正月、秋夕は休館。月曜が祝日の場合は翌日休館。', ko: '09:30–17:30, 입장 마감 16:30. 월요일과 1월 1일, 설날, 추석 휴관. 월요일이 공휴일이면 다음 날 휴관합니다.' },
    admission: { zh: '常设展、天象馆和 4D 影厅分别计费，可按馆方票价表选择。', en: 'Permanent exhibitions, the planetarium and the 4D theatre have separate prices. Use the venue’s price table to plan tickets.', ja: '常設展示、プラネタリウム、4Dシアターは料金が別です。館の料金表で選びます。', ko: '상설전시관, 천체투영관, 4D영상관 요금이 다르니 관람료 표에서 선택하세요.' },
    source: 'https://old.dnsm.or.kr/tourGuide/tourGuide.do?menu_code=010000',
  },
  dalseongbojeonmangdae: {
    hours: { zh: '展望区 06:00–21:00，儿童游乐区 10:00–16:00。', en: 'Observatory 06:00–21:00, children’s play area 10:00–16:00.', ja: '展望施設06:00–21:00、子供の遊び場10:00–16:00。', ko: '전망대 06:00–21:00, 어린이 놀이터 10:00–16:00.' },
  },
  dalseonggunnakdonggangnepocheubaelli: {
    hours: { zh: '房车 15:00 入住，自驾营位 14:00 入住，均于 12:00 退场。', en: 'Caravan check-in 15:00, auto-camping check-in 14:00. Both check out at 12:00.', ja: 'キャラバンは15:00、オートサイトは14:00受付。退場はどちらも12:00です。', ko: '카라반 입실 15:00, 자동차 야영 입실 14:00. 퇴실은 모두 12:00입니다.' },
  },
  dalseongseupjisaengtaehakseupgwan: {
    hours: { zh: '学习馆 09:30–17:30，17:00 停止入场。', en: 'Learning centre 09:30–17:30, last admission 17:00.', ja: '学習館09:30–17:30、最終入館17:00。', ko: '생태학습관 09:30–17:30, 입장 마감 17:00.' },
  },
  'dalseong-haniruhogwan': {
    hours: { zh: '3–10 月 09:00–18:00，11–2 月 09:00–17:00；周一、元旦、春节和中秋节休馆。', en: 'March–October 09:00–18:00, November–February 09:00–17:00. Closed Mondays, January 1, Lunar New Year and Chuseok.', ja: '3〜10月09:00–18:00、11〜2月09:00–17:00。月曜、1月1日、旧正月、秋夕休館。', ko: '3~10월 09:00–18:00, 11~2월 09:00–17:00. 월요일, 1월 1일, 설날, 추석 휴관.' },
  },
};

const parkingUnavailable = new Set(['daemyeongyusuji', 'dalseong-samgaheon-gotaek']);
const parkingFree = new Set(['gangjeonggoryeongbo', 'nokdongseowon', 'daeguapsangongwon']);
const parkingAvailable = new Set([
  'yongyeonsa', 'mabijeong-byeokhwamaeul', 'nampyeongmunssibollisegeoji', 'hwawondongsan',
  'samunjinnaruteo', 'hwawonjayeonhyuyangnim', 'yongmunsa', 'hwawonsijang', 'biseulsan-yugasa',
  'biseulsangullipgongwon', 'dalseong-hyeonpung-seokbinggo', 'hyeonpunghyanggyo', 'dalseongbojeonmangdae',
  'dalseongnoeulgongwon', 'dodongseowon', 'dalseong-hamokjeong', 'dalseong-taegojeong',
  'wolgwangsubyeongongwon', 'daeguduryugongwon', 'daegu-gyesandongseongdang',
]);

export function parkingFor(slug: string, lang: NearbyLang) {
  const labels = visitLabels[lang];
  if (parkingUnavailable.has(slug)) return labels.noParking;
  if (parkingFree.has(slug)) return labels.freeParking;
  if (parkingAvailable.has(slug)) return labels.hasParking;
}

export const practicalCopy = {
  zh: {
    parkingQuestion: '自驾停车怎么安排？', parkingMap: '出发前在地图上找到入口附近的停车点，沿公共通道前往景点。',
    hoursQuestion: '有哪些时段要分开看？', accessQuestion: '用韩国地图时该复制什么？',
    outdoor: '从开放入口进入。把河岸、山路和场馆各自的返程时间留出来，傍晚先认清回到入口的方向。',
    indoor: '有预订场次时先看预约入口与报到时间。把现场拍摄及展品接触要求当作参观动线的一部分。',
    heritage: '沿公共巷道或开放参观线停留。经过民居、礼仪空间与门槛时放慢脚步，为居民和参拜者留出通道。',
  },
  en: {
    parkingQuestion: 'How should I plan parking?', parkingMap: 'Find a parking area near the entrance on the map before leaving and use public paths to reach the site.',
    hoursQuestion: 'What opening or arrival times should I plan around?', accessQuestion: 'What should I copy into a Korean map app?',
    outdoor: 'Use the open entrance and set aside return time for riverbanks, hillside paths and indoor stops. Near dusk, locate the way back to your entrance first.',
    indoor: 'For booked sessions, check the entrance and reporting time first. Follow gallery signs about photographs and handling exhibits.',
    heritage: 'Stay on public lanes and marked visitor routes. Slow down near private homes, ritual spaces and thresholds, and leave access clear for residents and worshippers.',
  },
  ja: {
    parkingQuestion: '車の場合はどこに駐車しますか？', parkingMap: '出発前に地図で入口付近の駐車場を探し、公道から施設へ向かいます。',
    hoursQuestion: 'どの利用時間を目安に計画しますか？', accessQuestion: '韓国の地図アプリには何を入力しますか？',
    outdoor: '開放中の入口を利用し、川辺や坂道、屋内施設から戻る時間を取ります。日暮れ前に入口へ戻る方向を確認します。',
    indoor: '予約した回がある場合は入口と受付時刻を確認します。館内では撮影や展示品の取り扱いの表示に従います。',
    heritage: '公道や公開の見学路を使います。民家や儀礼空間、敷居の近くでは歩みを緩め、住民や参拝者の通路を空けます。',
  },
  ko: {
    parkingQuestion: '차를 가져가면 주차는 어떻게 하나요?', parkingMap: '출발 전에 지도에서 입구 주변 주차 장소를 찾고 공용 통로로 이동하세요.',
    hoursQuestion: '어떤 이용 시간에 맞춰야 하나요?', accessQuestion: '국내 지도 앱에는 무엇을 복사하나요?',
    outdoor: '열린 입구를 이용하고 강변이나 산길, 실내 시설에서 돌아오는 시간을 남겨 두세요. 해 질 무렵에는 입구로 돌아가는 방향을 먼저 확인하세요.',
    indoor: '예약한 회차가 있다면 입구와 접수 시간부터 확인하세요. 실내에서는 촬영과 전시품 접촉 안내를 따르세요.',
    heritage: '공용 골목과 공개 관람로를 이용하세요. 민가와 제향 공간, 문턱 가까이에서는 천천히 걷고 주민과 참배객이 지나는 길을 비워 두세요.',
  },
};

const indoorPlaces = new Set(['songhaeginyeomgwan-seonbicheheomgwan', 'dalseonghwaseokbangmulgwan', 'gungnipdaegugwahakgwan', 'dalseongseupjisaengtaehakseupgwan', 'dalseong-haniruhogwan']);
const heritagePlaces = new Set([
  'yongyeonsa', 'mabijeong-byeokhwamaeul', 'nampyeongmunssibollisegeoji', 'yongmunsa', 'biseulsan-yugasa',
  'dalseong-hyeonpung-seokbinggo', 'hyeonpunghyanggyo', 'dodongseowon', 'dalseong-hamokjeong',
  'dalseong-samgaheon-gotaek', 'dalseong-taegojeong', 'nokdongseowon', 'daegu-gyesandongseongdang',
]);

export function rulesFor(slug: string, lang: NearbyLang) {
  return practicalCopy[lang][indoorPlaces.has(slug) ? 'indoor' : heritagePlaces.has(slug) ? 'heritage' : 'outdoor'];
}

const photoAttribution = {
  zh: { organization: '韩国观光公社', type: '类型', restriction: '禁止改作' },
  en: { organization: 'Korea Tourism Organization', type: 'Type', restriction: 'no modifications' },
  ja: { organization: '韓国観光公社', type: 'タイプ', restriction: '改変禁止' },
  ko: { organization: '한국관광공사', type: '유형', restriction: '변경 금지' },
};

export function photoCreditFor(credit: string, lang: NearbyLang) {
  const match = /^Korea Tourism Organization · KOGL Type ([13])/.exec(credit);
  if (!match) return credit;
  const { organization, type, restriction } = photoAttribution[lang];
  return `${organization} · KOGL ${type} ${match[1]}${credit.includes('no changes allowed') ? ` · ${restriction}` : ''}`;
}
