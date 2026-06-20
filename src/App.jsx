import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Map,
  BookOpen,
  Bookmark,
  Home,
  ChevronLeft,
  ChevronRight,
  Settings,
  Plane,
  MapPin,
  Coffee,
  Utensils,
  Hotel,
  Bus,
  Trees,
  ExternalLink,
  Plus,
  Navigation,
  Star,
  Wallet,
  Heart,
  Mountain,
  TrainFront,
  Umbrella,
  Clock3,
} from "lucide-react";

function googleMapsDestinationUrl(destination, mode = "driving") {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=${mode}`;
}

function googleMapsRouteUrl(origin, destination, mode = "driving") {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=${mode}`;
}

const days = [
  {
    id: 1,
    weekday: "WED",
    date: "24",
    month: "06月",
    title: "嘉義市區慢遊",
    subtitle: "火雞肉飯、咖啡與文化路夜市",
    dayLabel: "Day 1 / 2",
    plan: [
      {
        time: "10:30",
        title: "高鐵嘉義站會合",
        place: "高鐵嘉義站",
        area: "會合",
        tag: "交通",
        icon: TrainFront,
        note: "台中與高雄各自搭高鐵到嘉義會合。這天不用急著上阿里山，先進市區放慢節奏。",
        destination: "高鐵嘉義站",
        mode: "transit",
      },
      {
        time: "11:10",
        title: "前往嘉義市區寄放行李",
        place: "嘉義火車站／文化路夜市附近住宿",
        area: "市區",
        tag: "住宿",
        icon: Hotel,
        note: "住宿建議選嘉義火車站、文化路夜市、垂楊路附近。隔天去台鐵嘉義站搭車上阿里山會比較順。",
        destination: "嘉義火車站",
        mode: "transit",
      },
      {
        time: "12:00",
        title: "嘉義第一餐：火雞肉飯",
        place: "文化路、民族路、嘉義火車站周邊",
        area: "中午",
        tag: "午餐",
        icon: Utensils,
        note: "第一餐不用特別排名店，選飯店附近或順路的火雞肉飯即可，保留體力比排隊重要。",
        destination: "嘉義 火雞肉飯",
        mode: "walking",
      },
      {
        time: "13:30",
        title: "嘉義市立美術館或市區咖啡",
        place: "嘉義市立美術館、成仁街、中山路一帶",
        area: "室內",
        tag: "放鬆",
        icon: Star,
        note: "散心版不要排太多景點。想看展就去美術館；想純放空就找咖啡廳坐一下午。",
        destination: "嘉義市立美術館",
        mode: "walking",
      },
      {
        time: "16:00",
        title: "回飯店 Check-in／休息",
        place: "住宿附近",
        area: "休息",
        tag: "充電",
        icon: Home,
        note: "這段很重要。隔天要搭長程山路公車，第一天傍晚先回飯店洗澡或躺一下。",
        destination: "嘉義火車站 住宿",
        mode: "walking",
      },
      {
        time: "18:00",
        title: "文化路夜市晚餐",
        place: "文化路夜市",
        area: "市區",
        tag: "晚餐",
        icon: Utensils,
        note: "兩人分食最舒服。可以吃火雞肉飯、涼麵、砂鍋魚頭、豆花、甜湯，別為單一店家排太久。",
        destination: "文化路夜市",
        mode: "walking",
      },
      {
        time: "20:00",
        title: "早點回住宿休息",
        place: "嘉義市區住宿",
        area: "夜晚",
        tag: "散心",
        icon: Heart,
        note: "今天不要續攤太晚。隔天上阿里山只帶小包，行李建議寄飯店或車站。",
        destination: "嘉義火車站 住宿",
        mode: "walking",
      },
    ],
  },
  {
    id: 2,
    weekday: "THU",
    date: "25",
    month: "06月",
    title: "阿里山森林散心",
    subtitle: "不看日出、不排奮起湖、不趕行程",
    dayLabel: "Day 2 / 2",
    plan: [
      {
        time: "07:30",
        title: "早餐與寄放行李",
        place: "嘉義火車站／住宿附近",
        area: "出發前",
        tag: "早餐",
        icon: Coffee,
        note: "不用 5 點起床。早餐後把大行李寄放，只帶外套、水、行動電源與簡單零食上山。",
        destination: "嘉義火車站",
        mode: "walking",
      },
      {
        time: "08:10",
        title: "搭公車上阿里山",
        place: "台鐵嘉義站 → 阿里山轉運站",
        area: "山線",
        tag: "交通",
        icon: Bus,
        note: "以台鐵嘉義站搭阿里山線為主。實際班次請前一天確認，山路交通容易受天候與假日人潮影響。",
        destination: "阿里山轉運站",
        mode: "transit",
      },
      {
        time: "11:10",
        title: "抵達阿里山，先休息吃午餐",
        place: "阿里山商店街",
        area: "阿里山",
        tag: "午餐",
        icon: Utensils,
        note: "抵達後不要直接衝步道。先喝熱飲、吃簡單午餐、適應山上溫度。",
        destination: "阿里山商店街",
        mode: "walking",
      },
      {
        time: "12:00",
        title: "沼平公園慢慢走",
        place: "阿里山車站／沼平車站／沼平公園",
        area: "森林",
        tag: "散步",
        icon: Trees,
        note: "可搭小火車或遊園車到沼平，路線平緩、森林感明顯，適合不想太累的散心旅行。",
        destination: "阿里山 沼平公園",
        mode: "walking",
      },
      {
        time: "12:50",
        title: "姊妹潭與受鎮宮附近放空",
        place: "姊妹潭、受鎮宮",
        area: "精華段",
        tag: "主行程",
        icon: Mountain,
        note: "這是今天唯一真正的主行程。慢慢拍照、坐著休息，不走完整巨木群，也不追所有景點。",
        destination: "阿里山 姊妹潭",
        mode: "walking",
      },
      {
        time: "14:10",
        title: "回商店街喝熱飲／準備下山",
        place: "阿里山商店街、阿里山轉運站",
        area: "回程前",
        tag: "休息",
        icon: Coffee,
        note: "下山前留足緩衝。天氣冷就買熱飲，天氣好就再拍幾張照片，不再新增硬景點。",
        destination: "阿里山轉運站",
        mode: "walking",
      },
      {
        time: "15:10",
        title: "搭車下山回嘉義市區",
        place: "阿里山轉運站 → 嘉義市區",
        area: "下山",
        tag: "交通",
        icon: Bus,
        note: "建議搭 15 點多的班次，不要賭末班車。回嘉義市區後再看體力決定晚餐。",
        destination: "嘉義火車站",
        mode: "transit",
      },
      {
        time: "18:30",
        title: "嘉義市區簡單晚餐或直接回程",
        place: "嘉義火車站／文化路夜市／高鐵嘉義站",
        area: "回程",
        tag: "晚餐",
        icon: Plane,
        note: "回程高鐵建議訂 20:00 後。若已經累了，就直接取行李去高鐵站，不需要硬吃第二輪夜市。",
        destination: "高鐵嘉義站",
        mode: "transit",
      },
    ],
  },
];

const backupSpots = [
  {
    name: "蘭潭月影潭心",
    type: "市區備案",
    time: "約 40–60 分鐘",
    desc: "Day 1 傍晚還有精神時可加碼。適合散步看水景，但不建議排得太晚。",
    icon: MapPin,
    destination: "蘭潭月影潭心",
    mode: "driving",
  },
  {
    name: "嘉義市立美術館",
    type: "雨天備案",
    time: "約 60–90 分鐘",
    desc: "下雨或太熱時最穩的市區景點，適合慢慢看展、拍照、休息。",
    icon: Star,
    destination: "嘉義市立美術館",
    mode: "walking",
  },
  {
    name: "森林之歌",
    type: "短程散步",
    time: "約 20–30 分鐘",
    desc: "如果不想逛檜意森活村，可以只去森林之歌拍照，停留時間短、壓力小。",
    icon: Trees,
    destination: "嘉義 森林之歌",
    mode: "walking",
  },
  {
    name: "文化路夜市",
    type: "晚餐備案",
    time: "約 60–90 分鐘",
    desc: "Day 2 下山後還有體力，可再回文化路夜市吃一輪；累了就跳過。",
    icon: Utensils,
    destination: "文化路夜市",
    mode: "walking",
  },
  {
    name: "阿里山巨木群步道",
    type: "體力加碼",
    time: "約 60–90 分鐘",
    desc: "只有當天天氣好、體力也好才加。散心版主線不排，避免太趕。",
    icon: Mountain,
    destination: "阿里山 巨木群步道",
    mode: "walking",
  },
  {
    name: "奮起湖老街",
    type: "不建議硬塞",
    time: "約 2–3 小時含轉車",
    desc: "想吃便當可以另排一趟。這次若住市區又一日往返阿里山，不建議加入。",
    icon: TrainFront,
    destination: "奮起湖老街",
    mode: "transit",
  },
];

const mapRoutes = [
  {
    title: "高鐵嘉義站 → 嘉義火車站",
    subtitle: "抵達後前往市區住宿",
    icon: TrainFront,
    origin: "高鐵嘉義站",
    destination: "嘉義火車站",
    mode: "transit",
  },
  {
    title: "嘉義火車站 → 文化路夜市",
    subtitle: "Day 1 晚餐散步",
    icon: Utensils,
    origin: "嘉義火車站",
    destination: "文化路夜市",
    mode: "walking",
  },
  {
    title: "嘉義火車站 → 阿里山轉運站",
    subtitle: "Day 2 上山主交通",
    icon: Bus,
    origin: "嘉義火車站",
    destination: "阿里山轉運站",
    mode: "transit",
  },
  {
    title: "阿里山車站 → 姊妹潭",
    subtitle: "森林散心主線",
    icon: Trees,
    origin: "阿里山車站",
    destination: "阿里山 姊妹潭",
    mode: "walking",
  },
  {
    title: "嘉義火車站 → 高鐵嘉義站",
    subtitle: "回程銜接",
    icon: Plane,
    origin: "嘉義火車站",
    destination: "高鐵嘉義站",
    mode: "transit",
  },
];

const notes = [
  "這版以散心為主：不看祝山日出、不排奮起湖、不走完整巨木群，避免行程變成趕車與趕景點。",
  "住宿建議：嘉義火車站、文化路夜市、垂楊路附近，隔天搭車與晚上吃東西都方便。",
  "阿里山注意：山上溫差大，建議帶薄外套、雨具、水、行動電源與暈車藥。",
  "交通提醒：阿里山線班次與路況請出發前一天確認，回程高鐵建議訂 20:00 後。",
];

function Card({ className = "", children }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function Button({ className = "", children, onClick, type = "button" }) {
  return (
    <button type={type} onClick={onClick} className={`button ${className}`}>
      {children}
    </button>
  );
}

function DayCard({ day, active, onClick }) {
  return (
    <button onClick={onClick} className={`day-card ${active ? "active" : ""}`}>
      <div className="day-card-weekday">
        <span>{day.weekday}</span>
        <span>D{day.id}</span>
      </div>
      <div className="day-card-date">{day.date}</div>
      <div className="day-card-month">{day.month}</div>
    </button>
  );
}

function Tag({ children, dark = false }) {
  return <span className={`tag ${dark ? "dark" : ""}`}>{children}</span>;
}

function TimelineItem({ item, index, compact = false }) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.045 }}
      className="timeline-item"
    >
      <div className="timeline-grid">
        <div className="timeline-time">{item.time}</div>
        <div>
          <div className="timeline-title-row">
            <div>
              <h3>{item.title}</h3>
              <p>{item.place}</p>
            </div>
            <div className="round-icon"><Icon size={18} /></div>
          </div>
          <div className="tag-row"><Tag>{item.area}</Tag><Tag>{item.tag}</Tag></div>
          {!compact && <p className="timeline-note">{item.note}</p>}
          <div className="action-row">
            <a href={googleMapsDestinationUrl(item.destination || item.place || item.title, item.mode || "driving")} target="_blank" rel="noreferrer">
              <Button className="pill"><Navigation size={15} /> 從目前位置導航</Button>
            </a>
            <Button className="pill"><Bookmark size={15} /> 加入地圖</Button>
            <Button className="pill">編輯</Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function BackupSpotCard({ spot }) {
  const Icon = spot.icon;
  return (
    <Card>
      <div className="spot-card">
        <div className="large-icon"><Icon size={22} /></div>
        <div>
          <div className="tag-row"><Tag>{spot.type}</Tag><Tag>{spot.time}</Tag></div>
          <h3>{spot.name}</h3>
          <p>{spot.desc}</p>
          <a href={googleMapsDestinationUrl(spot.destination || spot.name, spot.mode || "driving")} target="_blank" rel="noreferrer" className="dark-link">
            <Navigation size={15} /> 從目前位置導航
          </a>
        </div>
      </div>
    </Card>
  );
}

function RouteCard({ route }) {
  const Icon = route.icon;
  const url = googleMapsRouteUrl(route.origin, route.destination, route.mode || "driving");
  return (
    <a href={url} target="_blank" rel="noreferrer" className="route-link">
      <Card className="route-card">
        <div className="route-icon"><Icon size={22} /></div>
        <div className="route-text">
          <h3>{route.title}</h3>
          <p>{route.subtitle}</p>
        </div>
        <ExternalLink size={18} className="external-icon" />
      </Card>
    </a>
  );
}

function BottomNav({ view, setView }) {
  const items = [
    { label: "行程", icon: CalendarDays, key: "schedule" },
    { label: "地圖", icon: Map, key: "map" },
    { label: "首頁", icon: Home, key: "home", active: true },
    { label: "記帳", icon: BookOpen, key: "budget" },
    { label: "景點", icon: Bookmark, key: "spots" },
  ];

  return (
    <nav className="bottom-nav">
      <div className="bottom-grid">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = view === item.key;
          if (item.active) {
            return (
              <button key={item.label} onClick={() => setView(item.key)} className="home-nav-button">
                <div className={`home-circle ${selected ? "selected" : ""}`}><Icon size={30} /></div>
                <span>{item.label}</span>
              </button>
            );
          }
          return (
            <button key={item.label} onClick={() => setView(item.key)} className={`nav-button ${selected ? "selected" : ""}`}>
              <Icon size={27} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="settings"><Settings size={24} /></div>
      <p className="kicker">Chiayi Weekend</p>
      <h1>嘉義 遊記</h1>
      <p className="subtitle">6/24–6/25・嘉義市區與阿里山森林散心兩天一夜</p>
    </header>
  );
}

export default function App() {
  const [activeDay, setActiveDay] = useState(0);
  const [view, setView] = useState("home");
  const [expenses, setExpenses] = useState([]);
  const [expenseForm, setExpenseForm] = useState({ item: "", amount: "", payer: "", category: "餐飲" });

  const current = days[activeDay];
  const progress = useMemo(() => ((activeDay + 1) / days.length) * 100, [activeDay]);
  const totalExpense = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const todayPreview = current.plan.slice(0, 3);

  function addExpense(event) {
    event.preventDefault();
    const amount = Number(expenseForm.amount);
    if (!expenseForm.item.trim() || !amount || amount <= 0) return;
    setExpenses((prev) => [
      ...prev,
      {
        id: Date.now(),
        item: expenseForm.item.trim(),
        amount,
        payer: expenseForm.payer.trim() || "未填",
        category: expenseForm.category || "其他",
      },
    ]);
    setExpenseForm({ item: "", amount: "", payer: "", category: "餐飲" });
  }

  function removeExpense(id) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  }

  return (
    <div className="page-shell">
      <div className="phone-frame">
        <Header />

        <section className="day-section">
          <div className="day-list">
            {days.map((day, index) => (
              <DayCard key={day.id} day={day} active={activeDay === index} onClick={() => setActiveDay(index)} />
            ))}
          </div>

          <div className="progress-row">
            <Button className="circle" onClick={() => setActiveDay((prev) => Math.max(0, prev - 1))}><ChevronLeft /></Button>
            <div className="progress-track">
              <motion.div className="progress-fill" animate={{ width: `${progress}%` }} />
              <motion.div className="progress-thumb" animate={{ left: `calc(${progress}% - 16px)` }} />
            </div>
            <Button className="circle" onClick={() => setActiveDay((prev) => Math.min(days.length - 1, prev + 1))}><ChevronRight /></Button>
          </div>
          <p className="day-label">{current.dayLabel}</p>
        </section>

        <main className="content">
          {view === "home" && (
            <>
              <section className="info-box">
                <div className="info-title">
                  <div><Plane size={21} /><h2>出發資訊・導航總覽</h2></div>
                  <ExternalLink size={18} />
                </div>
                <p>以嘉義市區住宿為中心，第一天吃飯休息，第二天上阿里山只走沼平、姊妹潭、受鎮宮附近。點「從目前位置導航」會直接開啟 Google Maps。</p>
              </section>

              <section className="section-block">
                <div className="section-title"><h2>今日行程</h2><button onClick={() => setView("schedule")}>查看全部 ›</button></div>
                <Card className="today-card">
                  {todayPreview.map((item, index) => <TimelineItem key={`${current.id}-${item.time}`} item={item} index={index} compact />)}
                  <div className="more-row">還有 {Math.max(0, current.plan.length - 3)} 個行程</div>
                </Card>
              </section>

              <section className="section-block">
                <div className="section-title"><h2>快速導航</h2><span>Map</span></div>
                <div className="stack">{mapRoutes.slice(1, 3).map((route) => <RouteCard key={route.title} route={route} />)}</div>
              </section>

              <section className="section-block">
                <div className="section-title"><h2>旅行提醒</h2><span>Tips</span></div>
                <div className="note-list">
                  {notes.map((note, index) => (
                    <div className="note-item" key={note}>
                      <Clock3 size={18} />
                      <p>{note}</p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {view === "schedule" && (
            <section>
              <div className="section-title"><h2>每日行程</h2><span>Schedule</span></div>
              <div className="stack">{current.plan.map((item, index) => <TimelineItem key={`full-${current.id}-${item.time}`} item={item} index={index} />)}</div>
              <button className="float-add"><Plus size={28} /></button>
            </section>
          )}

          {view === "map" && (
            <section>
              <div className="section-title"><h2>地圖導航</h2><span>Route</span></div>
              <Card className="dark-card">
                <div className="dark-card-title"><Navigation /><h3>一鍵開啟 Google Maps</h3></div>
                <p>每個行程卡片都有「從目前位置導航」。Google Maps 會依照目前位置與交通方式顯示預估時間。</p>
              </Card>
              <div className="stack">{mapRoutes.map((route) => <RouteCard key={route.title} route={route} />)}</div>
            </section>
          )}

          {view === "spots" && (
            <section>
              <div className="section-title"><h2>備用景點</h2><span>Backup</span></div>
              <div className="stack">{backupSpots.map((spot) => <BackupSpotCard key={spot.name} spot={spot} />)}</div>
            </section>
          )}

          {view === "budget" && (
            <section>
              <div className="section-title"><h2>記帳</h2><span>Budget</span></div>
              <Card className="budget-total">
                <div>
                  <p>TOTAL EXPENSE</p>
                  <h2>NT${totalExpense.toLocaleString()}</h2>
                </div>
                <Wallet />
              </Card>

              <Card className="expense-form-card">
                <h3>新增支出</h3>
                <form onSubmit={addExpense} className="expense-form">
                  <input value={expenseForm.item} onChange={(event) => setExpenseForm((prev) => ({ ...prev, item: event.target.value }))} placeholder="花在哪裡，例如：晚餐、客運、茶屋" />
                  <div className="input-grid">
                    <input type="number" min="0" value={expenseForm.amount} onChange={(event) => setExpenseForm((prev) => ({ ...prev, amount: event.target.value }))} placeholder="金額" />
                    <input value={expenseForm.payer} onChange={(event) => setExpenseForm((prev) => ({ ...prev, payer: event.target.value }))} placeholder="誰付的" />
                  </div>
                  <div className="input-grid action">
                    <select value={expenseForm.category} onChange={(event) => setExpenseForm((prev) => ({ ...prev, category: event.target.value }))}>
                      <option>餐飲</option>
                      <option>交通</option>
                      <option>住宿</option>
                      <option>門票</option>
                      <option>伴手禮</option>
                      <option>其他</option>
                    </select>
                    <button type="submit">新增</button>
                  </div>
                </form>
              </Card>

              <section className="expense-list">
                <div className="section-title small"><h3>支出明細</h3><button>{expenses.length} 筆</button></div>
                {expenses.length === 0 ? (
                  <Card><p className="empty-text">目前還沒有支出紀錄。</p></Card>
                ) : (
                  expenses.map((expense) => (
                    <Card key={expense.id}>
                      <div className="expense-row">
                        <div>
                          <div className="tag-row"><Tag>{expense.category}</Tag><Tag>{expense.payer} 付</Tag></div>
                          <h4>{expense.item}</h4>
                          <p>NT${Number(expense.amount || 0).toLocaleString()}</p>
                        </div>
                        <button onClick={() => removeExpense(expense.id)}>刪除</button>
                      </div>
                    </Card>
                  ))
                )}
              </section>
            </section>
          )}
        </main>

        <BottomNav view={view} setView={setView} />
      </div>
    </div>
  );
}
