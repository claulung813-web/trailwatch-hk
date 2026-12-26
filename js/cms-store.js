/* TrailWatch CMS — localStorage-backed content store */
window.TW = window.TW || {};
window.CMS = window.CMS || {};

CMS.AUTH_KEY = "tw_cms_auth";
CMS.STORE_KEY = "tw_cms_store";
CMS.DEMO_USER = "staff";
CMS.DEMO_PASS = "trailwatch";

/** Annual Premium pricing (HKD). Family covers 4 seats including the owner. */
CMS.PREMIUM_PLANS = {
  individual: { id: "individual", seats: 1, amount: 300, currency: "HKD", label: "Individual", labelZh: "個人" },
  family: { id: "family", seats: 4, amount: 950, currency: "HKD", label: "Family", labelZh: "家庭" },
};
CMS.FAMILY_SEAT_CHANGE_DAYS = 365;

CMS.INCIDENT_STATUSES = [
  { id: "received", label: "Received", labelZh: "已收到" },
  { id: "under_review", label: "Under review", labelZh: "審核中" },
  { id: "reported_govt", label: "Reported to govt bodies", labelZh: "已向政府部門呈報" },
  { id: "handled", label: "Handled / resolved", labelZh: "已處理" },
  { id: "published", label: "Published (public)", labelZh: "已公開發布" },
  { id: "rejected", label: "Rejected (not valid)", labelZh: "駁回（無效）" },
];

CMS.MEMBER_STATUSES = [
  { id: "pending", label: "Pending review", labelZh: "待審核" },
  { id: "approved", label: "Approved", labelZh: "已批准" },
  { id: "suspended", label: "Suspended", labelZh: "已停用" },
  { id: "rejected", label: "Rejected", labelZh: "已拒絕" },
];

CMS.DONATION_STATUSES = [
  { id: "received", label: "Received (demo)", labelZh: "已收到（示範）" },
  { id: "confirmed", label: "Confirmed", labelZh: "已確認" },
  { id: "thanked", label: "Thank-you sent", labelZh: "已發感謝" },
  { id: "refunded", label: "Refunded", labelZh: "已退款" },
];

CMS.FEEDBACK_STATUSES = [
  { id: "new", label: "New", labelZh: "新訊息" },
  { id: "read", label: "Read", labelZh: "已讀" },
  { id: "replied", label: "Replied", labelZh: "已回覆" },
  { id: "closed", label: "Closed", labelZh: "已關閉" },
];

CMS.LOGIN_METHODS = [
  { id: "email", label: "Email / password" },
  { id: "facebook", label: "Facebook" },
  { id: "apple", label: "Apple" },
  { id: "google", label: "Google" },
];

CMS.ADMIN_TIERS = [
  {
    id: "super",
    label: "Super admin",
    desc: "Everything — including member/user accounts, family plans, coupons, transactions (premium + donations), and admin management.",
  },
  {
    id: "general",
    label: "Admin",
    desc: "Edit and view routes, native ads, articles, community feed, and organise TrailWatch group hikes. No member/user account access.",
  },
  {
    id: "content",
    label: "Content Admin",
    desc: "Same content access as Admin: routes, ads, articles, feed, and official group hikes. No member/user account access.",
  },
];

/** Sections only Super admin may open (member-related + admin accounts). */
CMS.MEMBER_SECTIONS = [
  "admins",
  "users",
  "members",
  "family-plans",
  "coupons",
  "transactions",
  "auth-log",
];

CMS.NOTIF_STATUSES = [
  { id: "draft", label: "Draft" },
  { id: "scheduled", label: "Scheduled" },
  { id: "sent", label: "Sent" },
];

CMS.seedAdmins = function () {
  return [
    {
      id: "adm_super",
      name: "TrailWatch Staff",
      email: "staff@trailwatch.hk",
      username: "staff",
      password: "trailwatch",
      tier: "super",
      active: true,
      createdAt: "2026-01-01T00:00:00.000Z",
    },
    {
      id: "adm_general",
      name: "Admin",
      email: "admin@trailwatch.hk",
      username: "admin",
      password: "trailwatch",
      tier: "general",
      active: true,
      createdAt: "2026-03-01T00:00:00.000Z",
    },
    {
      id: "adm_content",
      name: "Content Admin",
      email: "content@trailwatch.hk",
      username: "content",
      password: "trailwatch",
      tier: "content",
      active: true,
      createdAt: "2026-04-01T00:00:00.000Z",
    },
  ];
};

CMS.seedAppFunctions = function () {
  return [
    { id: "af_track", order: 0, title: "Plan & Track", titleZh: "規劃與追蹤", body: "GPS tracking with offline maps.", bodyZh: "GPS 追蹤與離線地圖。", image: "assets/brand/device.webp", premium: false },
    { id: "af_offline", order: 1, title: "Offline maps", titleZh: "離線地圖", body: "Download maps before you go.", bodyZh: "出發前下載地圖。", image: "", premium: true },
    { id: "af_groups", order: 2, title: "Group hikes", titleZh: "聯誼行山", body: "Join or organize community hikes.", bodyZh: "參加或舉辦聯誼。", image: "", premium: false },
    { id: "af_report", order: 3, title: "Incident report", titleZh: "事故舉報", body: "Report trail hazards to staff.", bodyZh: "向職員舉報路線危害。", image: "", premium: false },
  ];
};

CMS.seedEditorsChoiceCategories = function () {
  return [
    { id: "ec_family", name: "Family friendly", nameZh: "適合家庭", photo: "", order: 0, routeIds: [] },
    { id: "ec_sunrise", name: "Sunrise & sunset", nameZh: "日出日落", photo: "", order: 1, routeIds: [] },
    { id: "ec_beginner", name: "Beginner picks", nameZh: "新手精選", photo: "", order: 2, routeIds: [] },
  ];
};

CMS.seedIncidentCategories = function () {
  return [
    { id: "waste", name: "Waste Dumping", nameZh: "廢物傾倒", icon: "🗑", order: 0 },
    { id: "tree", name: "Tree Felling", nameZh: "樹木破壞", icon: "🌳", order: 1 },
    { id: "carcass", name: "Carcass", nameZh: "動物屍體", icon: "🦴", order: 2 },
    { id: "vandalism", name: "Vandalism", nameZh: "塗鴉情況", icon: "⚠", order: 3 },
    { id: "suspicious", name: "Suspicious case", nameZh: "可疑情況", icon: "👁", order: 4 },
    { id: "river", name: "River Pollution", nameZh: "河溪污染", icon: "💧", order: 5 },
    { id: "concrete", name: "New concrete trail", nameZh: "新石屎化工程", icon: "🧱", order: 6 },
    { id: "marine", name: "Marine Litter", nameZh: "海洋垃圾", icon: "🌊", order: 7 },
    { id: "danger", name: "Danger", nameZh: "危險", icon: "⛔", order: 8 },
    { id: "others", name: "Others", nameZh: "其它", icon: "•", order: 9 },
    { id: "obstruction", name: "Path obstruction", nameZh: "路徑阻塞", icon: "🚧", order: 10 },
  ];
};

/** Remove pause / dither clusters from a tracked GPS path (demo cleaner). */
CMS.cleanPauseSegments = function (path, opts) {
  opts = opts || {};
  const minMoveM = opts.minMoveM != null ? opts.minMoveM : 12;
  const pts = (path || [])
    .map((p) => {
      if (Array.isArray(p)) return [Number(p[0]), Number(p[1])];
      if (p && p.lat != null) return [Number(p.lat), Number(p.lng)];
      return null;
    })
    .filter((p) => p && !isNaN(p[0]) && !isNaN(p[1]));
  if (pts.length < 3) return pts;
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = out[out.length - 1];
    const cur = pts[i];
    const km =
      typeof TW.haversineKm === "function"
        ? TW.haversineKm(prev, cur)
        : Math.sqrt(Math.pow(cur[0] - prev[0], 2) + Math.pow(cur[1] - prev[1], 2)) * 111;
    const meters = km * 1000;
    if (meters >= minMoveM) out.push(cur);
  }
  out.push(pts[pts.length - 1]);
  return out;
};

CMS.getFieldRouteJobs = function () {
  return (CMS.getStore().fieldRouteJobs || []).slice();
};

CMS.getFieldRouteJob = function (id) {
  return (CMS.getStore().fieldRouteJobs || []).find((j) => j && j.id === id) || null;
};

CMS.saveFieldRouteJob = function (job) {
  if (!job || !job.id) return null;
  const store = CMS.getStore();
  const list = (store.fieldRouteJobs || []).slice();
  const i = list.findIndex((x) => x.id === job.id);
  const next = Object.assign({}, i >= 0 ? list[i] : {}, job, { updatedAt: new Date().toISOString() });
  if (i >= 0) list[i] = next;
  else list.unshift(next);
  store.fieldRouteJobs = list.slice(0, 80);
  CMS.setStore(store);
  return next;
};

CMS.publishFieldJobAsOfficial = function (jobId, meta) {
  meta = meta || {};
  const job = CMS.getFieldRouteJob(jobId);
  if (!job) return null;
  const path = (job.cleanedPath && job.cleanedPath.length >= 2
    ? job.cleanedPath
    : job.trackedPath && job.trackedPath.length >= 2
      ? job.trackedPath
      : job.plannedPath) || [];
  if (path.length < 2) return null;
  const store = CMS.getStore();
  const id = meta.id || job.publishedRouteId || "rec_" + Date.now().toString(36);
  const waypoints = job.waypoints || [];
  const photos = []
    .concat(meta.photos || [])
    .concat(waypoints.map((w) => w.photo).filter(Boolean))
    .concat(job.photos || []);
  const notesFromWaypoints = waypoints
    .filter((w) => w && (w.note || w.photo))
    .map((w, i) => (i + 1) + ". " + (w.note || "Photo stop") + (w.photo ? " [" + w.photo + "]" : ""))
    .join("\n");
  const entry = {
    id: id,
    title: meta.title || job.title || "Official TrailWatch route",
    titleZh: meta.titleZh || job.titleZh || "",
    desc: meta.desc || job.desc || notesFromWaypoints || "",
    descZh: meta.descZh || job.descZh || "",
    author: "TrailWatch",
    official: true,
    published: meta.published !== false,
    featured: !!meta.featured,
    editorChoice: true,
    district: meta.district || job.district || "sai-kung",
    difficulty: meta.difficulty != null ? meta.difficulty : job.difficulty || 2,
    distanceKm: meta.distanceKm != null ? meta.distanceKm : (typeof TW.pathDistanceKm === "function" ? TW.pathDistanceKm(path) : null),
    distance: "",
    duration: meta.duration || job.duration || "",
    elevChange: meta.elevChange != null ? meta.elevChange : job.elevChange || 0,
    elevation: "",
    image: meta.image || job.image || (photos[0] || "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80"),
    photos: photos.filter(Boolean),
    path: path.map((p) => [Number(p[0]), Number(p[1])]),
    waypoints: waypoints.slice(),
    categories: meta.categories || job.categories || [],
    month: meta.month || "",
    date: meta.date || new Date().toISOString().slice(0, 10),
    fieldJobId: job.id,
    createdAt: new Date().toISOString(),
  };
  if (entry.distanceKm != null) entry.distance = Number(entry.distanceKm).toFixed(2) + " km";
  if (entry.elevChange) entry.elevation = entry.elevChange + " m";
  const list = store.recommended || [];
  const idx = list.findIndex((r) => r.id === id);
  if (idx >= 0) list[idx] = Object.assign({}, list[idx], entry);
  else list.unshift(entry);
  store.recommended = list;
  CMS.setStore(store);
  CMS.saveFieldRouteJob(
    Object.assign({}, job, {
      status: "published",
      publishedRouteId: id,
      cleanedPath: path,
    })
  );
  return entry;
};

/**
 * Official plan-share pages (mirrors trailwatch.hk/plan-share/…).
 * Field guide for staff — mark optional vs required in CMS UI.
 */
CMS.seedPlanShares = function () {
  return [
    {
      id: "ps_286219",
      sourceUrl: "https://www.trailwatch.hk/plan-share/286219",
      published: true,
      official: true,
      author: "TrailWatch",
      date: "04/11/2026",
      title: "Miu Sam Ancient Trail",
      titleZh: "苗三古道 | Miu Sam Ancient Trail",
      desc:
        "The northeastern New Territories is dotted with ancient villages linked by old trails. This route starts at Wu Kau Tang, follows the Plover Cove Country Trail to Kau Tam Tso, then joins the Miu Sam Ancient Trail to Upper/Lower Miu Tin and Sam A Village. Mostly shaded dirt and boulder trackways; some stream crossings — avoid after heavy rain. No public transport at Sam A; return or continue to Lai Chi Wo.",
      descZh:
        "新界東北部古村林立，縱橫交錯的古道連接村落與墟市。路線由烏蛟騰出發，先沿印洲塘郊遊徑走至九担租，再踏上苗三古道，經上、下苗田至三椏村。沿路主要為泥路山徑及石磴古道，林蔭充足；部份位置須跨過溪流，雨後不宜。三椏村並無公共交通，可折返烏蛟騰或續走荔枝窩離開。",
      itinerary: "Wu Kau Tang > Plover Cove Country Trail > Kau Tam Tso > Miu Sam Ancient Trail > Upper & Lower Miu Tin > Sam A Village",
      itineraryZh: "烏蛟騰 > 印洲塘郊遊徑 > 九担租 > 苗三古道 > 上、下苗田 > 三椏村",
      durationClock: "1:58:51",
      duration: "约 2 hours",
      durationZh: "約 2 小時",
      distanceKm: 5.15,
      elevChange: 82,
      elevMax: 111,
      elevMin: -1,
      difficulty: 2,
      difficultyNote: "Generally flat dirt and boulder trackways; a few stream crossings and rocky bits need care.",
      difficultyNoteZh: "路線大致平緩，主要為石磴古道及泥路。少部份位置須跨越河流或較困難岩石地形，務必小心。",
      transportStartName: "Wu Kau Tang",
      transportStartNameZh: "烏蛟騰",
      transportStart:
        "Green Minibus 20R · KMB 275R (Sundays & public holidays only)",
      transportStartZh: "專線小巴 20R · 九巴 275R（只限星期日及公眾假期）",
      transportStartMaps: "https://maps.google.com/?q=Wu+Kau+Tang+Hong+Kong",
      transportEndName: "Sam A Village",
      transportEndNameZh: "三椏村",
      transportEnd:
        "No public transport. Turn back, or walk ~45 min to Lai Chi Wo for kaito ferry (check schedules).",
      transportEndZh:
        "並無公共交通。可原路折返，或步行約 45 分鐘至荔枝窩乘街渡（請查最新船期）。",
      transportEndMaps: "https://maps.google.com/?q=Sam+A+Tsuen+Hong+Kong",
      notes:
        "Crosses streams multiple times — watch for flash floods / slippery rocks after rain. Check AFCD Enjoy Hiking for closures.",
      notesZh:
        "沿途須多次跨過溪澗，雨後小心山洪或石面濕滑。請留意漁護署郊野樂行最新封閉公告。",
      image: "https://www.trailwatch.hk/uploads/route-photo/1710/f3f9da1b-9a44-400e-9eef-ddf25bb74b32.jpg",
      photos: [
        "https://www.trailwatch.hk/uploads/route-photo/1710/f3f9da1b-9a44-400e-9eef-ddf25bb74b32.jpg",
      ],
      extraSections: [
        {
          id: "ex_gear",
          label: "Suggested kit",
          labelZh: "建議裝備",
          body: "Grip shoes, 2L water, light snacks, rain shell in wet season.",
          bodyZh: "防滑鞋、2 公升水、小食；雨季帶備輕便雨衣。",
        },
      ],
      district: "north",
      path: [
        [22.5065, 114.237],
        [22.508, 114.24],
        [22.51, 114.245],
        [22.512, 114.25],
        [22.515, 114.255],
        [22.518, 114.26],
        [22.52, 114.268],
      ],
      createdAt: "2026-11-04T00:00:00.000Z",
    },
  ];
};

CMS.getPlanShares = function () {
  return (CMS.getStore().planShares || []).slice();
};

CMS.getPlanShare = function (id) {
  return (CMS.getStore().planShares || []).find((p) => p && p.id === id) || null;
};

CMS.savePlanShare = function (entry) {
  if (!entry || !entry.id) return null;
  const store = CMS.getStore();
  const list = (store.planShares || []).slice();
  const i = list.findIndex((x) => x.id === entry.id);
  const next = Object.assign({}, i >= 0 ? list[i] : {}, entry, { updatedAt: new Date().toISOString() });
  if (i >= 0) list[i] = next;
  else list.unshift(next);
  store.planShares = list;
  CMS.setStore(store);
  return next;
};

CMS.seedOfficialGroupHikes = function () {
  return [
    {
      id: "ogh_tw_cleanup",
      official: true,
      published: true,
      removed: false,
      visibility: "public",
      source: "cms",
      title: "TrailWatch countryside clean-up — Sai Kung",
      titleZh: "TrailWatch 郊野清潔 — 西貢",
      dateISO: "2026-10-12",
      date: "Sun, Oct 12 · 09:00",
      dateZh: "10 月 12 日（日）· 09:00",
      place: "Sai Kung East",
      placeZh: "西貢東",
      gatherPoint: "Pak Tam Chung visitor centre",
      gatherPointZh: "北潭涌訪客中心",
      gatherTime: "08:45",
      participantLimit: 30,
      image: "https://images.unsplash.com/photo-1551632811-561732d1e5ec?w=600&q=60",
      description:
        "Join TrailWatch staff for a morning clean-up and easy coastal walk. Gloves and bags provided. Official TrailWatch event.",
      descriptionZh: "與 TrailWatch 職員一起清潔郊野並輕鬆沿海步行。提供手套與垃圾袋。官方活動。",
      organizerName: "TrailWatch",
      organizerEmail: "staff@trailwatch.hk",
      createdAt: "2026-08-01T00:00:00.000Z",
    },
  ];
};

/** Ordered pin keys for the public feed (drag in CMS). */
CMS.getFeedPinOrder = function () {
  return (CMS.getStore().feedPinOrder || []).slice();
};

CMS.setFeedPinOrder = function (ids) {
  const store = CMS.getStore();
  store.feedPinOrder = (ids || []).map(String).filter(Boolean);
  CMS.setStore(store);
  return store.feedPinOrder.slice();
};

CMS.ensureFeedPinOrderEntry = function (id, pinned) {
  if (!id) return;
  const store = CMS.getStore();
  let order = (store.feedPinOrder || []).slice();
  const key = String(id);
  const i = order.indexOf(key);
  if (pinned) {
    if (i < 0) order.push(key);
  } else if (i >= 0) {
    order.splice(i, 1);
  }
  store.feedPinOrder = order;
  CMS.setStore(store);
};

CMS.hideFeedPost = function (id, opts) {
  opts = opts || {};
  if (!id) return null;
  const store = CMS.getStore();
  const hidden = Object.assign({}, store.feedHidden || {});
  const key = String(id);
  const entry = {
    reason: String(opts.reason || "").trim(),
    user: opts.user || "",
    title: opts.title || "",
    hiddenAt: new Date().toISOString(),
  };
  hidden[key] = entry;
  store.feedHidden = hidden;
  if (entry.reason) {
    store.userInboxNotifications = (store.userInboxNotifications || []).slice();
    store.userInboxNotifications.unshift({
      id: "uin_" + Date.now().toString(36),
      user: entry.user || "",
      title: "Your post has been removed",
      titleZh: "你的帖文已被移除",
      body: "Your post has been removed because " + entry.reason,
      bodyZh: "你的帖文已被移除，原因：" + entry.reason,
      href: "feed.html",
      icon: "speaker",
      createdAt: new Date().toISOString(),
      read: false,
      relatedPostId: key,
    });
    store.userInboxNotifications = store.userInboxNotifications.slice(0, 80);
  }
  CMS.setStore(store);
  return entry;
};

CMS.unhideFeedPost = function (id) {
  if (!id) return;
  const store = CMS.getStore();
  const hidden = Object.assign({}, store.feedHidden || {});
  delete hidden[String(id)];
  store.feedHidden = hidden;
  CMS.setStore(store);
};

CMS.isFeedPostHidden = function (id) {
  if (!id) return false;
  const hidden = (CMS.getStore().feedHidden || {})[String(id)];
  return !!(hidden && (hidden.reason != null || hidden.hiddenAt));
};

CMS.getFeedHideMeta = function (id) {
  if (!id) return null;
  return (CMS.getStore().feedHidden || {})[String(id)] || null;
};

CMS.saveCommunityFeedPost = function (entry) {
  if (!entry || !entry.id) return null;
  const store = CMS.getStore();
  const list = (store.communityFeedPosts || []).slice();
  const i = list.findIndex((x) => x.id === entry.id);
  const next = Object.assign({}, i >= 0 ? list[i] : {}, entry, { updatedAt: new Date().toISOString() });
  if (i >= 0) list[i] = next;
  else list.unshift(next);
  store.communityFeedPosts = list.slice(0, 100);
  CMS.setStore(store);
  return next;
};

CMS.seedFeedPosts = function () {
  return [
    {
      id: "feed_cms_1",
      kind: "announcement",
      type: "announcement",
      channel: "official",
      official: true,
      user: "TrailWatch",
      avatar: "assets/brand/icon.svg",
      tag: "Announcement",
      tagZh: "公告",
      title: "Welcome to the TrailWatch feed",
      titleZh: "歡迎來到 TrailWatch 動態",
      blurb: "Staff picks and stewardship tips.",
      blurbZh: "職員精選與守護貼士。",
      graphic: "",
      body: "Follow this feed for community highlights, trail tips, and stewardship news.",
      bodyZh: "關注動態以獲取社群精華、路線貼士與守護消息。",
      pinned: true,
      removed: false,
      createdAt: "2026-07-01T09:00:00.000Z",
      source: "cms",
    },
    {
      id: "feed_ad_patagonia",
      kind: "native_ad",
      sponsor: "Patagonia",
      sponsorZh: "Patagonia",
      sponsorLogo: "",
      title: "Worn Wear — keep gear in the wild longer",
      titleZh: "Worn Wear — 讓裝備在野外服役更久",
      blurb: "Repair, reuse, and trade outdoor kit. Partner story with TrailWatch.",
      blurbZh: "維修、重用與交換戶外裝備。TrailWatch 夥伴故事。",
      graphic: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
      body: "Discover repair tips and responsible gear care from our sponsor Patagonia.",
      bodyZh: "了解贊助商 Patagonia 的維修貼士與負責任裝備護理。",
      ctaLabel: "Learn more",
      ctaLabelZh: "了解更多",
      ctaHref: "https://www.patagonia.com/",
      pinned: false,
      removed: false,
      createdAt: "2026-08-15T10:00:00.000Z",
      source: "cms",
    },
  ];
};

CMS.seedArticleTags = function () {
  return [
    { id: "safety", name: "Safety", nameZh: "安全" },
    { id: "stewardship", name: "Stewardship", nameZh: "守護" },
    { id: "howto", name: "How-to", nameZh: "教學" },
    { id: "news", name: "News", nameZh: "消息" },
  ];
};

CMS.seedTransactions = function () {
  return [
    {
      id: "txn_1",
      type: "premium",
      userId: "usr_alex_wong",
      email: "alex.wong@email.com",
      name: "Alex Wong",
      amount: 98,
      currency: "HKD",
      method: "Credit card",
      status: "paid",
      periodStart: "2026-01-01",
      periodEnd: "2027-12-31",
      createdAt: "2026-01-01T08:00:00.000Z",
      emailProvider: "brevo",
      emailStatus: "sent",
      emailTemplate: "premium_receipt",
      emailSentAt: "2026-01-01T08:00:12.000Z",
      details: { plan: "Premium annual", receipt: "RCT-1001" },
    },
    {
      id: "txn_2",
      type: "donation",
      userId: "usr_1001",
      email: "alex@example.com",
      name: "Alex Chan",
      amount: 200,
      currency: "HKD",
      method: "FPS",
      status: "confirmed",
      periodStart: "",
      periodEnd: "",
      createdAt: "2026-06-15T12:00:00.000Z",
      emailProvider: "brevo",
      emailStatus: "sent",
      emailTemplate: "donation_thank_you",
      emailSentAt: "2026-06-15T12:00:08.000Z",
      details: { campaign: "Tree planting", note: "Demo donation", frequency: "once" },
    },
    {
      id: "txn_don_demo_1",
      type: "donation",
      userId: "",
      email: "supporter@example.com",
      name: "Anonymous",
      amount: 200,
      currency: "HKD",
      method: "card",
      status: "confirmed",
      createdAt: "2026-07-05T14:00:00.000Z",
      emailProvider: "brevo",
      emailStatus: "sent",
      emailTemplate: "donation_thank_you",
      emailSentAt: "2026-07-05T14:00:05.000Z",
      details: { frequency: "once", source: "web", donationId: "don_demo_1" },
    },
    {
      id: "txn_don_demo_2",
      type: "donation",
      userId: "",
      email: "jamie@example.com",
      name: "Jamie Lau",
      amount: 50,
      currency: "HKD",
      method: "card",
      status: "paid",
      createdAt: "2026-07-12T09:15:00.000Z",
      emailProvider: "brevo",
      emailStatus: "queued",
      emailTemplate: "donation_thank_you",
      emailSentAt: "",
      details: { frequency: "monthly", source: "web", donationId: "don_demo_2" },
    },
  ];
};

/** Queue a transactional email via Brevo (demo — records status on the txn). */
CMS.queueBrevoTransactionEmail = function (txn, template) {
  if (!txn) return null;
  const now = new Date().toISOString();
  return {
    emailProvider: "brevo",
    emailTemplate: template || (txn.type === "donation" ? "donation_thank_you" : "premium_receipt"),
    emailStatus: "sent",
    emailSentAt: now,
    emailMessageId: "brevo_demo_" + Date.now().toString(36),
  };
};

CMS.seedNotifications = function () {
  return [
    {
      id: "ntf_1",
      kind: "notification",
      title: "Premium tip: offline maps",
      titleZh: "Premium 貼士：離線地圖",
      body: "Download maps before your next hike.",
      bodyZh: "下次行山前先下載地圖。",
      channels: ["web", "app"],
      audience: "premium",
      recipientIds: [],
      status: "sent",
      scheduledAt: "2026-07-10T10:00:00.000Z",
      sentAt: "2026-07-10T10:00:00.000Z",
      graphic: "",
      ctaLabel: "Get the app",
      ctaLabelZh: "下載 App",
      ctaHref: "get-app.html",
    },
    {
      id: "ntf_2",
      kind: "notification",
      title: "Join the Plant a Tree challenge",
      titleZh: "參加「種樹」挑戰",
      body: "Log volunteering miles this month and unlock the environmental badge.",
      bodyZh: "本月記錄義工里程，解鎖環保徽章。",
      channels: ["web", "app"],
      audience: "all",
      recipientIds: [],
      status: "draft",
      scheduledAt: "",
      sentAt: "",
      graphic: "",
      ctaLabel: "Join challenge",
      ctaLabelZh: "參加挑戰",
      ctaHref: "challenges.html",
    },
  ];
};

/** Resolve which users receive a staff notification. */
CMS.resolveNotificationRecipients = function (n) {
  const users = (CMS.getStore().users || []).slice();
  if (!n) return [];
  if (n.audience === "selected" && Array.isArray(n.recipientIds) && n.recipientIds.length) {
    const set = {};
    n.recipientIds.forEach((id) => {
      set[id] = true;
    });
    return users.filter((u) => u && set[u.id]);
  }
  if (n.audience === "premium") {
    return users.filter((u) => u && !!u.premium);
  }
  if (n.audience === "free") {
    return users.filter((u) => u && !u.premium);
  }
  return users;
};

/** Send a composed notification into each recipient's inbox (demo). */
CMS.sendStaffNotification = function (id) {
  const store = CMS.getStore();
  const list = (store.notifications || []).slice();
  const i = list.findIndex((x) => x && x.id === id);
  if (i < 0) return { ok: false, error: "not_found" };
  const n = list[i];
  const recipients = CMS.resolveNotificationRecipients(n);
  const sentAt = new Date().toISOString();
  const inbox = (store.userInboxNotifications || []).slice();
  recipients.forEach((u) => {
    inbox.unshift({
      id: "uin_ntf_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 5),
      user: u.name || u.email || u.id,
      userId: u.id,
      title: n.title || "",
      titleZh: n.titleZh || n.title || "",
      body: n.body || "",
      bodyZh: n.bodyZh || n.body || "",
      href: n.ctaHref || "feed.html",
      ctaLabel: n.ctaLabel || "",
      ctaLabelZh: n.ctaLabelZh || n.ctaLabel || "",
      ctaHref: n.ctaHref || "",
      icon: "speaker",
      createdAt: sentAt,
      read: false,
      staffNotificationId: n.id,
    });
  });
  store.userInboxNotifications = inbox.slice(0, 120);
  list[i] = Object.assign({}, n, {
    status: "sent",
    sentAt: sentAt,
    recipientCount: recipients.length,
  });
  store.notifications = list;
  CMS.setStore(store);
  return { ok: true, count: recipients.length, sentAt: sentAt };
};

CMS.seedPopups = function () {
  return [
    {
      id: "pop_1",
      kind: "popup",
      title: "Support TrailWatch",
      titleZh: "支持 TrailWatch",
      body: "Donate or upgrade to Premium.",
      bodyZh: "捐款或升級 Premium。",
      channels: ["web"],
      audience: "all",
      status: "draft",
      scheduledAt: "",
      sentAt: "",
      graphic: "",
      image: "",
      ctaLabel: "Donate",
      ctaLabelZh: "捐款",
      ctaHref: "donate.html",
      cta2Label: "Go Premium",
      cta2LabelZh: "升級 Premium",
      cta2Href: "premium.html",
    },
    {
      id: "pop_typhoon",
      kind: "popup",
      title: "Typhoon signal — hike with care",
      titleZh: "熱帶氣旋警告 — 行山請小心",
      body: "A tropical cyclone warning is in force. Check the latest signal and avoid exposed ridges until it is cancelled.",
      bodyZh: "現正發出熱帶氣旋警告。請留意最新訊號，警告解除前避免前往風口山脊。",
      channels: ["web", "app"],
      audience: "all",
      status: "draft",
      scheduledAt: "",
      sentAt: "",
      graphic: "",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/HK_Typhoon_Signal_No._3.svg/240px-HK_Typhoon_Signal_No._3.svg.png",
      ctaLabel: "Check weather",
      ctaLabelZh: "查看天氣",
      ctaHref: "https://www.hko.gov.hk/en/index.html",
      cta2Label: "Browse safe routes",
      cta2LabelZh: "瀏覽較安全路線",
      cta2Href: "explore.html",
    },
  ];
};

/** Active CMS pop-ups for the current channel / audience (demo). */
CMS.getActivePopups = function (opts) {
  opts = opts || {};
  const channel = opts.channel || "web";
  const now = Date.now();
  return (CMS.getStore().popups || []).filter((p) => {
    if (!p || p.status !== "sent") return false;
    if ((p.channels || []).indexOf(channel) < 0) return false;
    if (p.scheduledAt) {
      const t = Date.parse(p.scheduledAt);
      if (Number.isFinite(t) && t > now) return false;
    }
    return true;
  });
};

CMS.seedFaqItems = function () {
  const en = (window.TW && TW.i18n && TW.i18n.en) || {};
  const zh = (window.TW && TW.i18n && TW.i18n.zh) || {};
  const n = parseInt(en.faq_count, 10) || 15;
  const items = [];
  for (let i = 1; i <= n; i++) {
    const q = en["faq_" + i + "_q"];
    if (!q) continue;
    items.push({
      id: "faq_" + i,
      qEn: q,
      aEn: en["faq_" + i + "_a"] || "",
      qZh: zh["faq_" + i + "_q"] || "",
      aZh: zh["faq_" + i + "_a"] || "",
    });
  }
  return items;
};

CMS.seedStaticPages = function () {
  return {
    aboutEn: "",
    aboutZh: "",
    termsEn: "",
    termsZh: "",
    termsHtmlEn: (window.TW && TW.LEGAL_HTML && TW.LEGAL_HTML.termsEn) || "",
    termsHtmlZh: (window.TW && TW.LEGAL_HTML && TW.LEGAL_HTML.termsEn) || "",
    privacyHtmlEn: (window.TW && TW.LEGAL_HTML && TW.LEGAL_HTML.privacyEn) || "",
    privacyHtmlZh: (window.TW && TW.LEGAL_HTML && TW.LEGAL_HTML.privacyEn) || "",
    faqEn: "",
    faqZh: "",
    faqItems: null,
    mapCreditsEn: "Map data © OpenStreetMap contributors. Trails curated by TrailWatch.",
    mapCreditsZh: "地圖資料 © OpenStreetMap 貢獻者。路線由 TrailWatch 整理。",
    mapCreditsHtmlEn: "<p>Map data © OpenStreetMap contributors. Trails curated by TrailWatch.</p>",
    mapCreditsHtmlZh: "<p>地圖資料 © OpenStreetMap 貢獻者。路線由 TrailWatch 整理。</p>",
  };
};

CMS.adminTierLabel = function (id) {
  const t = (CMS.ADMIN_TIERS || []).find((x) => x.id === id);
  return t ? t.label : id || "—";
};

CMS.getSessionAdmin = function () {
  try {
    const a = JSON.parse(localStorage.getItem(CMS.AUTH_KEY) || "null");
    if (!a || !a.user) return null;
    const store = JSON.parse(localStorage.getItem(CMS.STORE_KEY) || "null");
    const admins = (store && store.admins) || CMS.seedAdmins();
    const found =
      admins.find((x) => x.username === a.user || x.email === a.user || x.id === a.adminId) ||
      admins.find((x) => x.tier === "super");
    return found
      ? Object.assign({}, found, { sessionUser: a.user })
      : { id: "adm_legacy", name: a.user, username: a.user, tier: "super", active: true };
  } catch (e) {
    return null;
  }
};

CMS.canAccess = function (section) {
  const admin = CMS.getSessionAdmin();
  const tier = (admin && admin.tier) || "super";
  if (!section) return true;
  if ((CMS.MEMBER_SECTIONS || []).indexOf(section) >= 0) return tier === "super";
  return true;
};

CMS.isMemberSection = function (section) {
  return (CMS.MEMBER_SECTIONS || []).indexOf(section) >= 0;
};

CMS.defaultStore = function () {
  return {
    recommended: [],
    userRoutes: [],
    incidents: [],
    challenges: null,
    members: [],
    authLogs: [],
    familyPlans: [],
    coupons: [],
    users: [],
    donations: [],
    feedback: [],
    content: {
      aboutEn: "TrailWatch helps Hong Kong hikers explore country parks, plan trails, track hikes in the app, report incidents, and take part in environmental acts.",
      aboutZh: "TrailWatch 協助香港行山友探索郊野公園、規劃路線、在 App 追蹤行程、舉報事故，並參與環保行動。",
      contactEmail: "hello@trailwatch.hk",
      contactPhone: "+852 1234 5678",
      contactAddress: "Hong Kong · Country parks community",
      contactAddressZh: "香港 · 郊野公園社群",
      translations: {
        hero_tagline_en: "Empower hikers for easy nature access and stewardship",
        hero_tagline_zh: "賦能行山友，輕鬆走進自然並守護郊野",
        footer_extra_en: "Protect Hong Kong's countryside together.",
        footer_extra_zh: "一起守護香港郊野。",
      },
      figures: {
        routes: 18420,
        distanceKm: 3256780,
        incidents: 2146,
      },
      supportOptions: {
        donate: { image: "", descriptionEn: "", descriptionZh: "" },
        gift: { image: "", descriptionEn: "", descriptionZh: "" },
        volunteer: { image: "", descriptionEn: "", descriptionZh: "" },
      },
      premiumSpotlight: {
        titleEn: "Premium insights",
        titleZh: "Premium 洞察",
        bodyEn: "Top records, highlights, and insights are Premium — unlock them to see trends and region breakdowns.",
        bodyZh: "最佳紀錄、亮點與洞察為 Premium 功能 — 解鎖後可查看趨勢與地區分布。",
      },
      premiumFeatures: CMS.seedPremiumFeatures ? CMS.seedPremiumFeatures() : [],
    },
    featuredGalleryIds: [],
    banners: CMS.seedBanners(),
    activityTags: CMS.defaultActivityTags(),
    badgeCatalog: null,
    badgeAssignments: [],
    admins: CMS.seedAdmins(),
    featuredRouteIds: [],
    featuredArticleIds: [],
    appFunctions: CMS.seedAppFunctions(),
    editorsChoiceCategories: CMS.seedEditorsChoiceCategories(),
    incidentCategories: CMS.seedIncidentCategories(),
    feedPosts: CMS.seedFeedPosts(),
    feedPinIds: [],
    feedUnpinIds: [],
    feedPinOrder: [],
    feedHidden: {},
    communityFeedPosts: [],
    userInboxNotifications: [],
    groupHikeModeration: [],
    officialGroupHikes: CMS.seedOfficialGroupHikes ? CMS.seedOfficialGroupHikes() : [],
    fieldRouteJobs: [],
    planShares: CMS.seedPlanShares ? CMS.seedPlanShares() : [],
    articles: null,
    articleTags: CMS.seedArticleTags(),
    transactions: CMS.seedTransactions(),
    notifications: CMS.seedNotifications(),
    popups: CMS.seedPopups(),
    staticPages: CMS.seedStaticPages(),
    updatedAt: null,
  };
};

CMS.defaultActivityTags = function () {
  return (window.TW && TW.DEFAULT_ACTIVITY_TAGS
    ? TW.DEFAULT_ACTIVITY_TAGS
    : [
        { id: "sunrise", label: "Sunrise", labelZh: "日出" },
        { id: "sunset", label: "Sunset", labelZh: "日落" },
        { id: "woodland", label: "Woodland shade", labelZh: "林蔭" },
        { id: "heritage", label: "Heritage", labelZh: "古蹟" },
        { id: "ecology", label: "Ecology", labelZh: "生態" },
        { id: "mountain", label: "Mountain views", labelZh: "山景" },
        { id: "sea", label: "Sea views", labelZh: "海景" },
        { id: "stream", label: "Streams", labelZh: "河溪" },
        { id: "reservoir", label: "Reservoir", labelZh: "水塘" },
      ]
  ).map((t) => Object.assign({}, t));
};

/** Deep-clone default badge catalog from TW.badgeCatalog */
CMS.defaultBadgeCatalog = function () {
  if (window.TW && Array.isArray(TW.badgeCatalog) && TW.badgeCatalog.length) {
    return JSON.parse(JSON.stringify(TW.badgeCatalog));
  }
  return [];
};

CMS.getBadgeCatalog = function () {
  const store = CMS.getStore();
  if (Array.isArray(store.badgeCatalog) && store.badgeCatalog.length) {
    return store.badgeCatalog;
  }
  return CMS.defaultBadgeCatalog();
};

CMS.setBadgeCatalog = function (catalog) {
  const store = CMS.getStore();
  store.badgeCatalog = Array.isArray(catalog) ? catalog : [];
  CMS.setStore(store);
  CMS.bumpBadgeRevision();
  return store.badgeCatalog;
};

CMS.resetBadgeCatalog = function () {
  return CMS.setBadgeCatalog(CMS.defaultBadgeCatalog());
};

CMS.bumpBadgeRevision = function () {
  try {
    localStorage.setItem("tw_badge_rev", String(Date.now()));
  } catch (e) {}
};

CMS.getBadgeAssignments = function () {
  const store = CMS.getStore();
  return Array.isArray(store.badgeAssignments) ? store.badgeAssignments : [];
};

CMS.setBadgeAssignments = function (list) {
  const store = CMS.getStore();
  store.badgeAssignments = Array.isArray(list) ? list : [];
  CMS.setStore(store);
  CMS.bumpBadgeRevision();
  return store.badgeAssignments;
};

CMS.seedBadgeAssignments = function () {
  return [
    {
      id: "ba_demo_1",
      badgeId: "vol_become",
      userId: "usr_alex_wong",
      email: "alex.wong@email.com",
      name: "Alex Wong",
      note: "Seed volunteer badge",
      assignedAt: "2026-06-01T10:00:00.000Z",
    },
    {
      id: "ba_demo_2",
      badgeId: "donor",
      userId: "usr_alex_wong",
      email: "alex.wong@email.com",
      name: "Alex Wong",
      note: "Seed donor badge",
      assignedAt: "2026-06-15T10:00:00.000Z",
    },
    {
      id: "ba_demo_3",
      badgeId: "photo_contributor",
      userId: "usr_alex_wong",
      email: "alex.wong@email.com",
      name: "Alex Wong",
      note: "Seed photo badge",
      assignedAt: "2026-07-01T10:00:00.000Z",
    },
  ];
};

CMS.assignBadgeToUser = function (data) {
  data = data || {};
  const badgeId = String(data.badgeId || "").trim();
  const email = String(data.email || "").trim().toLowerCase();
  const userId = String(data.userId || "").trim();
  if (!badgeId || (!email && !userId)) return null;
  const list = CMS.getBadgeAssignments().slice();
  const exists = list.find(
    (a) =>
      a.badgeId === badgeId &&
      ((email && String(a.email || "").toLowerCase() === email) ||
        (userId && a.userId === userId))
  );
  if (exists) {
    exists.note = data.note != null ? String(data.note) : exists.note;
    exists.name = data.name || exists.name;
    exists.email = email || exists.email;
    exists.userId = userId || exists.userId;
    CMS.setBadgeAssignments(list);
    return exists;
  }
  const entry = {
    id: data.id || "ba_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    badgeId: badgeId,
    userId: userId,
    email: email,
    name: (data.name || "").trim(),
    note: (data.note || "").trim(),
    assignedAt: new Date().toISOString(),
  };
  list.unshift(entry);
  CMS.setBadgeAssignments(list);
  return entry;
};

CMS.unassignBadge = function (assignmentId) {
  const list = CMS.getBadgeAssignments().filter((a) => a.id !== assignmentId);
  CMS.setBadgeAssignments(list);
  return list;
};

/** Badge IDs assigned to a member (by email and/or user id). */
CMS.getAssignedBadgeIdsForUser = function (email, userId) {
  const em = String(email || "").trim().toLowerCase();
  const uid = String(userId || "").trim();
  return CMS.getBadgeAssignments()
    .filter(
      (a) =>
        (em && String(a.email || "").toLowerCase() === em) ||
        (uid && a.userId === uid)
    )
    .map((a) => a.badgeId);
};

/** Flat badge options for CMS selects */
CMS.listCatalogBadges = function (catalog) {
  catalog = catalog || CMS.getBadgeCatalog();
  const out = [];
  (catalog || []).forEach((cat) => {
    (cat.series || []).forEach((series) => {
      (series.badges || []).forEach((b) => {
        out.push({
          id: b.id,
          name: b.name,
          nameZh: b.nameZh,
          emoji: b.emoji,
          category: cat.name,
          series: series.name,
          criteriaType: series.criteriaType,
        });
      });
    });
  });
  return out;
};

CMS.seedBanners = function () {
  return [
    {
      id: "bn_app",
      published: true,
      order: 0,
      showStores: true,
      showDevice: true,
      badge: "Hong Kong hiking app",
      badgeZh: "香港行山 App",
      seo: "Hong Kong hiking · GPS tracking · trail planning · incident report · offline maps · group hike",
      seoZh: "香港行山 · GPS 追蹤 · 路線規劃 · 事故舉報 · 離線地圖 · 聯誼行山",
      title: "Get the TrailWatch app",
      titleZh: "下載 TrailWatch App",
      body: "Plan on the web. Track on your phone.",
      bodyZh: "網頁規劃路線，手機追蹤行程。",
      image: "assets/brand/homepage-hero.jpeg",
      deviceImage: "assets/brand/device.webp",
      ctaLabel: "Get the app",
      ctaLabelZh: "下載 App",
      ctaHref: "get-app.html",
      ctaHrefZh: "get-app.html",
      cta2Label: "Explore Trails",
      cta2LabelZh: "探索路線",
      cta2Href: "explore.html",
      cta2HrefZh: "explore.html",
      appStoreUrl: "https://itunes.apple.com/hk/app/trailwatch/id791098937",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.computancy.countrypark",
    },
    {
      id: "bn_routes",
      published: true,
      order: 1,
      showStores: false,
      showDevice: false,
      badge: "Recommended routes",
      badgeZh: "推薦路線",
      seo: "Hong Kong country parks · trail exploration · Dragon's Back · Sai Kung · Lantau",
      seoZh: "香港郊野公園 · 路線探索 · 龍脊 · 西貢 · 大嶼山",
      title: "Explore trails",
      titleZh: "探索路線",
      body: "Staff-picked walks across Hong Kong country parks.",
      bodyZh: "香港郊野公園的編輯精選路線。",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=80",
      deviceImage: "",
      ctaLabel: "Recommended routes",
      ctaLabelZh: "推薦路線",
      ctaHref: "explore.html",
      ctaHrefZh: "explore.html",
      cta2Label: "Plan a route",
      cta2LabelZh: "規劃路線",
      cta2Href: "plan.html",
      cta2HrefZh: "plan.html",
      appStoreUrl: "",
      playStoreUrl: "",
    },
    {
      id: "bn_community",
      published: true,
      order: 2,
      showStores: false,
      showDevice: false,
      badge: "Care for Nature",
      badgeZh: "關懷自然",
      seo: "Incident report · photo gallery · group hike · hiking insights · TrailWatch Premium",
      seoZh: "事故舉報 · 相片相簿 · 聯誼行山 · 行山洞察 · TrailWatch Premium",
      title: "Report an incident",
      titleZh: "舉報事故",
      body: "Help keep country parks safe for everyone.",
      bodyZh: "協助守護郊野公園，讓大家安心行山。",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400&q=80",
      deviceImage: "",
      ctaLabel: "Report an incident",
      ctaLabelZh: "舉報事故",
      ctaHref: "reports.html",
      ctaHrefZh: "reports.html",
      cta2Label: "Upgrade to Premium",
      cta2LabelZh: "升級 Premium",
      cta2Href: "get-app.html#premium",
      cta2HrefZh: "get-app.html#premium",
      appStoreUrl: "",
      playStoreUrl: "",
    },
  ];
};

CMS.seedPremiumFeatures = function () {
  return [
    {
      id: "pf_insights",
      order: 0,
      icon: "insights",
      title: "Premium insights",
      titleZh: "Premium 洞察",
      body: "See pace trends, activity charts, elevation over time, and which parts of Hong Kong you explore most.",
      bodyZh: "查看配速趨勢、活動圖表、爬升變化，以及你最常探索的香港地區。",
      image: "assets/brand/homepage-hero.jpeg",
    },
    {
      id: "pf_offline",
      order: 1,
      icon: "download",
      title: "Offline maps",
      titleZh: "離線地圖",
      body: "Download map tiles before you head out — stay on track when signal drops on remote trails.",
      bodyZh: "出發前下載地圖瓦片——在偏遠路段訊號弱時仍可導航。",
      image: "assets/brand/img-hiking.jpg",
    },
    {
      id: "pf_footprint",
      order: 2,
      icon: "hikes",
      title: "Footprint map",
      titleZh: "足跡地圖",
      body: "Visualise every route you have logged on one map and spot gaps in your countryside coverage.",
      bodyZh: "在一張地圖上查看所有記錄路線，發現尚未探索的郊野。",
      image: "assets/brand/img-route.webp",
    },
    {
      id: "pf_groups",
      order: 3,
      icon: "groupHikes",
      title: "Private group hikes",
      titleZh: "私人聯誼行山",
      body: "Host invite-only hikes for friends and club members — Premium is required to organise.",
      bodyZh: "為朋友或會員舉辦邀請制行山——舉辦聯誼需 Premium。",
      image: "assets/brand/homepage-hero.jpeg",
    },
    {
      id: "pf_live",
      order: 4,
      icon: "live",
      title: "Real-time location",
      titleZh: "即時位置",
      body: "Share live progress with friends or family on longer routes and remote sections.",
      bodyZh: "在長途或偏遠路段與亲友分享即時進度。",
      image: "assets/brand/img-hiking.jpg",
    },
    {
      id: "pf_offtrack",
      order: 5,
      icon: "hikes",
      title: "Off-track alert",
      titleZh: "偏離路線提示",
      body: "Get warned when you leave your planned route — useful in fog, dense tree cover, or unfamiliar trails.",
      bodyZh: "離開規劃路線時發出警告——霧天、密林或不熟悉路段特別有用。",
      image: "assets/brand/homepage-hero.jpeg",
    },
    {
      id: "pf_badges",
      order: 6,
      icon: "badges",
      title: "Physical badge awards",
      titleZh: "實體徽章獎賞",
      body: "Earn top hiking and environmental badges — Premium members can qualify for physical awards.",
      bodyZh: "解鎖頂級行山及環保徽章——Premium 會員可獲實體獎賞資格。",
      image: "assets/brand/img-route.webp",
    },
  ];
};

CMS.seedMembers = function () {
  return [
    {
      id: "mem_demo_1",
      name: "Alex Chan",
      email: "alex@example.com",
      phone: "+852 9123 4567",
      newsletter: true,
      status: "approved",
      note: "",
      createdAt: "2026-06-01T10:00:00.000Z",
    },
    {
      id: "mem_demo_2",
      name: "Mei Wong",
      email: "mei.wong@example.com",
      phone: "",
      newsletter: false,
      status: "pending",
      note: "",
      createdAt: "2026-07-10T08:30:00.000Z",
    },
  ];
};

/** App user accounts (distinct from membership registration queue) */
CMS.seedUsers = function () {
  return [
    {
      id: "usr_1001",
      name: "Alex Chan",
      email: "alex@example.com",
      facebookId: "fb_88291001",
      loginMethod: "facebook",
      premium: true,
      premiumStart: "2026-01-01",
      premiumEnd: "2026-12-31",
      hasGps: true,
      trailFeedEditor: false,
      canHostPublicGroups: false,
      note: "",
      createdAt: "2025-11-02T10:00:00.000Z",
      subscriptionHistory: [{ start: "2025-01-01", end: "2025-12-31", note: "Previous year" }],
      friendIds: ["usr_1003", "usr_1006", "friend_elena"],
      followerIds: ["usr_1002", "usr_1005", "friend_marcus"],
    },
    {
      id: "usr_1002",
      name: "Mei Wong",
      email: "mei.wong@example.com",
      facebookId: "",
      loginMethod: "email",
      premium: false,
      premiumStart: "",
      premiumEnd: "",
      hasGps: true,
      trailFeedEditor: false,
      note: "",
      createdAt: "2026-02-14T08:30:00.000Z",
      friendIds: ["usr_1001", "friend_sarah"],
      followerIds: ["usr_1005"],
    },
    {
      id: "usr_1003",
      name: "Jamie Lau",
      email: "jamie@example.com",
      facebookId: "fb_44100233",
      loginMethod: "facebook",
      premium: true,
      premiumStart: "2026-06-01",
      premiumEnd: "2026-08-31",
      hasGps: true,
      trailFeedEditor: true,
      canHostPublicGroups: true,
      note: "Trail feed editor · Phase II public group host",
      createdAt: "2025-08-20T12:00:00.000Z",
      subscriptionHistory: [
        { start: "2025-06-01", end: "2025-08-31", note: "Trial / short plan" },
        { start: "2025-09-01", end: "2026-05-31", note: "Renewal before current" },
      ],
      friendIds: ["usr_1001", "usr_alex_wong", "friend_marcus"],
      followerIds: ["usr_1001", "usr_1006", "friend_elena", "friend_sarah"],
    },
    {
      id: "usr_1004",
      name: "Chris Ng",
      email: "chris@example.com",
      facebookId: "",
      loginMethod: "apple",
      premium: true,
      premiumStart: "2025-09-01",
      premiumEnd: "2026-02-28",
      hasGps: false,
      trailFeedEditor: false,
      note: "Premium expired Feb 2026",
      createdAt: "2025-09-01T09:00:00.000Z",
      subscriptionHistory: [{ start: "2024-09-01", end: "2025-08-31", note: "First paid year" }],
      friendIds: ["usr_1006"],
      followerIds: ["usr_1002"],
    },
    {
      id: "usr_1005",
      name: "Pat Ho",
      email: "pat.ho@example.com",
      facebookId: "fb_99001122",
      loginMethod: "google",
      premium: false,
      premiumStart: "",
      premiumEnd: "",
      hasGps: true,
      trailFeedEditor: false,
      note: "",
      createdAt: "2026-05-18T16:45:00.000Z",
    },
    {
      id: "usr_1006",
      name: "Sam Cheung",
      email: "sam.cheung@example.com",
      facebookId: "",
      loginMethod: "email",
      premium: true,
      premiumStart: "2026-07-01",
      premiumEnd: "2027-06-30",
      hasGps: true,
      trailFeedEditor: false,
      note: "Annual plan",
      createdAt: "2026-07-01T07:20:00.000Z",
    },
    {
      id: "usr_1007",
      name: "Taylor Ip",
      email: "taylor.ip@example.com",
      facebookId: "fb_55667788",
      loginMethod: "facebook",
      premium: false,
      premiumStart: "2025-01-01",
      premiumEnd: "2025-06-30",
      hasGps: true,
      trailFeedEditor: false,
      note: "Duplicate risk with usr_1008",
      createdAt: "2024-12-10T11:00:00.000Z",
    },
    {
      id: "usr_1008",
      name: "Taylor Ip (FB)",
      email: "taylor.fb@example.com",
      facebookId: "fb_55667788",
      loginMethod: "facebook",
      premium: false,
      premiumStart: "",
      premiumEnd: "",
      hasGps: false,
      trailFeedEditor: false,
      note: "Likely duplicate of usr_1007",
      createdAt: "2025-03-22T14:10:00.000Z",
    },
    {
      id: "usr_clau",
      name: "clau",
      email: "clau@example.com",
      facebookId: "",
      loginMethod: "email",
      premium: true,
      premiumStart: "2026-01-01",
      premiumEnd: "2027-12-31",
      hasGps: true,
      trailFeedEditor: false,
      canHostPublicGroups: false,
      note: "Demo tester account — Premium for private group hikes",
      createdAt: "2026-08-01T00:00:00.000Z",
    },
    {
      id: "usr_alex_wong",
      name: "Alex Wong",
      email: "alex.wong@email.com",
      facebookId: "",
      loginMethod: "email",
      premium: true,
      premiumStart: "2026-01-01",
      premiumEnd: "2027-12-31",
      hasGps: true,
      trailFeedEditor: false,
      canHostPublicGroups: false,
      note: "Website demo profile — Premium through Dec 2027",
      createdAt: "2017-01-01T00:00:00.000Z",
      subscriptionHistory: [
        { start: "2024-01-01", end: "2024-12-31", note: "2024 annual" },
        { start: "2025-01-01", end: "2025-12-31", note: "2025 annual" },
      ],
      friendIds: ["usr_1001", "usr_1003", "friend_elena", "friend_marcus", "friend_sarah"],
      followerIds: ["usr_1002", "usr_1005", "usr_1006", "friend_elena"],
      likedPosts: [
        { id: "feed_cms_1", title: "Welcome to the TrailWatch feed" },
        { id: "promo_mytree", title: "Plant a Tree challenge — August" },
      ],
      comments: [
        {
          postId: "feed_cms_1",
          postTitle: "Welcome to the TrailWatch feed",
          text: "Great to see stewardship tips here!",
          at: "2026-07-02T08:00:00.000Z",
        },
      ],
    },
  ];
};

CMS.addUser = function (data) {
  const store = CMS.getStore();
  const email = String((data && data.email) || "").trim().toLowerCase();
  if (!email) return null;
  const existing = (store.users || []).find((u) => String(u.email || "").toLowerCase() === email);
  if (existing) return existing;
  const id = "usr_" + Date.now();
  const premium = !!(data && data.premium);
  const user = {
    id: id,
    name: ((data && data.name) || email.split("@")[0] || "Member").trim(),
    email: email,
    facebookId: (data && data.facebookId) || "",
    loginMethod: (data && data.loginMethod) || "email",
    premium: premium,
    premiumStart: (data && data.premiumStart) || (premium ? new Date().toISOString().slice(0, 10) : ""),
    premiumEnd: (data && data.premiumEnd) || (premium ? "2027-12-31" : ""),
    hasGps: data && "hasGps" in data ? !!data.hasGps : true,
    trailFeedEditor: !!(data && data.trailFeedEditor),
    canHostPublicGroups: !!(data && data.canHostPublicGroups),
    note: (data && data.note) || "",
    createdAt: new Date().toISOString(),
  };
  store.users = store.users || [];
  store.users.push(user);
  CMS.setStore(store);
  return user;
};

CMS.isUserPremiumNow = function (u, onDate) {
  if (!u || !u.premium) return false;
  const d = onDate ? new Date(onDate) : new Date();
  const day = d.toISOString().slice(0, 10);
  const start = u.premiumStart || "";
  const end = u.premiumEnd || "";
  if (start && day < start) return false;
  if (end && day > end) return false;
  return true;
};

CMS.userPremiumOverlaps = function (u, from, to) {
  if (!u) return false;
  const start = u.premiumStart || "";
  const end = u.premiumEnd || "9999-12-31";
  if (!start && !u.premium) return false;
  if (!start && u.premium) return true;
  const rangeStart = from || "0000-01-01";
  const rangeEnd = to || "9999-12-31";
  return start <= rangeEnd && end >= rangeStart;
};

CMS.loginMethodLabel = function (id) {
  const m = (CMS.LOGIN_METHODS || []).find((x) => x.id === id);
  return m ? m.label : id || "—";
};

CMS.exportUsersGps = function (userIds, format) {
  const store = CMS.getStore();
  const ids = userIds || [];
  const users = (store.users || []).filter((u) => ids.indexOf(u.id) >= 0);
  const tracks = users.map((u, i) => {
    const baseLat = 22.25 + (i % 5) * 0.02;
    const baseLng = 114.1 + (i % 4) * 0.03;
    const points = [];
    for (let p = 0; p < 8; p++) {
      points.push({
        lat: +(baseLat + p * 0.004).toFixed(5),
        lng: +(baseLng + p * 0.003).toFixed(5),
        t: new Date(Date.now() - (8 - p) * 600000).toISOString(),
      });
    }
    return {
      userId: u.id,
      name: u.name,
      email: u.email,
      hasGps: !!u.hasGps,
      summary: {
        trails: 2 + (i % 3),
        distanceKm: +(4.2 + i * 1.7).toFixed(1),
        durationMin: 45 + i * 12,
      },
      sampleTrack: u.hasGps ? points : [],
    };
  });
  const payload = {
    exportedAt: new Date().toISOString(),
    source: "TrailWatch CMS demo",
    userCount: tracks.length,
    tracks: tracks,
  };
  if (format === "csv") {
    const rows = ["userId,name,email,hasGps,trails,distanceKm,durationMin"];
    tracks.forEach((t) => {
      rows.push(
        [
          t.userId,
          JSON.stringify(t.name || ""),
          t.email || "",
          t.hasGps ? "yes" : "no",
          t.summary.trails,
          t.summary.distanceKm,
          t.summary.durationMin,
        ].join(",")
      );
    });
    return { filename: "gps-export-" + Date.now() + ".csv", mime: "text/csv", body: rows.join("\n") };
  }
  return {
    filename: "gps-export-" + Date.now() + ".json",
    mime: "application/json",
    body: JSON.stringify(payload, null, 2),
  };
};

CMS.premiumExpiryLabel = function (u) {
  if (!u) return "—";
  const end = u.premiumEnd || "";
  if (!u.premium && !end) return "Free";
  if (!end) return CMS.isUserPremiumNow(u) ? "Premium (no end date)" : "Free";
  const now = CMS.isUserPremiumNow(u);
  if (now) return "Expires " + end;
  return "Expired " + end;
};

CMS.resolvePersonLabel = function (id) {
  if (!id) return "—";
  const u = ((CMS.getStore().users) || []).find((x) => x.id === id);
  if (u) return { id: u.id, name: u.name, email: u.email || "" };
  const f = ((window.TW && TW.demoFriends) || []).find((x) => x.id === id);
  if (f) return { id: f.id, name: f.name, email: f.email || "" };
  return { id: id, name: id, email: "" };
};

CMS.routeBelongsToUser = function (r, u) {
  if (!r || !u) return false;
  if (r.userId && r.userId === u.id) return true;
  const email = String(u.email || "").toLowerCase();
  if (email && String(r.email || r.organizerEmail || "").toLowerCase() === email) return true;
  const name = String(u.name || "").trim().toLowerCase();
  if (!name) return false;
  const authors = [r.author, r.user, r.name, r.organizerName]
    .map((x) => String(x || "").trim().toLowerCase())
    .filter(Boolean);
  return authors.indexOf(name) >= 0;
};

CMS.getUserRoutesAndRecords = function (userIds) {
  const ids = userIds || [];
  const users = (CMS.getStore().users || []).filter((u) => ids.indexOf(u.id) >= 0);
  const storeRoutes = CMS.getStore().userRoutes || [];
  const liveRoutes =
    window.TW && typeof TW.getUserRoutes === "function"
      ? TW.getUserRoutes()
      : window.TW && TW.LIVE_USER_ROUTES
        ? TW.LIVE_USER_ROUTES
        : [];
  const records = (window.TW && TW.records) || [];
  const hikes =
    window.TW && typeof TW.getHikes === "function" ? TW.getHikes() || [] : [];

  return users.map((u) => {
    const routes = []
      .concat(storeRoutes, liveRoutes)
      .filter((r, i, arr) => r && CMS.routeBelongsToUser(r, u) && arr.findIndex((x) => x && x.id === r.id) === i);
    const recs = []
      .concat(records, hikes)
      .filter((r, i, arr) => {
        if (!r) return false;
        const key = r.id || r.trailId || JSON.stringify(r).slice(0, 40);
        if (arr.findIndex((x) => (x.id || x.trailId || "") === key) !== i && r.id) {
          /* keep first by id when present */
        }
        return CMS.routeBelongsToUser(r, u) || String(r.user || "").toLowerCase() === String(u.name || "").toLowerCase();
      })
      .filter((r, i, arr) => {
        const key = String(r.id || r.trailId || r.title || i);
        return arr.findIndex((x) => String(x.id || x.trailId || x.title || "") === key) === i;
      });
    return {
      userId: u.id,
      name: u.name,
      email: u.email,
      premium: !!u.premium,
      premiumStart: u.premiumStart || "",
      premiumEnd: u.premiumEnd || "",
      routes: routes.map((r) => ({
        id: r.id,
        title: r.title || r.name || r.id,
        author: r.author || r.user || "",
        date: r.date || r.dateISO || "",
        distanceKm: r.distanceKm != null ? r.distanceKm : r.distance || "",
        pathPoints: (r.path && r.path.length) || 0,
        published: r.published !== false,
      })),
      records: recs.map((r) => ({
        id: r.id || r.trailId || "",
        title: r.title || r.name || r.id || "",
        date: r.date || r.dateISO || r.endedAt || "",
        distance: r.distance || r.distanceKm || "",
        duration: r.duration || r.durationClock || "",
      })),
    };
  });
};

CMS.exportUserList = function (userIds, format) {
  const store = CMS.getStore();
  let users = store.users || [];
  if (userIds && userIds.length) users = users.filter((u) => userIds.indexOf(u.id) >= 0);
  const rows = users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    loginMethod: u.loginMethod || "",
    facebookId: u.facebookId || "",
    premium: !!u.premium,
    premiumNow: CMS.isUserPremiumNow(u),
    premiumStart: u.premiumStart || "",
    premiumEnd: u.premiumEnd || "",
    premiumLabel: CMS.premiumExpiryLabel(u),
    trailFeedEditor: !!u.trailFeedEditor,
    canHostPublicGroups: !!u.canHostPublicGroups,
    hasGps: !!u.hasGps,
    note: u.note || "",
    createdAt: u.createdAt || "",
  }));
  if (format === "csv") {
    const header =
      "id,name,email,loginMethod,facebookId,premium,premiumNow,premiumStart,premiumEnd,premiumLabel,trailFeedEditor,canHostPublicGroups,hasGps,note,createdAt";
    const body = [header]
      .concat(
        rows.map((r) =>
          [
            r.id,
            JSON.stringify(r.name || ""),
            r.email,
            r.loginMethod,
            r.facebookId,
            r.premium ? "yes" : "no",
            r.premiumNow ? "yes" : "no",
            r.premiumStart,
            r.premiumEnd,
            JSON.stringify(r.premiumLabel || ""),
            r.trailFeedEditor ? "yes" : "no",
            r.canHostPublicGroups ? "yes" : "no",
            r.hasGps ? "yes" : "no",
            JSON.stringify(r.note || ""),
            r.createdAt,
          ].join(",")
        )
      )
      .join("\n");
    return { filename: "users-export-" + Date.now() + ".csv", mime: "text/csv", body: body };
  }
  return {
    filename: "users-export-" + Date.now() + ".json",
    mime: "application/json",
    body: JSON.stringify({ exportedAt: new Date().toISOString(), userCount: rows.length, users: rows }, null, 2),
  };
};

CMS.exportUsersRoutesRecords = function (userIds, format) {
  const packs = CMS.getUserRoutesAndRecords(userIds || []);
  if (format === "csv") {
    const rows = ["userId,userName,userEmail,kind,id,title,date,distance,extra"];
    packs.forEach((p) => {
      (p.routes || []).forEach((r) => {
        rows.push(
          [
            p.userId,
            JSON.stringify(p.name || ""),
            p.email || "",
            "route",
            r.id || "",
            JSON.stringify(r.title || ""),
            r.date || "",
            r.distanceKm || "",
            "pathPoints=" + (r.pathPoints || 0),
          ].join(",")
        );
      });
      (p.records || []).forEach((r) => {
        rows.push(
          [
            p.userId,
            JSON.stringify(p.name || ""),
            p.email || "",
            "record",
            r.id || "",
            JSON.stringify(r.title || ""),
            r.date || "",
            r.distance || "",
            JSON.stringify(r.duration || ""),
          ].join(",")
        );
      });
    });
    return {
      filename: "routes-records-export-" + Date.now() + ".csv",
      mime: "text/csv",
      body: rows.join("\n"),
    };
  }
  return {
    filename: "routes-records-export-" + Date.now() + ".json",
    mime: "application/json",
    body: JSON.stringify(
      { exportedAt: new Date().toISOString(), userCount: packs.length, users: packs },
      null,
      2
    ),
  };
};

CMS.allGroupHikePool = function () {
  const byId = {};
  const custom = window.TW && typeof TW.getGroupHikes === "function" ? TW.getGroupHikes() : [];
  const preview = (window.TW && TW.previewGroupHikes) || [];
  custom.concat(preview).forEach((g) => {
    if (g && g.id) byId[g.id] = g;
  });
  return Object.keys(byId).map((id) => byId[id]);
};

CMS.getUserSocialProfile = function (u) {
  if (!u) {
    return {
      canHostPublic: false,
      friends: [],
      followers: [],
      organized: [],
      joined: [],
      likedPosts: [],
      comments: [],
    };
  }
  const email = String(u.email || "").toLowerCase();
  const name = String(u.name || "").toLowerCase();
  const friendIds = u.friendIds || [];
  const followerIds = u.followerIds || [];
  const friends = friendIds.map((id) => CMS.resolvePersonLabel(id));
  const followers = followerIds.map((id) => CMS.resolvePersonLabel(id));

  const groups = CMS.allGroupHikePool();
  const organized = groups.filter((g) => {
    if (g.organizerEmail && email && String(g.organizerEmail).toLowerCase() === email) return true;
    if (g.organizerName && name && String(g.organizerName).toLowerCase() === name) return true;
    if (g.host && name && String(g.host).toLowerCase() === name) return true;
    if (u.canHostPublicGroups && String(g.visibility || "public").toLowerCase() !== "private" && g.organizerEmail === email)
      return true;
    return false;
  });
  // Demo: Jamie (public host) gets a couple of public preview hikes attributed if none match
  let organizedOut = organized.map((g) => ({
    id: g.id,
    title: g.title || g.name || g.id,
    visibility: g.visibility || g.privacy || "public",
    date: g.dateISO || g.date || "",
  }));
  if (!organizedOut.length && u.canHostPublicGroups) {
    organizedOut = groups
      .filter((g) => String(g.visibility || "public").toLowerCase() !== "private")
      .slice(0, 2)
      .map((g) => ({
        id: g.id,
        title: g.title || g.id,
        visibility: g.visibility || "public",
        date: g.dateISO || g.date || "",
        note: "Demo attribution (public organizer)",
      }));
  }

  const joined = groups
    .filter((g) => {
      if (organized.some((o) => o.id === g.id)) return false;
      if (g.joined && (name === "alex wong" || email.indexOf("alex.wong") >= 0)) return true;
      const members = g.members || g.discussion || [];
      return members.some(
        (m) =>
          (m.email && String(m.email).toLowerCase() === email) ||
          (m.name && String(m.name).toLowerCase() === name)
      );
    })
    .map((g) => ({
      id: g.id,
      title: g.title || g.name || g.id,
      visibility: g.visibility || g.privacy || "public",
      date: g.dateISO || g.date || "",
    }));

  let likedPosts = (u.likedPosts || []).slice();
  let comments = (u.comments || []).slice();
  if (!likedPosts.length) {
    const feed = (window.TW && TW.feed) || [];
    const cmsFeed = (CMS.getStore().feedPosts || []).filter((p) => p && !p.removed);
    const pool = cmsFeed
      .map((p) => ({ id: p.id, title: p.title }))
      .concat(feed.slice(0, 6).map((p) => ({ id: p.id || p.title, title: p.title || p.body || "Post" })));
    const n = (String(u.id).charCodeAt(String(u.id).length - 1) || 1) % 3;
    likedPosts = pool.slice(n, n + 2);
  }
  if (!comments.length && likedPosts.length) {
    comments = [
      {
        postId: likedPosts[0].id,
        postTitle: likedPosts[0].title,
        text: "Nice hike — thanks for sharing!",
        at: u.createdAt || new Date().toISOString(),
      },
    ];
  }

  return {
    canHostPublic: !!u.canHostPublicGroups,
    friends: friends,
    followers: followers,
    organized: organizedOut,
    joined: joined,
    likedPosts: likedPosts,
    comments: comments,
  };
};

CMS.mergeUsers = function (sourceId, targetId) {
  const store = CMS.getStore();
  const users = store.users || [];
  const srcIdx = users.findIndex((u) => u.id === sourceId);
  const tgtIdx = users.findIndex((u) => u.id === targetId);
  if (srcIdx < 0 || tgtIdx < 0 || sourceId === targetId) return null;
  const src = users[srcIdx];
  const tgt = users[tgtIdx];
  const merged = Object.assign({}, tgt, {
    email: tgt.email || src.email,
    facebookId: tgt.facebookId || src.facebookId,
    loginMethod: tgt.loginMethod || src.loginMethod,
    premium: !!(tgt.premium || src.premium),
    premiumStart: tgt.premiumStart || src.premiumStart,
    premiumEnd: tgt.premiumEnd || src.premiumEnd,
    hasGps: !!(tgt.hasGps || src.hasGps),
    trailFeedEditor: !!(tgt.trailFeedEditor || src.trailFeedEditor),
    canHostPublicGroups: !!(tgt.canHostPublicGroups || src.canHostPublicGroups),
    note: [tgt.note, src.note ? "Merged from " + src.id + ": " + src.note : "Merged from " + src.id]
      .filter(Boolean)
      .join(" · "),
  });
  if (src.premium && src.premiumEnd && (!tgt.premiumEnd || src.premiumEnd > tgt.premiumEnd)) {
    merged.premiumEnd = src.premiumEnd;
  }
  if (src.premium && src.premiumStart && (!tgt.premiumStart || src.premiumStart < tgt.premiumStart)) {
    merged.premiumStart = src.premiumStart;
  }
  store.users[tgtIdx] = merged;
  store.users.splice(srcIdx, 1);
  CMS.setStore(store);
  return merged;
};

CMS.seedDonations = function () {
  return [
    {
      id: "don_demo_1",
      name: "Anonymous",
      email: "supporter@example.com",
      amount: 200,
      frequency: "once",
      status: "thanked",
      note: "Receipt emailed",
      createdAt: "2026-07-05T14:00:00.000Z",
      source: "web",
    },
    {
      id: "don_demo_2",
      name: "Jamie Lau",
      email: "jamie@example.com",
      amount: 50,
      frequency: "monthly",
      status: "received",
      note: "",
      createdAt: "2026-07-12T09:15:00.000Z",
      source: "web",
    },
  ];
};

CMS.seedFeedback = function () {
  return [
    {
      id: "fb_demo_1",
      name: "Chris",
      email: "chris@example.com",
      subject: "Trail map suggestion",
      message: "Could you add more accessible trail filters near Tuen Mun?",
      status: "new",
      staffReply: "",
      createdAt: "2026-07-11T16:20:00.000Z",
    },
  ];
};

CMS.getStore = function () {
  try {
    const raw = localStorage.getItem(CMS.STORE_KEY);
    if (!raw) {
      const s = CMS.defaultStore();
      if (window.TW && TW.LIVE_EDITORS_CHOICE && TW.LIVE_EDITORS_CHOICE.length) {
        s.recommended = JSON.parse(JSON.stringify(TW.LIVE_EDITORS_CHOICE));
      } else if (window.TW && TW.trails) {
        s.recommended = TW.trails
          .filter((t) => t.monthly === "2026-07" || t.editorChoice)
          .slice(0, 12)
          .map((t, i) => CMS.trailToRecommended(t, i));
      }
      if (window.TW && TW.LIVE_USER_ROUTES && TW.LIVE_USER_ROUTES.length) {
        s.userRoutes = JSON.parse(JSON.stringify(TW.LIVE_USER_ROUTES));
      }
      // seed incidents from TW.reports
      if (window.TW && TW.reports) {
        s.incidents = TW.reports.map((r, i) => CMS.reportToIncident(r, i));
      }
      s.members = CMS.seedMembers();
      s.users = CMS.seedUsers();
      s.donations = CMS.seedDonations();
      s.feedback = CMS.seedFeedback();
      s.badgeCatalog = CMS.defaultBadgeCatalog();
      s.badgeAssignments = CMS.seedBadgeAssignments();
      s.admins = CMS.seedAdmins();
      s.featuredRouteIds = (s.recommended || []).slice(0, 6).map((t) => t.id);
      s.featuredArticleIds = window.TW && TW.articles ? TW.articles.slice(0, 4).map((a) => a.id) : [];
      s.appFunctions = CMS.seedAppFunctions();
      s.editorsChoiceCategories = CMS.seedEditorsChoiceCategories();
      s.incidentCategories = CMS.seedIncidentCategories();
      s.feedPosts = CMS.seedFeedPosts();
      s.groupHikeModeration = [];
      s.articleTags = CMS.seedArticleTags();
      s.articles = window.TW && TW.articles ? JSON.parse(JSON.stringify(TW.articles)) : [];
      s.transactions = CMS.seedTransactions();
      s.notifications = CMS.seedNotifications();
      s.popups = CMS.seedPopups();
      s.staticPages = CMS.seedStaticPages();
      s.coupons = CMS.seedCoupons();
      s.familyPlans = [];
      CMS.setStore(s);
      return s;
    }
    const parsed = JSON.parse(raw);
    const base = CMS.defaultStore();
    const store = Object.assign({}, base, parsed);
    store.content = Object.assign({}, base.content, parsed.content || {});
    store.content.translations = Object.assign(
      {},
      base.content.translations,
      (parsed.content && parsed.content.translations) || {}
    );
    store.content.figures = Object.assign(
      {},
      base.content.figures,
      (parsed.content && parsed.content.figures) || {}
    );
    store.content.supportOptions = Object.assign(
      {},
      base.content.supportOptions,
      (parsed.content && parsed.content.supportOptions) || {}
    );
    ["donate", "gift", "volunteer"].forEach((key) => {
      store.content.supportOptions[key] = Object.assign(
        {},
        base.content.supportOptions[key],
        (parsed.content && parsed.content.supportOptions && parsed.content.supportOptions[key]) || {}
      );
    });
    store.content.premiumSpotlight = Object.assign(
      {},
      base.content.premiumSpotlight,
      (parsed.content && parsed.content.premiumSpotlight) || {}
    );
    // migrate older stores that pre-date these collections
    let migrated = false;
    if (!Array.isArray(store.content.premiumFeatures) || !store.content.premiumFeatures.length) {
      store.content.premiumFeatures = CMS.seedPremiumFeatures ? CMS.seedPremiumFeatures() : [];
      migrated = true;
    }
    const tr = store.content.translations;
    if (tr.hero_tagline_en === "Plan trails on web. Track them on the app.") {
      tr.hero_tagline_en = base.content.translations.hero_tagline_en;
      migrated = true;
    }
    if (tr.hero_tagline_zh === "網頁規劃路線，App 追蹤行程。") {
      tr.hero_tagline_zh = base.content.translations.hero_tagline_zh;
      migrated = true;
    }
    if (!("members" in parsed)) {
      store.members = CMS.seedMembers();
      migrated = true;
    } else store.members = parsed.members || [];
    if (!("authLogs" in parsed)) {
      store.authLogs = [];
      migrated = true;
    } else store.authLogs = parsed.authLogs || [];
    // Older versions logged the typed password; strip it from saved entries.
    if (store.authLogs.some((r) => r && "password" in r)) {
      store.authLogs.forEach((r) => r && delete r.password);
      migrated = true;
    }
    if (!("familyPlans" in parsed)) {
      store.familyPlans = [];
      migrated = true;
    } else store.familyPlans = parsed.familyPlans || [];
    if (!("coupons" in parsed)) {
      store.coupons = CMS.seedCoupons();
      migrated = true;
    } else store.coupons = parsed.coupons || [];
    if (!("users" in parsed) || !(parsed.users && parsed.users.length)) {
      store.users = CMS.seedUsers();
      migrated = true;
    } else store.users = parsed.users || [];
    (store.users || []).forEach((u) => {
      if (typeof u.canHostPublicGroups !== "boolean") {
        u.canHostPublicGroups = u.id === "usr_1003";
        migrated = true;
      }
    });
    {
      const seedById = {};
      (CMS.seedUsers() || []).forEach((su) => {
        if (su && su.id) seedById[su.id] = su;
      });
      (store.users || []).forEach((u) => {
        const seed = seedById[u.id];
        if (!seed) return;
        ["friendIds", "followerIds", "subscriptionHistory", "likedPosts", "comments"].forEach((key) => {
          if ((!u[key] || !u[key].length) && seed[key] && seed[key].length) {
            u[key] = seed[key].slice();
            migrated = true;
          }
        });
      });
    }
    if (!(store.users || []).some((u) => u.id === "usr_clau" || String(u.email || "").toLowerCase() === "clau@example.com")) {
      const clau = (CMS.seedUsers() || []).find((u) => u.id === "usr_clau");
      if (clau) {
        store.users.push(clau);
        migrated = true;
      }
    }
    if (!(store.users || []).some((u) => u.id === "usr_alex_wong" || String(u.email || "").toLowerCase() === "alex.wong@email.com")) {
      const alex = (CMS.seedUsers() || []).find((u) => u.id === "usr_alex_wong");
      if (alex) {
        store.users.push(alex);
        migrated = true;
      }
    }
    const todayISO = new Date().toISOString().slice(0, 10);
    const testerEmails = ["clau@example.com", "alex.wong@email.com", "alex@example.com"];
    (store.users || []).forEach((u) => {
      const email = String(u.email || "").toLowerCase();
      const isTester = testerEmails.indexOf(email) >= 0 || u.id === "usr_clau" || u.id === "usr_alex_wong";
      if (!isTester) return;
      if (!u.premium || !u.premiumEnd || u.premiumEnd < todayISO) {
        u.premium = true;
        u.premiumStart = u.premiumStart || "2026-01-01";
        u.premiumEnd = "2027-12-31";
        migrated = true;
      }
    });
    if (!("donations" in parsed)) {
      store.donations = CMS.seedDonations();
      migrated = true;
    } else store.donations = parsed.donations || [];
    if (!("feedback" in parsed)) {
      store.feedback = CMS.seedFeedback();
      migrated = true;
    } else store.feedback = parsed.feedback || [];
    if (!Array.isArray(store.featuredGalleryIds)) {
      store.featuredGalleryIds = [];
      migrated = true;
    }
    if (!Array.isArray(store.activityTags) || !store.activityTags.length) {
      store.activityTags = CMS.defaultActivityTags();
      migrated = true;
    }
    if (!Array.isArray(store.badgeCatalog) || !store.badgeCatalog.length) {
      store.badgeCatalog = CMS.defaultBadgeCatalog();
      migrated = true;
    }
    if (!Array.isArray(store.badgeAssignments)) {
      store.badgeAssignments = CMS.seedBadgeAssignments();
      migrated = true;
    } else if (!store.badgeAssignments.length && !("badgeAssignments" in parsed)) {
      store.badgeAssignments = CMS.seedBadgeAssignments();
      migrated = true;
    }
    if (!Array.isArray(store.banners) || !store.banners.length) {
      store.banners = CMS.seedBanners();
      migrated = true;
    } else if (store.banners.some((b) => b && (b.seo || b.badge))) {
      const fresh = CMS.seedBanners();
      store.banners = store.banners.slice(0, 3).map((b, i) => {
        const f = fresh[i] || {};
        return Object.assign({}, b, {
          title: f.title || b.title,
          titleZh: f.titleZh || b.titleZh,
          body: f.body || b.body,
          bodyZh: f.bodyZh || b.bodyZh,
          badge: "",
          badgeZh: "",
          seo: "",
          seoZh: "",
          cta2Label: "",
          cta2LabelZh: "",
          cta2Href: "",
        });
      });
      migrated = true;
    }
    if (!Array.isArray(store.userRoutes)) {
      store.userRoutes = window.TW && TW.LIVE_USER_ROUTES ? JSON.parse(JSON.stringify(TW.LIVE_USER_ROUTES)) : [];
      migrated = true;
    } else if (
      !store.userRoutes.length &&
      window.TW &&
      TW.LIVE_USER_ROUTES &&
      TW.LIVE_USER_ROUTES.length
    ) {
      store.userRoutes = JSON.parse(JSON.stringify(TW.LIVE_USER_ROUTES));
      migrated = true;
    } else if (
      window.TW &&
      TW.LIVE_USER_ROUTES &&
      TW.LIVE_USER_ROUTES.length &&
      ((!(store.userRoutes[0] || {}).tags && !!TW.LIVE_USER_ROUTES[0].tags) ||
        Number((store.userRoutes.find((x) => x && x.id === "ur_1122707") || {}).elevMax) !==
          Number((TW.LIVE_USER_ROUTES.find((x) => x && x.id === "ur_1122707") || {}).elevMax))
    ) {
      const live = JSON.parse(JSON.stringify(TW.LIVE_USER_ROUTES));
      const liveIds = {};
      live.forEach((r) => {
        liveIds[r.id] = true;
      });
      const extra = (store.userRoutes || []).filter((r) => r && !liveIds[r.id] && String(r.id || "").indexOf("ur_") !== 0);
      store.userRoutes = live.concat(extra);
      migrated = true;
    }
    if (
      window.TW &&
      TW.LIVE_EDITORS_CHOICE &&
      TW.LIVE_EDITORS_CHOICE.length &&
      (!(store.recommended || []).some((r) => r && r.sourceId === 278107) ||
        !(store.recommended || []).some((r) => r && r.sourceId === 279438 && Array.isArray(r.elevProfile) && r.elevProfile.length))
    ) {
      const live = JSON.parse(JSON.stringify(TW.LIVE_EDITORS_CHOICE));
      const extra = (store.recommended || []).filter((r) => r && String(r.id || "").indexOf("rec_") !== 0);
      store.recommended = live.concat(extra);
      if (!(store.featuredRouteIds || []).length) {
        store.featuredRouteIds = live.slice(0, 6).map((t) => t.id);
      }
      migrated = true;
    }
    const ensureArr = (key, seedFn) => {
      if (!Array.isArray(store[key]) || (!store[key].length && typeof seedFn === "function")) {
        store[key] = typeof seedFn === "function" ? seedFn() : [];
        migrated = true;
      }
    };
    ensureArr("admins", CMS.seedAdmins);
    if (!Array.isArray(store.featuredRouteIds)) {
      store.featuredRouteIds = (window.TW && TW.trails ? TW.trails.slice(0, 6).map((t) => t.id) : []);
      migrated = true;
    }
    if (!Array.isArray(store.featuredArticleIds)) {
      store.featuredArticleIds = (window.TW && TW.articles ? TW.articles.slice(0, 4).map((a) => a.id) : []);
      migrated = true;
    }
    ensureArr("appFunctions", CMS.seedAppFunctions);
    ensureArr("editorsChoiceCategories", CMS.seedEditorsChoiceCategories);
    ensureArr("incidentCategories", CMS.seedIncidentCategories);
    ensureArr("feedPosts", CMS.seedFeedPosts);
    {
      const seededAds = (CMS.seedFeedPosts() || []).filter(
        (p) => p && (p.kind === "native_ad" || p.kind === "ad")
      );
      if (seededAds.length) {
        const byId = {};
        (store.feedPosts || []).forEach((p) => {
          if (p && p.id) byId[p.id] = p;
        });
        let feedMigrated = false;
        seededAds.forEach((ad) => {
          if (!byId[ad.id]) {
            byId[ad.id] = ad;
            feedMigrated = true;
          }
        });
        if (feedMigrated) {
          store.feedPosts = Object.keys(byId).map((k) => byId[k]);
          migrated = true;
        }
      }
      let announceMig = false;
      store.feedPosts = (store.feedPosts || []).map((p) => {
        if (!p || p.kind === "native_ad" || p.kind === "ad" || p.type === "native_ad") return p;
        if (p.source !== "cms" && p.kind !== "announcement") return p;
        const next = Object.assign({}, p, {
          kind: "announcement",
          type: "announcement",
          channel: "official",
          official: true,
          user: "TrailWatch",
          tag: p.tag || "Announcement",
          tagZh: p.tagZh || "公告",
          avatar: p.avatar || "assets/brand/icon.svg",
        });
        if (
          next.user !== p.user ||
          next.tag !== p.tag ||
          next.avatar !== p.avatar ||
          next.channel !== p.channel ||
          !p.official
        ) {
          announceMig = true;
        }
        return next;
      });
      if (announceMig) migrated = true;
    }
    if (!Array.isArray(store.feedPinIds)) {
      store.feedPinIds = [];
      migrated = true;
    }
    if (!Array.isArray(store.feedUnpinIds)) {
      store.feedUnpinIds = [];
      migrated = true;
    }
    if (!Array.isArray(store.feedPinOrder)) {
      store.feedPinOrder = [];
      migrated = true;
    }
    if (!store.feedHidden || typeof store.feedHidden !== "object") {
      store.feedHidden = {};
      migrated = true;
    }
    if (!Array.isArray(store.communityFeedPosts)) {
      store.communityFeedPosts = [];
      migrated = true;
    }
    if (!Array.isArray(store.userInboxNotifications)) {
      store.userInboxNotifications = [];
      migrated = true;
    }
    if (!Array.isArray(store.groupHikeModeration)) {
      store.groupHikeModeration = [];
      migrated = true;
    }
    if (!Array.isArray(store.fieldRouteJobs)) {
      store.fieldRouteJobs = [];
      migrated = true;
    }
    if (!Array.isArray(store.planShares) || !store.planShares.length) {
      store.planShares = CMS.seedPlanShares();
      migrated = true;
    } else {
      const seedPs = CMS.seedPlanShares();
      const byId = {};
      (store.planShares || []).forEach((p) => {
        if (p && p.id) byId[p.id] = p;
      });
      let psMig = false;
      seedPs.forEach((p) => {
        if (!byId[p.id]) {
          byId[p.id] = p;
          psMig = true;
        }
      });
      if (psMig) {
        store.planShares = Object.keys(byId).map((k) => byId[k]);
        migrated = true;
      }
    }
    if (!Array.isArray(store.officialGroupHikes) || !store.officialGroupHikes.length) {
      store.officialGroupHikes = CMS.seedOfficialGroupHikes();
      migrated = true;
    } else {
      const seedOff = CMS.seedOfficialGroupHikes();
      const byId = {};
      (store.officialGroupHikes || []).forEach((g) => {
        if (g && g.id) byId[g.id] = g;
      });
      let offMig = false;
      seedOff.forEach((g) => {
        if (!byId[g.id]) {
          byId[g.id] = g;
          offMig = true;
        }
      });
      if (offMig) {
        store.officialGroupHikes = Object.keys(byId).map((k) => byId[k]);
        migrated = true;
      }
    }
    ensureArr("articleTags", CMS.seedArticleTags);
    if (!Array.isArray(store.articles) || !store.articles.length) {
      store.articles = window.TW && TW.articles ? JSON.parse(JSON.stringify(TW.articles)) : [];
      migrated = true;
    }
    ensureArr("transactions", CMS.seedTransactions);
    {
      // Merge legacy donations inbox into the unified transaction log (once per donation id).
      const txns = (store.transactions || []).slice();
      const byDonationId = {};
      txns.forEach((t) => {
        const did = t && t.details && t.details.donationId;
        if (did) byDonationId[did] = true;
        if (t && t.id && String(t.id).indexOf("txn_don_") === 0) byDonationId[String(t.id).replace(/^txn_/, "")] = true;
      });
      let donMig = false;
      (store.donations || []).forEach((d) => {
        if (!d || !d.id || byDonationId[d.id]) return;
        const txn = {
          id: "txn_" + d.id,
          type: "donation",
          userId: d.userId || "",
          email: d.email || "",
          name: d.name || "Anonymous",
          amount: d.amount || 0,
          currency: "HKD",
          method: d.paymentMethod || d.method || "card",
          status: d.status === "thanked" || d.status === "confirmed" ? "confirmed" : "paid",
          createdAt: d.createdAt || new Date().toISOString(),
          details: {
            frequency: d.frequency || "once",
            source: d.source || "web",
            donationId: d.id,
            note: d.note || "",
          },
        };
        Object.assign(
          txn,
          CMS.queueBrevoTransactionEmail
            ? CMS.queueBrevoTransactionEmail(txn, "donation_thank_you")
            : { emailProvider: "brevo", emailStatus: "sent", emailTemplate: "donation_thank_you" }
        );
        txns.unshift(txn);
        byDonationId[d.id] = true;
        donMig = true;
      });
      if (donMig) {
        store.transactions = txns;
        migrated = true;
      }
    }
    ensureArr("notifications", CMS.seedNotifications);
    ensureArr("popups", CMS.seedPopups);
    if (!store.staticPages || typeof store.staticPages !== "object") {
      store.staticPages = CMS.seedStaticPages();
      migrated = true;
    } else {
      const pageSeed = CMS.seedStaticPages();
      store.staticPages = Object.assign({}, pageSeed, store.staticPages);
      ["termsHtmlEn", "termsHtmlZh", "privacyHtmlEn", "privacyHtmlZh"].forEach((k) => {
        const text = String(store.staticPages[k] || "")
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        if (text.length < 40 && pageSeed[k] && String(pageSeed[k]).length > 40) {
          store.staticPages[k] = pageSeed[k];
          migrated = true;
        }
      });
      if (Array.isArray(store.staticPages.faqItems) && !store.staticPages.faqItems.length) {
        store.staticPages.faqItems = null;
        migrated = true;
      }
    }
    // Refresh community incident seed from live TW.reports (keep non-seed user submissions)
    if (window.TW && TW.reports && TW.reports.length) {
      const seeded = TW.reports.map((r, i) => CMS.reportToIncident(r, i));
      const hasLive = (store.incidents || []).some((i) => i && i.sourceId === 7976);
      const existing = store.incidents || [];
      if (!hasLive && seeded.some((i) => i.sourceId === 7976)) {
        const keep = existing.filter((i) => {
          if (!i) return false;
          const id = String(i.id || "");
          if (i.sourceId) return false;
          if (id.indexOf("ir_") === 0 || id.indexOf("rep_") === 0) return false;
          return true;
        });
        store.incidents = seeded.concat(keep);
        migrated = true;
      } else {
        const byId = {};
        existing.forEach((inc) => {
          byId[inc.id] = inc;
        });
        let incidentMigrated = false;
        seeded.forEach((inc) => {
          if (!byId[inc.id]) {
            byId[inc.id] = inc;
            incidentMigrated = true;
          } else {
            const cur = byId[inc.id];
            // Only refresh when the seed has something to add; otherwise every read would save again.
            const noPhotos = !cur.photos || !cur.photos.length;
            const seedHasPhotos = !!(inc.photos && inc.photos.length);
            if (inc.sourceId && ((!cur.desc && inc.desc) || (noPhotos && seedHasPhotos) || cur.status !== inc.status)) {
              byId[inc.id] = Object.assign({}, cur, inc, {
                staffNote: cur.staffNote || inc.staffNote,
                staffNoteZh: cur.staffNoteZh || inc.staffNoteZh,
              });
              incidentMigrated = true;
            } else if (!cur.reporter && inc.reporter) {
              cur.reporter = inc.reporter;
              cur.reporterZh = inc.reporterZh;
              incidentMigrated = true;
            }
          }
        });
        if (incidentMigrated || existing.length < seeded.length) {
          store.incidents = Object.keys(byId).map((k) => byId[k]);
          migrated = true;
        }
      }
    }
    if (migrated) CMS.setStore(store);
    return store;
  } catch (e) {
    return CMS.defaultStore();
  }
};

CMS.MY_REPORTS_KEY = "tw_my_reports";

CMS.getMyReportIds = function () {
  try {
    return JSON.parse(localStorage.getItem(CMS.MY_REPORTS_KEY) || "[]");
  } catch (e) {
    return [];
  }
};

CMS.rememberMyReport = function (id) {
  const ids = CMS.getMyReportIds();
  if (ids.indexOf(id) < 0) {
    ids.unshift(id);
    localStorage.setItem(CMS.MY_REPORTS_KEY, JSON.stringify(ids.slice(0, 50)));
  }
};

/** Public users submit an incident for staff review */
CMS.submitIncident = function (data) {
  const store = CMS.getStore();
  const id =
    data.id ||
    "inc_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const entry = {
    id: id,
    title: data.title || "Untitled report",
    titleZh: data.titleZh || data.title || "",
    desc: data.desc || "",
    descZh: data.descZh || "",
    category: data.category || "waste",
    date: data.date || new Date().toLocaleDateString("en-GB"),
    coords: data.coords || "",
    lat: data.lat || 22.32,
    lng: data.lng || 114.17,
    image:
      data.image ||
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80",
    reporter: data.reporter || "",
    reporterZh: data.reporterZh || data.reporter || "",
    status: "received",
    published: data.published !== false,
    staffNote: "",
    staffNoteZh: "",
    updatedAt: new Date().toISOString(),
  };
  store.incidents.unshift(entry);
  CMS.setStore(store);
  CMS.rememberMyReport(id);
  return entry;
};

CMS.submitMember = function (data) {
  const store = CMS.getStore();
  const id =
    data.id ||
    "mem_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const firstName = (data.firstName || "").trim();
  const lastName = (data.lastName || "").trim();
  const name =
    (data.name || "").trim() ||
    [firstName, lastName].filter(Boolean).join(" ");
  const email = (data.email || "").trim().toLowerCase();
  const entry = {
    id: id,
    firstName: firstName,
    lastName: lastName,
    name: name,
    email: email,
    phone: (data.phone || "").trim(),
    newsletter: data.newsletter !== false,
    status: "approved",
    note: "",
    createdAt: new Date().toISOString(),
  };
  store.members = store.members || [];
  store.members.unshift(entry);
  CMS.setStore(store);
  // Sign-up is live immediately — also ensure an app user account exists.
  if (email && typeof CMS.addUser === "function") {
    CMS.addUser({
      name: name,
      email: email,
      loginMethod: "email",
      note: "Auto-approved sign-up",
    });
  }
  return entry;
};

/** Demo log of member logins and forgot-password requests (never includes the password). */
CMS.recordAuthEvent = function (data) {
  const store = CMS.getStore();
  const id = "auth_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const entry = {
    id: id,
    type: data.type === "forgot" ? "forgot" : "login",
    email: (data.email || "").trim().toLowerCase(),
    name: (data.name || "").trim(),
    source: data.source === "app" ? "app" : "website",
    createdAt: new Date().toISOString(),
  };
  store.authLogs = store.authLogs || [];
  store.authLogs.unshift(entry);
  store.authLogs = store.authLogs.slice(0, 200);
  CMS.setStore(store);
  return entry;
};

CMS.premiumPlan = function (id) {
  return (CMS.PREMIUM_PLANS && CMS.PREMIUM_PLANS[id]) || CMS.PREMIUM_PLANS.individual;
};

CMS.seedCoupons = function () {
  const start = CMS._isoToday ? CMS._isoToday() : new Date().toISOString().slice(0, 10);
  return [
    {
      id: "cpn_demo_trial",
      code: "FREEMONTH",
      label: "Free trial — +1 month",
      labelZh: "免費試用 — 多 1 個月",
      validFrom: start,
      validTo: "2027-12-31",
      maxRedemptions: 100,
      extraMonths: 1,
      active: true,
      note: "Demo coupon: adds 1 free month (trial or on top of a paid year).",
      redemptions: [],
      createdAt: new Date().toISOString(),
    },
  ];
};

CMS._isoToday = function () {
  return new Date().toISOString().slice(0, 10);
};

CMS._addDaysISO = function (iso, days) {
  const d = new Date((iso || CMS._isoToday()) + "T12:00:00");
  d.setDate(d.getDate() + (days || 0));
  return d.toISOString().slice(0, 10);
};

CMS._addMonthsISO = function (iso, months) {
  const d = new Date((iso || CMS._isoToday()) + "T12:00:00");
  const m = Math.max(0, Math.floor(+months || 0));
  d.setMonth(d.getMonth() + m);
  return d.toISOString().slice(0, 10);
};

CMS._normEmail = function (email) {
  return String(email || "")
    .trim()
    .toLowerCase();
};

CMS.ensureUserPremium = function (email, name, opts) {
  opts = opts || {};
  const store = CMS.getStore();
  const e = CMS._normEmail(email);
  if (!e) return null;
  let user = (store.users || []).find((u) => CMS._normEmail(u.email) === e);
  const start = opts.start || CMS._isoToday();
  const end = opts.end || CMS._addDaysISO(start, 365);
  if (!user) {
    user = CMS.addUser({
      name: name || e.split("@")[0],
      email: e,
      premium: true,
      premiumStart: start,
      premiumEnd: end,
      loginMethod: "email",
      note: opts.note || "",
    });
    return user;
  }
  user.premium = true;
  user.premiumStart = start;
  user.premiumEnd = end;
  if (name && !user.name) user.name = name;
  if (opts.note) user.note = ((user.note || "") + " · " + opts.note).replace(/^ · /, "");
  CMS.setStore(store);
  return user;
};

CMS.clearUserPremiumIfFamilyOnly = function (email) {
  const e = CMS._normEmail(email);
  if (!e) return;
  const store = CMS.getStore();
  const user = (store.users || []).find((u) => CMS._normEmail(u.email) === e);
  if (!user) return;
  const stillOnFamily = (store.familyPlans || []).some((fp) => {
    if (!CMS.familyPlanActive(fp)) return false;
    return (fp.seats || []).some(
      (s) => CMS._normEmail(s.email) === e && (s.status === "active" || s.status === "invited")
    );
  });
  if (stillOnFamily) return;
  if (String(user.note || "").indexOf("family") >= 0 || user.premiumPlan === "family") {
    user.premium = false;
    user.premiumPlan = "";
    user.familyPlanId = "";
    CMS.setStore(store);
  }
};

CMS.familyPlanActive = function (fp, onDate) {
  if (!fp || fp.status === "cancelled") return false;
  const day = onDate ? String(onDate).slice(0, 10) : CMS._isoToday();
  if (fp.premiumStart && day < fp.premiumStart) return false;
  if (fp.premiumEnd && day > fp.premiumEnd) return false;
  return true;
};

CMS.getFamilyPlans = function () {
  return (CMS.getStore().familyPlans || []).slice();
};

CMS.getFamilyPlanById = function (id) {
  return (CMS.getStore().familyPlans || []).find((fp) => fp.id === id) || null;
};

CMS.getFamilyPlanForEmail = function (email) {
  const e = CMS._normEmail(email);
  if (!e) return null;
  return (
    (CMS.getStore().familyPlans || []).find((fp) => {
      if (!CMS.familyPlanActive(fp)) return false;
      return (fp.seats || []).some(
        (s) => CMS._normEmail(s.email) === e && (s.status === "active" || s.status === "invited")
      );
    }) || null
  );
};

CMS.getFamilyInvite = function (inviteId) {
  const id = String(inviteId || "");
  if (!id) return null;
  for (const fp of CMS.getStore().familyPlans || []) {
    const inv = (fp.invites || []).find((i) => i.id === id);
    if (inv) return { plan: fp, invite: inv };
  }
  return null;
};

CMS.familySeatChangesInWindow = function (fp, seatIndex) {
  const windowMs = (CMS.FAMILY_SEAT_CHANGE_DAYS || 365) * 24 * 60 * 60 * 1000;
  const since = Date.now() - windowMs;
  return (fp.seatChanges || []).filter((c) => c.seatIndex === seatIndex && Date.parse(c.at) >= since);
};

CMS.familyCanChangeSeat = function (fp, seatIndex) {
  return CMS.familySeatChangesInWindow(fp, seatIndex).length < 1;
};

CMS._recordFamilySeatChange = function (fp, seatIndex, email, action) {
  fp.seatChanges = fp.seatChanges || [];
  fp.seatChanges.push({
    seatIndex: seatIndex,
    email: CMS._normEmail(email),
    action: action,
    at: new Date().toISOString(),
  });
};

CMS._syncFamilyMemberPremium = function (fp) {
  if (!CMS.familyPlanActive(fp)) return;
  (fp.seats || []).forEach((s) => {
    if (s.status === "active" && s.email) {
      const u = CMS.ensureUserPremium(s.email, s.name, {
        start: fp.premiumStart,
        end: fp.premiumEnd,
        note: "family " + fp.id,
      });
      if (u) {
        u.premiumPlan = "family";
        u.familyPlanId = fp.id;
        const store = CMS.getStore();
        CMS.setStore(store);
      }
    }
  });
};

CMS.getCoupons = function () {
  return (CMS.getStore().coupons || []).slice();
};

CMS.getCouponById = function (id) {
  return (CMS.getStore().coupons || []).find((c) => c.id === id) || null;
};

CMS.findCouponByCode = function (code) {
  const key = String(code || "")
    .trim()
    .toUpperCase();
  if (!key) return null;
  return (
    (CMS.getStore().coupons || []).find((c) => String(c.code || "").trim().toUpperCase() === key) || null
  );
};

CMS.normalizeCoupon = function (data) {
  const code = String((data && data.code) || "")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");
  const extraMonths = Math.max(1, Math.min(24, Math.floor(+(data && data.extraMonths) || 1)));
  const maxRedemptions = Math.max(1, Math.floor(+(data && data.maxRedemptions) || 1));
  return {
    id: (data && data.id) || "cpn_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    code: code,
    label: ((data && data.label) || "").trim() || code,
    labelZh: ((data && data.labelZh) || "").trim(),
    validFrom: (data && data.validFrom) || CMS._isoToday(),
    validTo: (data && data.validTo) || CMS._addMonthsISO(CMS._isoToday(), 12),
    maxRedemptions: maxRedemptions,
    extraMonths: extraMonths,
    active: data && "active" in data ? !!data.active : true,
    note: ((data && data.note) || "").trim(),
    redemptions: (data && data.redemptions) || [],
    createdAt: (data && data.createdAt) || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

CMS.saveCoupon = function (data) {
  const entry = CMS.normalizeCoupon(data);
  if (!entry.code) return { ok: false, error: "code" };
  const store = CMS.getStore();
  store.coupons = store.coupons || [];
  const dup = store.coupons.find(
    (c) => c.id !== entry.id && String(c.code || "").toUpperCase() === entry.code
  );
  if (dup) return { ok: false, error: "duplicate" };
  const idx = store.coupons.findIndex((c) => c.id === entry.id);
  if (idx >= 0) {
    entry.redemptions = store.coupons[idx].redemptions || [];
    entry.createdAt = store.coupons[idx].createdAt || entry.createdAt;
    store.coupons[idx] = entry;
  } else {
    store.coupons.unshift(entry);
  }
  CMS.setStore(store);
  return { ok: true, coupon: entry };
};

CMS.deleteCoupon = function (id) {
  const store = CMS.getStore();
  store.coupons = (store.coupons || []).filter((c) => c.id !== id);
  CMS.setStore(store);
  return true;
};

CMS.couponIsValidNow = function (coupon, onDate) {
  if (!coupon || coupon.active === false) return false;
  const day = onDate ? String(onDate).slice(0, 10) : CMS._isoToday();
  if (coupon.validFrom && day < coupon.validFrom) return false;
  if (coupon.validTo && day > coupon.validTo) return false;
  const used = (coupon.redemptions || []).length;
  if (used >= (coupon.maxRedemptions || 0)) return false;
  return true;
};

CMS.validateCouponCode = function (code, email) {
  const coupon = CMS.findCouponByCode(code);
  if (!coupon) return { ok: false, error: "not_found" };
  if (coupon.active === false) return { ok: false, error: "inactive" };
  const day = CMS._isoToday();
  if (coupon.validFrom && day < coupon.validFrom) return { ok: false, error: "not_started" };
  if (coupon.validTo && day > coupon.validTo) return { ok: false, error: "expired" };
  const used = (coupon.redemptions || []).length;
  if (used >= (coupon.maxRedemptions || 0)) return { ok: false, error: "sold_out" };
  const e = CMS._normEmail(email);
  if (e && (coupon.redemptions || []).some((r) => CMS._normEmail(r.email) === e)) {
    return { ok: false, error: "already_used" };
  }
  return { ok: true, coupon: coupon, extraMonths: coupon.extraMonths || 1 };
};

/** Record redemption and return extended end date from a base end (or today). */
CMS.redeemCoupon = function (code, data) {
  data = data || {};
  const check = CMS.validateCouponCode(code, data.email);
  if (!check.ok) return check;
  const store = CMS.getStore();
  const coupon = (store.coupons || []).find((c) => c.id === check.coupon.id);
  if (!coupon) return { ok: false, error: "not_found" };
  const extraMonths = coupon.extraMonths || 1;
  const baseEnd = data.baseEnd || CMS._isoToday();
  const newEnd = CMS._addMonthsISO(baseEnd, extraMonths);
  coupon.redemptions = coupon.redemptions || [];
  coupon.redemptions.unshift({
    email: CMS._normEmail(data.email),
    name: (data.name || "").trim(),
    source: data.source === "app" ? "app" : "website",
    plan: data.plan || "",
    at: new Date().toISOString(),
    extraMonths: extraMonths,
    newEnd: newEnd,
  });
  CMS.setStore(store);
  return { ok: true, coupon: coupon, extraMonths: extraMonths, newEnd: newEnd };
};

/** Apply coupon as free trial (or extend existing premium) without a new paid subscribe. */
CMS.applyCouponTrial = function (code, data) {
  data = data || {};
  const email = CMS._normEmail(data.email);
  const name = ((data && data.name) || "").trim() || email.split("@")[0];
  if (!email) return { ok: false, error: "email" };
  const check = CMS.validateCouponCode(code, email);
  if (!check.ok) return check;
  const store = CMS.getStore();
  let user = (store.users || []).find((u) => CMS._normEmail(u.email) === email);
  const today = CMS._isoToday();
  let baseEnd = today;
  if (user && CMS.isUserPremiumNow(user)) {
    baseEnd = user.premiumEnd && user.premiumEnd > today ? user.premiumEnd : today;
  }
  const redeemed = CMS.redeemCoupon(code, {
    email: email,
    name: name,
    source: data.source,
    plan: "trial",
    baseEnd: baseEnd,
  });
  if (!redeemed.ok) return redeemed;
  const start = user && user.premiumStart ? user.premiumStart : today;
  CMS.ensureUserPremium(email, name, {
    start: start,
    end: redeemed.newEnd,
    note: "coupon " + String(code).toUpperCase(),
  });
  user = (CMS.getStore().users || []).find((u) => CMS._normEmail(u.email) === email);
  if (user && !user.premiumPlan) user.premiumPlan = "individual";
  CMS.setStore(CMS.getStore());
  const s2 = CMS.getStore();
  s2.transactions = s2.transactions || [];
  s2.transactions.unshift({
    id: "txn_" + Date.now().toString(36),
    type: "premium",
    userId: (user && user.id) || "",
    email: email,
    name: name,
    amount: 0,
    currency: "HKD",
    method: "Coupon",
    status: "paid",
    periodStart: start,
    periodEnd: redeemed.newEnd,
    createdAt: new Date().toISOString(),
    details: {
      plan: "Coupon free time",
      coupon: String(code).toUpperCase(),
      extraMonths: redeemed.extraMonths,
    },
  });
  CMS.setStore(s2);
  return {
    ok: true,
    extraMonths: redeemed.extraMonths,
    start: start,
    end: redeemed.newEnd,
    coupon: redeemed.coupon,
  };
};

CMS.subscribeIndividualPremium = function (data) {
  const plan = CMS.premiumPlan("individual");
  const email = CMS._normEmail(data && data.email);
  const name = ((data && data.name) || "").trim() || email.split("@")[0];
  if (!email) return { ok: false, error: "email" };
  const couponCode = ((data && data.couponCode) || "").trim();
  let couponCheck = null;
  if (couponCode) {
    couponCheck = CMS.validateCouponCode(couponCode, email);
    if (!couponCheck.ok) return { ok: false, error: "coupon_" + couponCheck.error };
  }
  const start = CMS._isoToday();
  let end = CMS._addDaysISO(start, 365);
  if (couponCheck && couponCheck.ok) {
    end = CMS._addMonthsISO(end, couponCheck.extraMonths);
  }
  const user = CMS.ensureUserPremium(email, name, { start: start, end: end, note: "individual" });
  if (user) {
    user.premiumPlan = "individual";
    user.familyPlanId = "";
    CMS.setStore(CMS.getStore());
  }
  let redeemed = null;
  if (couponCode) {
    redeemed = CMS.redeemCoupon(couponCode, {
      email: email,
      name: name,
      source: data.source,
      plan: "individual",
      baseEnd: CMS._addDaysISO(start, 365),
    });
    if (redeemed.ok) end = redeemed.newEnd;
  }
  const store = CMS.getStore();
  store.transactions = store.transactions || [];
  store.transactions.unshift({
    id: "txn_" + Date.now().toString(36),
    type: "premium",
    userId: (user && user.id) || "",
    email: email,
    name: name,
    amount: plan.amount,
    currency: plan.currency,
    method: couponCode ? "Demo card + coupon" : "Demo card",
    status: "paid",
    periodStart: start,
    periodEnd: end,
    createdAt: new Date().toISOString(),
    details: {
      plan: "Premium Individual",
      seats: 1,
      coupon: couponCode ? String(couponCode).toUpperCase() : "",
      extraMonths: redeemed && redeemed.ok ? redeemed.extraMonths : 0,
    },
  });
  CMS.setStore(store);
  return {
    ok: true,
    plan: "individual",
    user: user,
    start: start,
    end: end,
    amount: plan.amount,
    coupon: redeemed && redeemed.ok ? redeemed.coupon : null,
    extraMonths: redeemed && redeemed.ok ? redeemed.extraMonths : 0,
  };
};

CMS.subscribeFamilyPremium = function (data) {
  const plan = CMS.premiumPlan("family");
  const email = CMS._normEmail(data && data.email);
  const name = ((data && data.name) || "").trim() || email.split("@")[0];
  if (!email) return { ok: false, error: "email" };
  const existing = CMS.getFamilyPlanForEmail(email);
  if (existing && CMS._normEmail(existing.ownerEmail) === email) {
    return { ok: true, plan: "family", family: existing, already: true };
  }
  if (existing) return { ok: false, error: "already_on_family" };
  const couponCode = ((data && data.couponCode) || "").trim();
  let couponCheck = null;
  if (couponCode) {
    couponCheck = CMS.validateCouponCode(couponCode, email);
    if (!couponCheck.ok) return { ok: false, error: "coupon_" + couponCheck.error };
  }
  const start = CMS._isoToday();
  let end = CMS._addDaysISO(start, 365);
  if (couponCheck && couponCheck.ok) {
    end = CMS._addMonthsISO(end, couponCheck.extraMonths);
  }
  const id = "fam_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const seats = [];
  for (let i = 0; i < plan.seats; i++) {
    seats.push({
      index: i,
      email: i === 0 ? email : "",
      name: i === 0 ? name : "",
      role: i === 0 ? "owner" : "member",
      status: i === 0 ? "active" : "empty",
      joinedAt: i === 0 ? new Date().toISOString() : "",
    });
  }
  const family = {
    id: id,
    ownerEmail: email,
    ownerName: name,
    seats: seats,
    invites: [],
    seatChanges: [],
    status: "active",
    premiumStart: start,
    premiumEnd: end,
    amount: plan.amount,
    currency: plan.currency,
    createdAt: new Date().toISOString(),
  };
  const store = CMS.getStore();
  store.familyPlans = store.familyPlans || [];
  store.familyPlans.unshift(family);
  store.transactions = store.transactions || [];
  const user = CMS.ensureUserPremium(email, name, { start: start, end: end, note: "family " + id });
  if (user) {
    user.premiumPlan = "family";
    user.familyPlanId = id;
  }
  let redeemed = null;
  if (couponCode) {
    redeemed = CMS.redeemCoupon(couponCode, {
      email: email,
      name: name,
      source: data.source,
      plan: "family",
      baseEnd: CMS._addDaysISO(start, 365),
    });
    if (redeemed.ok) {
      end = redeemed.newEnd;
      family.premiumEnd = end;
      if (user) user.premiumEnd = end;
    }
  }
  store.transactions.unshift({
    id: "txn_" + Date.now().toString(36),
    type: "premium",
    userId: (user && user.id) || "",
    email: email,
    name: name,
    amount: plan.amount,
    currency: plan.currency,
    method: couponCode ? "Demo card + coupon" : "Demo card",
    status: "paid",
    periodStart: start,
    periodEnd: end,
    createdAt: new Date().toISOString(),
    details: {
      plan: "Premium Family",
      seats: plan.seats,
      familyId: id,
      coupon: couponCode ? String(couponCode).toUpperCase() : "",
      extraMonths: redeemed && redeemed.ok ? redeemed.extraMonths : 0,
    },
  });
  CMS.setStore(store);
  return {
    ok: true,
    plan: "family",
    family: family,
    user: user,
    start: start,
    end: end,
    amount: plan.amount,
    coupon: redeemed && redeemed.ok ? redeemed.coupon : null,
    extraMonths: redeemed && redeemed.ok ? redeemed.extraMonths : 0,
  };
};

CMS.inviteFamilyMember = function (familyId, inviteEmail, invitedBy) {
  const store = CMS.getStore();
  const fp = (store.familyPlans || []).find((f) => f.id === familyId);
  if (!fp || !CMS.familyPlanActive(fp)) return { ok: false, error: "not_found" };
  if (CMS._normEmail(fp.ownerEmail) !== CMS._normEmail(invitedBy)) {
    return { ok: false, error: "not_owner" };
  }
  const email = CMS._normEmail(inviteEmail);
  if (!email || email.indexOf("@") < 0) return { ok: false, error: "email" };
  if ((fp.seats || []).some((s) => CMS._normEmail(s.email) === email && s.status !== "empty")) {
    return { ok: false, error: "already_member" };
  }
  if (CMS.getFamilyPlanForEmail(email)) return { ok: false, error: "already_on_family" };
  const empty = (fp.seats || []).find((s) => s.status === "empty");
  if (!empty) return { ok: false, error: "full" };
  const inviteId = "finv_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  empty.email = email;
  empty.name = email.split("@")[0];
  empty.status = "invited";
  empty.role = "member";
  empty.joinedAt = "";
  fp.invites = fp.invites || [];
  fp.invites.unshift({
    id: inviteId,
    email: email,
    seatIndex: empty.index,
    status: "pending",
    invitedAt: new Date().toISOString(),
    invitedBy: CMS._normEmail(invitedBy),
  });
  CMS.setStore(store);
  return { ok: true, invite: fp.invites[0], family: fp, seatIndex: empty.index };
};

CMS.acceptFamilyInvite = function (inviteId, acceptor) {
  const found = CMS.getFamilyInvite(inviteId);
  if (!found) return { ok: false, error: "not_found" };
  const fp = found.plan;
  const inv = found.invite;
  if (inv.status !== "pending") return { ok: false, error: "used" };
  if (!CMS.familyPlanActive(fp)) return { ok: false, error: "expired" };
  const email = CMS._normEmail((acceptor && acceptor.email) || inv.email);
  if (email !== CMS._normEmail(inv.email)) return { ok: false, error: "email_mismatch" };
  if (CMS.getFamilyPlanForEmail(email) && CMS.getFamilyPlanForEmail(email).id !== fp.id) {
    return { ok: false, error: "already_on_family" };
  }
  const store = CMS.getStore();
  const plan = (store.familyPlans || []).find((f) => f.id === fp.id);
  const invite = (plan.invites || []).find((i) => i.id === inviteId);
  const seat = (plan.seats || []).find((s) => s.index === invite.seatIndex);
  if (!seat) return { ok: false, error: "seat" };
  invite.status = "accepted";
  invite.acceptedAt = new Date().toISOString();
  seat.email = email;
  seat.name = ((acceptor && acceptor.name) || "").trim() || email.split("@")[0];
  seat.status = "active";
  seat.joinedAt = new Date().toISOString();
  CMS.setStore(store);
  CMS._syncFamilyMemberPremium(plan);
  return { ok: true, family: plan, seat: seat };
};

CMS.leaveFamilySeat = function (familyId, email) {
  const store = CMS.getStore();
  const fp = (store.familyPlans || []).find((f) => f.id === familyId);
  if (!fp) return { ok: false, error: "not_found" };
  const e = CMS._normEmail(email);
  const seat = (fp.seats || []).find((s) => CMS._normEmail(s.email) === e && s.status !== "empty");
  if (!seat) return { ok: false, error: "not_member" };
  if (seat.role === "owner") return { ok: false, error: "owner_cannot_leave" };
  if (!CMS.familyCanChangeSeat(fp, seat.index)) return { ok: false, error: "seat_limit" };
  CMS._recordFamilySeatChange(fp, seat.index, e, "leave");
  (fp.invites || []).forEach((inv) => {
    if (inv.seatIndex === seat.index && inv.status === "pending") inv.status = "cancelled";
  });
  seat.email = "";
  seat.name = "";
  seat.status = "empty";
  seat.joinedAt = "";
  CMS.setStore(store);
  CMS.clearUserPremiumIfFamilyOnly(e);
  return { ok: true, family: fp, seatIndex: seat.index };
};

CMS.removeFamilySeat = function (familyId, seatIndex, ownerEmail) {
  const store = CMS.getStore();
  const fp = (store.familyPlans || []).find((f) => f.id === familyId);
  if (!fp) return { ok: false, error: "not_found" };
  if (CMS._normEmail(fp.ownerEmail) !== CMS._normEmail(ownerEmail)) {
    return { ok: false, error: "not_owner" };
  }
  const seat = (fp.seats || []).find((s) => s.index === seatIndex);
  if (!seat || seat.status === "empty") return { ok: false, error: "empty" };
  if (seat.role === "owner") return { ok: false, error: "owner_cannot_leave" };
  if (!CMS.familyCanChangeSeat(fp, seat.index)) return { ok: false, error: "seat_limit" };
  const removedEmail = seat.email;
  CMS._recordFamilySeatChange(fp, seat.index, removedEmail, "remove");
  (fp.invites || []).forEach((inv) => {
    if (inv.seatIndex === seat.index && inv.status === "pending") inv.status = "cancelled";
  });
  seat.email = "";
  seat.name = "";
  seat.status = "empty";
  seat.joinedAt = "";
  CMS.setStore(store);
  CMS.clearUserPremiumIfFamilyOnly(removedEmail);
  return { ok: true, family: fp, seatIndex: seat.index };
};

CMS.submitDonation = function (data) {
  const store = CMS.getStore();
  const id =
    data.id ||
    "don_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const createdAt = new Date().toISOString();
  const entry = {
    id: id,
    name: (data.name || "Anonymous").trim() || "Anonymous",
    email: (data.email || "").trim(),
    receiptName: (data.receiptName || data.name || "").trim(),
    amount: Math.max(1, +data.amount || 0),
    frequency: data.frequency === "monthly" ? "monthly" : "once",
    paymentMethod: data.paymentMethod || "card",
    status: "confirmed",
    note: "Thank-you email queued via Brevo",
    source: data.source || "web",
    createdAt: createdAt,
  };
  // Keep legacy donations array for any old readers, but primary log is transactions.
  store.donations = store.donations || [];
  store.donations.unshift(entry);

  const txn = {
    id: "txn_" + id,
    type: "donation",
    userId: data.userId || "",
    email: entry.email,
    name: entry.name,
    amount: entry.amount,
    currency: "HKD",
    method: entry.paymentMethod,
    status: "confirmed",
    periodStart: "",
    periodEnd: "",
    createdAt: createdAt,
    details: {
      frequency: entry.frequency,
      source: entry.source,
      donationId: id,
      receiptName: entry.receiptName,
    },
  };
  Object.assign(txn, CMS.queueBrevoTransactionEmail(txn, "donation_thank_you"));
  store.transactions = store.transactions || [];
  store.transactions.unshift(txn);
  CMS.setStore(store);
  return entry;
};

CMS.submitFeedback = function (data) {
  const store = CMS.getStore();
  const id =
    data.id ||
    "fb_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const entry = {
    id: id,
    name: (data.name || "").trim(),
    email: (data.email || "").trim(),
    subject: (data.subject || "").trim(),
    message: (data.message || "").trim(),
    status: "new",
    staffReply: "",
    createdAt: new Date().toISOString(),
  };
  store.feedback = store.feedback || [];
  store.feedback.unshift(entry);
  CMS.setStore(store);
  return entry;
};

CMS.setStore = function (store) {
  store.updatedAt = new Date().toISOString();
  localStorage.setItem(CMS.STORE_KEY, JSON.stringify(store));
  try {
    window.dispatchEvent(new CustomEvent("tw-cms-saved", { detail: { at: store.updatedAt } }));
  } catch (e) {}
};

CMS.trailToRecommended = function (t, i) {
  const centers = {
    lantau: [22.266, 113.95],
    "hk-island": [22.26, 114.2],
    "sai-kung": [22.38, 114.3],
    kowloon: [22.33, 114.18],
    "sha-tin": [22.38, 114.2],
    "tai-po": [22.45, 114.2],
    "tsuen-wan": [22.37, 114.12],
    "tuen-mun": [22.39, 113.97],
    north: [22.49, 114.14],
  };
  const c = centers[t.district] || [22.32, 114.17];
  return {
    id: "rec_" + t.id,
    trailId: t.id,
    title: t.title,
    titleZh: t.titleZh,
    desc: t.desc,
    descZh: t.descZh,
    categories: t.tags || [],
    district: t.district,
    difficulty: t.difficulty,
    distance: t.distance,
    duration: t.duration,
    elevation: t.elevation,
    image: t.image,
    published: true,
    featured: i === 0,
    month: t.monthly || "",
    path: [
      [c[0], c[1]],
      [c[0] + 0.01, c[1] + 0.012],
      [c[0] + 0.018, c[1] + 0.02],
    ],
    createdAt: new Date().toISOString(),
  };
};

CMS.reportToIncident = function (r, i) {
  const cat = String(r.category || "waste").toLowerCase();
  const catMap = {
    waste: "waste",
    tree: "tree",
    vandalism: "vandalism",
    obstruction: "obstruction",
    carcass: "carcass",
    suspicious: "suspicious",
    river: "river",
    concrete: "concrete",
    marine: "marine",
    danger: "danger",
    others: "others",
    "fallen tree": "tree",
    "path obstruction": "obstruction",
    "waste dumping": "waste",
    "tree felling": "tree",
  };
  const category = catMap[cat] || cat.replace(/\s+/g, "_") || "waste";
  const rawStatus = String(r.status || "new").toLowerCase();
  let status = rawStatus;
  if (rawStatus === "received") status = "new";
  else if (rawStatus === "updated" || rawStatus === "under_review" || rawStatus === "reported_govt") status = "update";
  else if (rawStatus === "handled" || rawStatus === "published") status = "closed";
  else if (rawStatus === "update" || rawStatus === "new" || rawStatus === "closed" || rawStatus === "rejected") status = rawStatus;
  else status = "new";
  return {
    id: r.id || "inc_" + i + "_" + (r.title || "x").replace(/\s+/g, "_").slice(0, 20),
    sourceId: r.sourceId || null,
    sourceUrl: r.sourceUrl || "",
    title: r.title,
    titleZh: r.titleZh,
    desc: r.desc,
    descZh: r.descZh,
    category: category,
    categoryLabel: r.categoryLabel || "",
    categoryLabelZh: r.categoryLabelZh || "",
    date: r.date,
    coords: r.coords,
    lat: r.lat,
    lng: r.lng,
    image: r.image,
    photos: r.photos || (r.image ? [r.image] : []),
    reporter: r.reporter || "",
    reporterZh: r.reporterZh || r.reporter || "",
    status: status,
    published: r.published !== false,
    staffNote: r.staffNote || "",
    staffNoteZh: r.staffNoteZh || "",
    updatedAt: r.updatedAt || new Date().toISOString(),
    createdAt: r.createdAt || "",
  };
};

CMS.isLoggedIn = function () {
  try {
    const a = JSON.parse(localStorage.getItem(CMS.AUTH_KEY) || "null");
    return !!(a && a.user);
  } catch (e) {
    return false;
  }
};

CMS.login = function (user, pass) {
  const u = String(user || "").trim();
  const p = String(pass || "");
  let admins = [];
  try {
    const raw = localStorage.getItem(CMS.STORE_KEY);
    admins = raw ? JSON.parse(raw).admins || [] : [];
  } catch (e) {}
  if (!admins.length) admins = CMS.seedAdmins();
  const match = admins.find(
    (a) =>
      a.active !== false &&
      (a.username === u || a.email === u) &&
      String(a.password || "") === p
  );
  if (match) {
    localStorage.setItem(
      CMS.AUTH_KEY,
      JSON.stringify({ user: match.username || match.email, adminId: match.id, tier: match.tier, at: Date.now() })
    );
    return true;
  }
  if (u === CMS.DEMO_USER && p === CMS.DEMO_PASS) {
    localStorage.setItem(
      CMS.AUTH_KEY,
      JSON.stringify({ user: u, adminId: "adm_super", tier: "super", at: Date.now() })
    );
    return true;
  }
  return false;
};

CMS.logout = function () {
  localStorage.removeItem(CMS.AUTH_KEY);
};

CMS.requireAuth = function (section) {
  if (!CMS.isLoggedIn()) {
    location.href = "index.html";
    return false;
  }
  if (section && typeof CMS.canAccess === "function" && !CMS.canAccess(section)) {
    location.href = "dashboard.html";
    return false;
  }
  return true;
};

CMS.statusLabel = function (id, list) {
  const lists = {
    incident: CMS.INCIDENT_STATUSES,
    member: CMS.MEMBER_STATUSES,
    donation: CMS.DONATION_STATUSES,
    feedback: CMS.FEEDBACK_STATUSES,
  };
  const arr = lists[list] || CMS.INCIDENT_STATUSES;
  const s = arr.find((x) => x.id === id);
  if (!s) return id;
  return window.TW && TW.getLang && TW.getLang() === "zh" ? s.labelZh : s.label;
};

/** Public API for frontend */
TW.getRecommendedTrails = function (filters) {
  filters = filters || {};
  const store = CMS.getStore();
  let list = (store.recommended || []).filter((r) => r.published);
  if (filters.category && filters.category !== "all") {
    list = list.filter((r) => (r.categories || []).indexOf(filters.category) >= 0);
  }
  if (filters.featured) list = list.filter((r) => r.featured);
  return list;
};

TW.getPublicIncidents = function () {
  const store = CMS.getStore();
  return (store.incidents || []).filter((i) => i.published && i.status !== "rejected");
};

/** Published community incidents + this browser's pending submissions */
TW.getReportsForUser = function () {
  const store = CMS.getStore();
  const mine = CMS.getMyReportIds();
  const byId = {};
  (store.incidents || []).forEach((i) => {
    if (i.published && i.status !== "rejected") byId[i.id] = i;
    else if (mine.indexOf(i.id) >= 0) byId[i.id] = i;
  });
  return Object.keys(byId).map((k) => byId[k]);
};

/** Parse report date strings like "25/05/2026 13:59:46" or ISO */
TW.parseReportDate = function (value) {
  if (!value) return null;
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value;
  const s = String(value).trim();
  /* Prefer DD/MM/YYYY (HK / TrailWatch) before Date.parse, which treats slashes as MM/DD */
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/.exec(s);
  if (m) {
    return new Date(
      +m[3],
      +m[2] - 1,
      +m[1],
      m[4] ? +m[4] : 0,
      m[5] ? +m[5] : 0,
      m[6] ? +m[6] : 0
    );
  }
  const iso = Date.parse(s);
  if (!isNaN(iso)) return new Date(iso);
  return null;
};

TW.normalizeReportCategory = function (cat) {
  const c = String(cat || "").toLowerCase().trim();
  if (!c || c === "all") return "all";
  if (c.indexOf("waste") >= 0 || c.indexOf("dump") >= 0 || (c.indexOf("litter") >= 0 && c.indexOf("marine") < 0)) return "waste";
  if (c.indexOf("marine") >= 0) return "marine";
  if (c.indexOf("tree") >= 0 || c.indexOf("fallen") >= 0 || c.indexOf("felling") >= 0) return "tree";
  if (c.indexOf("vandal") >= 0 || c.indexOf("graffiti") >= 0) return "vandalism";
  if (c.indexOf("obstruct") >= 0 || c.indexOf("flood") >= 0) return "obstruction";
  if (c.indexOf("carcass") >= 0) return "carcass";
  if (c.indexOf("suspicious") >= 0) return "suspicious";
  if (c.indexOf("river") >= 0 || c.indexOf("pollution") >= 0) return "river";
  if (c.indexOf("concrete") >= 0) return "concrete";
  if (c.indexOf("danger") >= 0) return "danger";
  if (c.indexOf("other") >= 0) return "others";
  return c;
};

/** Public incident status: new | update | closed */
TW.normalizeReportStatus = function (status) {
  const s = String(status || "").toLowerCase().trim();
  if (!s || s === "all") return "all";
  if (s === "new" || s === "received") return "new";
  if (s === "update" || s === "updated" || s === "under_review" || s === "reported_govt") return "update";
  if (s === "closed" || s === "handled" || s === "published") return "closed";
  if (s === "rejected") return "rejected";
  return s;
};

/**
 * Community incident list (everyone's published reports + my pending).
 * opts: { category, status, dateRange: '6m'|'30d'|'90d'|'year'|'all', from, to }
 */
TW.getCommunityReports = function (opts) {
  opts = opts || {};
  let list = typeof TW.getReportsForUser === "function" ? TW.getReportsForUser() : [];
  const cat = TW.normalizeReportCategory(opts.category || "all");
  if (cat !== "all") {
    list = list.filter((r) => TW.normalizeReportCategory(r.category) === cat);
  }
  const st = TW.normalizeReportStatus(opts.status || "all");
  if (st !== "all") {
    list = list.filter((r) => TW.normalizeReportStatus(r.status) === st);
  }
  const now = new Date();
  let from = opts.from ? TW.parseReportDate(opts.from) : null;
  let to = opts.to ? TW.parseReportDate(opts.to) : null;
  if (!from && opts.dateRange && opts.dateRange !== "all") {
    from = new Date(now.getTime());
    if (opts.dateRange === "30d") from.setDate(from.getDate() - 30);
    else if (opts.dateRange === "90d") from.setDate(from.getDate() - 90);
    else if (opts.dateRange === "year") from.setFullYear(from.getFullYear() - 1);
    else from.setMonth(from.getMonth() - 6); // default / 6m
  }
  if (from || to) {
    list = list.filter((r) => {
      const d = TW.parseReportDate(r.date || r.updatedAt || r.createdAt);
      if (!d) return true;
      if (from && d < from) return false;
      if (to) {
        const end = new Date(to.getTime());
        end.setHours(23, 59, 59, 999);
        if (d > end) return false;
      }
      return true;
    });
  }
  return list.slice().sort((a, b) => {
    const da = TW.parseReportDate(a.date || a.updatedAt || a.createdAt) || new Date(0);
    const db = TW.parseReportDate(b.date || b.updatedAt || b.createdAt) || new Date(0);
    return db - da;
  });
};

TW.getIncidentReport = function (id) {
  if (!id) return null;
  const sid = String(id);
  const list = typeof TW.getReportsForUser === "function" ? TW.getReportsForUser() : TW.reports || [];
  return (
    list.find(
      (r) =>
        r &&
        (String(r.id) === sid ||
          String(r.sourceId) === sid ||
          String(r.id) === "ir_" + sid ||
          String(r.id) === "rep_" + sid)
    ) || null
  );
};

TW.getSiteContent = function () {
  return CMS.getStore().content;
};

TW.getSupportOption = function (id) {
  const c = TW.getSiteContent() || {};
  const raw = ((c.supportOptions || {})[id]) || {};
  const zh = TW.getLang && TW.getLang() === "zh";
  const descKey = "support_" + id + "_desc";
  const fallback = typeof TW.t === "function" ? TW.t(descKey) : "";
  const description = zh
    ? raw.descriptionZh || raw.descriptionEn || fallback
    : raw.descriptionEn || raw.descriptionZh || fallback;
  return {
    image: raw.image || "",
    description: description || "",
  };
};

TW.getPremiumSpotlight = function () {
  const c = TW.getSiteContent() || {};
  const raw = c.premiumSpotlight || {};
  const zh = TW.getLang && TW.getLang() === "zh";
  const title = zh
    ? raw.titleZh || raw.titleEn || (typeof TW.t === "function" ? TW.t("dash_premium_locked_title") : "")
    : raw.titleEn || raw.titleZh || (typeof TW.t === "function" ? TW.t("dash_premium_locked_title") : "");
  const body = zh
    ? raw.bodyZh || raw.bodyEn || (typeof TW.t === "function" ? TW.t("dash_more_premium_body") : "")
    : raw.bodyEn || raw.bodyZh || (typeof TW.t === "function" ? TW.t("dash_more_premium_body") : "");
  return { title: title || "", body: body || "" };
};

TW.getPremiumFeatures = function () {
  const c = TW.getSiteContent() || {};
  let list = c.premiumFeatures;
  if (!Array.isArray(list) || !list.length) {
    list = typeof CMS !== "undefined" && CMS.seedPremiumFeatures ? CMS.seedPremiumFeatures() : [];
  }
  return list
    .slice()
    .filter((f) => f && f.published !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
};

TW.applyPremiumSpotlightCopy = function (root) {
  const spot = TW.getPremiumSpotlight();
  const scope = root && root.querySelector ? root : document;
  const titleEl =
    (scope.querySelector && scope.querySelector("[data-premium-spotlight-title]")) ||
    (scope.getElementById && scope.getElementById("premiumSpotlightTitle")) ||
    (scope.getElementById && scope.getElementById("spotlightTitle"));
  const bodyEl =
    (scope.querySelector && scope.querySelector("[data-premium-spotlight-body]")) ||
    (scope.getElementById && scope.getElementById("premiumSpotlightBody")) ||
    (scope.getElementById && scope.getElementById("spotlightBody"));
  if (titleEl) titleEl.textContent = spot.title;
  if (bodyEl) bodyEl.textContent = spot.body;
};

TW.getHomeFigures = function () {
  const c = typeof CMS !== "undefined" && CMS.getStore ? CMS.getStore().content : null;
  const figs = (c && c.figures) || TW.homeFigures || {};
  return {
    routes: Number(figs.routes) || 18420,
    distanceKm: Number(figs.distanceKm) || 3256780,
    incidents: Number(figs.incidents) || 2146,
  };
};

TW.getHomeBanners = function () {
  const store = typeof CMS !== "undefined" && CMS.getStore ? CMS.getStore() : null;
  const list = (store && store.banners) || [];
  const published = list.filter((b) => b && b.published !== false);
  const source = published.length ? published : CMS.seedBanners();
  return source.slice().sort((a, b) => (a.order || 0) - (b.order || 0)).slice(0, 3);
};

TW.getChallenges = function () {
  const store = CMS.getStore();
  if (store.challenges && store.challenges.length) return store.challenges;
  return (TW.treeGame && TW.treeGame.challenges) || [];
};

TW.getRecommendedTrail = function (id) {
  if (!id) return null;
  const list = (CMS.getStore().recommended || []).concat(TW.LIVE_EDITORS_CHOICE || []);
  return (
    list.find((r) => r.id === id || String(r.sourceId) === String(id) || r.trailId === id) || null
  );
};

TW.getPlanShares = function () {
  if (typeof CMS !== "undefined" && CMS.getPlanShares) return CMS.getPlanShares();
  return [];
};

TW.getPlanShare = function (id) {
  if (!id) return null;
  if (typeof CMS !== "undefined" && CMS.getPlanShare) {
    const hit = CMS.getPlanShare(id);
    if (hit) return hit;
  }
  return (TW.getPlanShares() || []).find(
    (p) => p && (p.id === id || String(p.sourceId) === String(id))
  ) || null;
};

TW.getUserRoutes = function () {
  const store = typeof CMS !== "undefined" && CMS.getStore ? CMS.getStore() : null;
  let list = (store && store.userRoutes) || [];
  if (!list.length && TW.LIVE_USER_ROUTES) list = TW.LIVE_USER_ROUTES;
  // Prefer live seed fields (tags / elev / privacy) when CMS still has older copies
  if (TW.LIVE_USER_ROUTES && TW.LIVE_USER_ROUTES.length) {
    const byId = {};
    list.forEach((r) => {
      if (r && r.id) byId[r.id] = r;
    });
    TW.LIVE_USER_ROUTES.forEach((live) => {
      const cur = byId[live.id];
      if (!cur) byId[live.id] = live;
      else if (!cur.tags || cur.elevMax !== live.elevMax || cur.privacy !== live.privacy) {
        byId[live.id] = Object.assign({}, cur, live);
      }
    });
    list = Object.keys(byId).map((k) => byId[k]);
  }
  return list.filter((r) => r && r.published !== false);
};

TW.getUserRoute = function (id) {
  if (!id) return null;
  const live = (TW.LIVE_USER_ROUTES || []).find((r) => r.id === id || String(r.sourceId) === String(id));
  if (live) return live;
  const list = (typeof CMS !== "undefined" && CMS.getStore ? CMS.getStore().userRoutes : null) || [];
  return list.find((r) => r.id === id || String(r.sourceId) === String(id)) || null;
};

TW.routeDetailHref = function (t, inApp) {
  const id = (t && (t.trailId || t.id)) || "";
  if (!id) return inApp ? "explore.html" : "explore.html";
  const user = t && (t.kind === "user" || t.userRoute);
  if (inApp) return (user ? "record-detail.html" : "route-detail.html") + "?id=" + encodeURIComponent(id);
  return (user ? "user-route.html" : "rec-trail.html") + "?id=" + encodeURIComponent(id);
};

/** Apply CMS translation snippets onto hero / footer when present */
TW.applyCmsCopy = function () {
  const c = TW.getSiteContent();
  const tr = (c && c.translations) || {};
  const zh = TW.getLang && TW.getLang() === "zh";
  const heroOverride = zh ? tr.hero_tagline_zh : tr.hero_tagline_en;
  if (heroOverride) {
    const hero = document.querySelector('[data-i18n="hero_title"]');
    if (hero) hero.textContent = heroOverride;
  }
  const footExtra = zh ? tr.footer_extra_zh : tr.footer_extra_en;
  if (footExtra) {
    const el = document.getElementById("cmsFooterExtra");
    if (el) {
      el.textContent = footExtra;
      el.style.display = "block";
    }
  }
  const staticEl = document.getElementById("legalCmsCopy");
  const prose = document.querySelector(".legal-prose");
  if ((staticEl || prose) && typeof CMS !== "undefined" && CMS.getStore) {
    const pages = CMS.getStore().staticPages || {};
    const kind = (staticEl && staticEl.getAttribute("data-legal")) || (prose && prose.getAttribute("data-legal")) || "terms";
    const html = zh ? pages[kind + "HtmlZh"] || pages[kind + "HtmlEn"] : pages[kind + "HtmlEn"] || pages[kind + "HtmlZh"];
    const plain = zh ? pages[kind + "Zh"] : pages[kind + "En"];
    const htmlText = String(html || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (html && htmlText.length >= 40) {
      if (prose) {
        prose.innerHTML = html;
        prose.hidden = false;
      }
      if (staticEl) staticEl.hidden = true;
    } else if (plain && String(plain).trim() && String(plain).toLowerCase().indexOf("edit in cms") < 0) {
      if (staticEl) {
        staticEl.hidden = false;
        staticEl.innerHTML = String(plain).replace(/\n/g, "<br>");
      }
      if (prose && zh && String(plain).length > 40) prose.hidden = true;
    }
  }
};

TW.getFaqItems = function () {
  const pages = typeof CMS !== "undefined" && CMS.getStore ? CMS.getStore().staticPages || {} : {};
  if (Array.isArray(pages.faqItems) && pages.faqItems.length) return pages.faqItems;
  return typeof CMS !== "undefined" && CMS.seedFaqItems ? CMS.seedFaqItems() : [];
};
