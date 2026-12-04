import guides from '../data/nearby-guides.json';
import type { NearbyLang } from './nearby';

interface Guide {
  background: string;
  walk: string;
  photo: string;
}

export const nearbyGuides: Record<string, Record<NearbyLang, Guide>> = guides;

export const guideLabels = {
  zh: {
    about: (name: string) => `关于${name}`,
    managed: (name: string) => `由${name}管理或运营。`,
    enquiry: '游览与开放区域咨询',
    walk: '步行路线',
    transitMap: '公交导航',
    photo: '拍照机位',
    photoQuestion: '从哪里取景？',
    walkQuestion: '到达后怎么走？',
    homeIntro: '从宋海公园出发，继续游览玉浦的山寺、花园邑的壁画村和洛东江沿岸景点。',
  },
  en: {
    about: (name: string) => `About ${name}`,
    managed: (name: string) => `Managed or operated by ${name}.`,
    enquiry: 'Visitor and access enquiries',
    walk: 'Walking route',
    transitMap: 'Public transport directions',
    photo: 'Photo spots',
    photoQuestion: 'Where is a good place to take a photo?',
    walkQuestion: 'Which way should I walk after arriving?',
    homeIntro: 'Continue from Songhae Park to the temples of Okpo, the mural village in Hwawon and sights along the Nakdong River.',
  },
  ja: {
    about: (name: string) => `${name}について`,
    managed: (name: string) => `管理・運営は${name}が担当しています。`,
    enquiry: '見学・公開範囲の問い合わせ',
    walk: '徒歩ルート',
    transitMap: '公共交通の経路',
    photo: '撮影スポット',
    photoQuestion: 'どこから撮影できますか？',
    walkQuestion: '到着後はどのように歩きますか？',
    homeIntro: 'ソンヘ公園から玉浦の山寺、花園邑の壁画村、洛東江沿いの見どころへ足を延ばしましょう。',
  },
  ko: {
    about: (name: string) => `${name} 소개`,
    managed: (name: string) => `${name}에서 관리하거나 운영합니다.`,
    enquiry: '관람 및 개방 구역 문의',
    walk: '도보 코스',
    transitMap: '대중교통 길찾기',
    photo: '사진 명소',
    photoQuestion: '어디에서 사진을 찍으면 좋나요?',
    walkQuestion: '도착한 뒤에는 어떻게 걸으면 되나요?',
    homeIntro: '송해공원에서 옥포의 산사, 화원읍의 벽화마을, 낙동강을 따라 이어지는 명소까지 둘러보세요.',
  },
};

type Operator = {
  name: Record<NearbyLang, string>;
  source: string;
};

const county = {
  zh: '达城郡政府',
  en: 'Dalseong County',
  ja: '達城郡',
  ko: '달성군',
};

const cityParks = {
  name: { zh: '大邱广域市城市公园管理事务所', en: 'Daegu Metropolitan City Urban Parks Management Office', ja: '大邱広域市都市公園管理事務所', ko: '대구광역시 도시공원관리사무소' },
  source: 'https://info.daegu.go.kr/images/1572341378_80805/1185.pdf#page=125',
};

const wetland = {
  name: { zh: '大邱广域市达城湿地管理所', en: 'Daegu Metropolitan City Dalseong Wetland Management Office', ja: '大邱広域市達城湿地管理所', ko: '대구광역시 달성습지관리소' },
  source: 'https://daegueec.co.kr/bbs/board.php?bo_table=environment&wr_id=54',
};

export const nearbyOperators: Partial<Record<string, Operator>> = {
  'nampyeongmunssibollisegeoji': {
    name: { zh: '南平文氏宗族', en: 'the Nampyeong Mun clan', ja: '南平文氏一族', ko: '남평문씨문중' },
    source: 'https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=2442200030000',
  },
  'dalseong-hamokjeong': {
    name: { zh: '达城霞鹜亭保护会', en: 'the Dalseong Hamokjeong Preservation Society', ja: '達城霞鶩亭保存会', ko: '달성하목정보존회' },
    source: 'https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1122220530000&ctptUid=13898859673406200644',
  },
  'dalseong-samgaheon-gotaek': {
    name: { zh: '三可轩保护会', en: 'the Samgaheon Preservation Society', ja: '三可軒保存会', ko: '삼가헌보존회' },
    source: 'https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=1482201040000',
  },
  'hwawonjayeonhyuyangnim': {
    name: { zh: '达城郡设施管理公团', en: 'Dalseong County Facilities Management Corporation', ja: '達城郡施設管理公団', ko: '달성군시설관리공단' },
    source: 'https://dalseong.daegu.kr/index.do?menu_id=00000318',
  },
  'daeguapsangongwon': cityParks,
  'daeguduryugongwon': cityParks,
  'dalseongseupjisaengtaehakseupgwan': wetland,
  'daemyeongyusuji': wetland,
  dodongseowon: {
    name: county,
    source: 'https://heritage.go.kr/heri/cul/culSelectDetail.do?ccbaAsno=0004880000000&ccbaCpno=1332204880000&ccbaCtcd=22&ccbaKdcd=13&pageNo=1_1_1_0',
  },
  'dalseong-hyeonpung-seokbinggo': {
    name: county,
    source: 'https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1122206730000&ctptUid=13898859670981200439',
  },
  'hyeonpunghyanggyo': {
    name: { zh: '玄风乡校', en: 'Hyeonpung Hyanggyo', ja: '玄風郷校', ko: '현풍향교' },
    source: 'https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=3412200270000&ctptUid=13898859735177805900',
  },
  'biseulsangullipgongwon': {
    name: county,
    source: 'https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=640224',
  },
  'gangjeonggoryeongbo': {
    name: { zh: '韩国水资源公社洛东江堰管理团', en: 'K-water’s Nakdong River Weir Management Group', ja: '韓国水資源公社・洛東江堰管理団', ko: '한국수자원공사 낙동강보관리단' },
    source: 'https://www.kwater.or.kr/water/sub01/sub05/20060674/contactList.do?brdId=KO27&s_mid=248&s_officecode=50039729',
  },
  'dalseong-haniruhogwan': {
    name: county,
    source: 'https://www.dskjfriend.kr/',
  },
  'wolgwangsubyeongongwon': {
    name: { zh: '大邱市达西区政府', en: 'Daegu’s Dalseo District', ja: '大邱広域市達西区', ko: '대구광역시 달서구' },
    source: 'https://www.idaegu.co.kr/news/articleView.html?idxno=562773',
  },
};
