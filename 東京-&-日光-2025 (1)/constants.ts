import { DaySchedule, EventType } from './types';

export const TRIP_TITLE = "東京 & 日光 週年紀念之旅";
export const TRIP_DATES = "2025/11/25 - 2025/11/30";

export const ITINERARY_DATA: DaySchedule[] = [
  {
    id: 1,
    date: "11/25",
    dayOfWeek: "週二",
    title: "抵達 & 壽喜燒",
    summary: "抵達東京，入住押上飯店，晚上享用頂級壽喜燒慶祝週年。",
    events: [
      {
        time: "09:20",
        title: "香港出發 (HKG)",
        type: EventType.FLIGHT,
        description: ["航班 HX608", "一號客運大樓"],
      },
      {
        time: "14:25",
        title: "抵達成田 (NRT)",
        type: EventType.FLIGHT,
        description: ["第一航廈", "入境審查 & 領取行李"],
      },
      {
        time: "15:15",
        title: "前往押上",
        type: EventType.TRANSPORT,
        description: ["京成 Skyliner / Access 特快", "直達押上站"],
      },
      {
        time: "16:30",
        title: "京成里士滿飯店 東京押上",
        type: EventType.STAY,
        description: ["辦理入住", "休息 & 梳洗"],
        location: "墨田區押上 1-8-23",
      },
      {
        time: "18:00",
        title: "前往上野廣小路",
        type: EventType.TRANSPORT,
        description: ["計程車或地鐵"],
      },
      {
        time: "18:45",
        title: "晚餐：人形町今半",
        type: EventType.FOOD,
        description: ["預約代號: 3ETCSK", "套餐: 七五三壽喜燒 (頂級)"],
        location: "上野廣小路店",
        links: [{ label: "Google 地圖", url: "https://www.google.com/maps/search/?api=1&query=Ningyocho+Imahan+Ueno+Hirokoji" }],
        tags: ["週年紀念"]
      },
      {
        time: "21:00",
        title: "前往六本木",
        type: EventType.TRANSPORT,
        description: ["日比谷線直達"],
      },
      {
        time: "21:30",
        title: "六本木欅坂燈飾",
        type: EventType.SIGHTSEEING,
        description: ["雪白與藍色燈海", "東京鐵塔夜景"],
        location: "六本木之丘",
        links: [{ label: "Google 地圖", url: "https://goo.gl/maps/example" }] 
      },
      {
        time: "22:30",
        title: "返回飯店",
        type: EventType.TRANSPORT,
        description: ["返回押上"],
      }
    ]
  },
  {
    id: 2,
    date: "11/26",
    dayOfWeek: "週三",
    title: "自駕前往日光 & 溫泉",
    summary: "取車自駕，途經銀杏大道，下午享受私人貸切溫泉。",
    events: [
      {
        time: "08:15",
        title: "退房 & 移動",
        type: EventType.TRANSPORT,
        description: ["搭乘電車至南越谷"],
      },
      {
        time: "09:00",
        title: "取租賃車",
        type: EventType.TRANSPORT,
        description: ["日本租車 南越谷營業所", "預約號: R08EO2QZ"],
        location: "南越谷 1-24-1",
        links: [{ label: "Google 地圖", url: "https://maps.google.com/?cid=5217845479488973086" }]
      },
      {
        time: "10:05",
        title: "加須花崎公園",
        type: EventType.SIGHTSEEING,
        description: ["銀杏大道", "欣賞金黃落葉美景"],
        links: [{ label: "Google 地圖", url: "https://maps.google.com/?cid=5415712538716691702" }]
      },
      {
        time: "10:35",
        title: "駕車前往日光/鬼怒川",
        type: EventType.TRANSPORT,
        description: ["車程約 1.5 小時"],
      },
      {
        time: "12:05",
        title: "午餐：KADOMA 或 湯波料理",
        type: EventType.FOOD,
        description: ["當地人氣食堂或特色湯波料理"],
        links: [{ label: "KADOMA 地圖", url: "https://maps.google.com/?cid=8735537437741426320" }]
      },
      {
        time: "13:15",
        title: "東武世界廣場",
        type: EventType.SIGHTSEEING,
        description: ["微縮世界建築博物館"],
      },
      {
        time: "15:10",
        title: "鬼怒川廣場飯店",
        type: EventType.STAY,
        description: ["入住 (房型 A)", "週年紀念方案", "預約 16:00 接駁車前往貸切風呂"],
      },
      {
        time: "16:00",
        title: "貸切溫泉「あけび」",
        type: EventType.ACTIVITY,
        description: ["60 分鐘私人湯屋"],
        tags: ["放鬆"]
      },
      {
        time: "18:30",
        title: "房內懷石料理晚餐",
        type: EventType.FOOD,
        description: ["週年紀念蛋糕 & 氣泡酒"],
        tags: ["慶祝"]
      }
    ]
  },
  {
    id: 3,
    date: "11/27",
    dayOfWeek: "週四",
    title: "迷宮探險 & 自然美景",
    summary: "挑戰巨大迷宮，欣賞龍王峽的自然峽谷壯麗景色。",
    events: [
      {
        time: "09:30",
        title: "退房 (房型 A)",
        type: EventType.STAY,
        description: ["行李寄放櫃台", "開車外出"],
      },
      {
        time: "09:40",
        title: "巨大迷宮 Palladium",
        type: EventType.ACTIVITY,
        links: [{ label: "Google 地圖", url: "https://maps.app.goo.gl/z16gFWRGC9cbuAHeA" }]
      },
      {
        time: "11:00",
        title: "龍王峽",
        type: EventType.SIGHTSEEING,
        description: ["自然峽谷步道散策"],
      },
      {
        time: "12:45",
        title: "午餐：龍王峽入口",
        type: EventType.FOOD,
        description: ["當地食堂簡餐"],
      },
      {
        time: "14:00",
        title: "鬼怒川纜車",
        type: EventType.SIGHTSEEING,
        description: ["欣賞山頂全景"],
      },
      {
        time: "15:30",
        title: "入住 (房型 B)",
        type: EventType.STAY,
        description: ["鬼怒川廣場飯店", "和式大床房"],
      },
      {
        time: "18:00",
        title: "晚餐：居酒屋",
        type: EventType.FOOD,
        description: ["探索附近區域 (自行安排)"],
      }
    ]
  },
  {
    id: 4,
    date: "11/28",
    dayOfWeek: "週五",
    title: "購物 & 歸還車輛",
    summary: "駕車返回東京方向，途中於 LaLaport 購物，傍晚歸還租車。",
    events: [
      {
        time: "09:30",
        title: "退房 & 出發",
        type: EventType.TRANSPORT,
        description: ["往南行駛"],
      },
      {
        time: "12:00",
        title: "午餐：鬼平江戶處",
        type: EventType.FOOD,
        description: ["羽生 PA (上行)", "江戶風格休息站", "鰻魚飯 / 烏龍麵"],
        links: [{ label: "Google 地圖", url: "https://maps.google.com/?cid=2953520544173514864" }]
      },
      {
        time: "13:30",
        title: "LaLaport 東京灣",
        type: EventType.SHOPPING,
        description: ["寶可夢中心", "Uniqlo", "大型購物中心"],
      },
      {
        time: "17:00",
        title: "駕車前往南越谷",
        type: EventType.TRANSPORT,
        description: ["預留塞車時間"],
      },
      {
        time: "18:00",
        title: "歸還租車",
        type: EventType.TRANSPORT,
        description: ["歸還前加滿油 (Regular)"],
      },
      {
        time: "18:30",
        title: "HOTEL GLANY's KOSHIGAYA",
        type: EventType.STAY,
        description: ["辦理入住"],
      }
    ]
  },
  {
    id: 5,
    date: "11/29",
    dayOfWeek: "週六",
    title: "銀杏祭 & 市區漫遊",
    summary: "參觀明治神宮外苑銀杏大道，並在東京市區享受購物。",
    events: [
      {
        time: "10:00",
        title: "退房 & 搭乘電車",
        type: EventType.TRANSPORT,
        description: ["前往北千住"],
      },
      {
        time: "10:30",
        title: "北千住可可豪華飯店",
        type: EventType.STAY,
        description: ["寄放行李"],
      },
      {
        time: "12:00",
        title: "明治神宮外苑",
        type: EventType.SIGHTSEEING,
        description: ["銀杏大道", "東京最大的秋季慶典"],
        links: [{ label: "Google 地圖", url: "https://maps.google.com/?cid=16114120031656484864" }]
      },
      {
        time: "13:00",
        title: "午餐：Shake Shack",
        type: EventType.FOOD,
        description: ["外苑銀杏並木店"],
      },
      {
        time: "15:00",
        title: "市區購物",
        type: EventType.SHOPPING,
        description: ["澀谷", "表參道", "北千住"],
      },
      {
        time: "19:00",
        title: "晚餐：北千住",
        type: EventType.FOOD,
        description: ["Sunny Diner (漢堡) 或 Kitchen Eggs (蛋包飯)"],
      }
    ]
  },
  {
    id: 6,
    date: "11/30",
    dayOfWeek: "週日",
    title: "回程",
    summary: "最後採買伴手禮，搭機返回甜蜜的家。",
    events: [
      {
        time: "10:00",
        title: "最後採買",
        type: EventType.SHOPPING,
        description: ["北千住 Lumine / 丸井百貨"],
      },
      {
        time: "12:00",
        title: "搭乘電車前往成田",
        type: EventType.TRANSPORT,
        description: ["預留 1.5 小時車程"],
      },
      {
        time: "13:25",
        title: "抵達成田 (NRT)",
        type: EventType.FLIGHT,
        description: ["第一航廈報到"],
      },
      {
        time: "15:25",
        title: "飛往香港",
        type: EventType.FLIGHT,
        description: ["航班 HX609"],
      }
    ]
  }
];