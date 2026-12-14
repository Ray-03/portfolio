import type { Dictionary } from '../en'

export const portfolio: Dictionary['portfolio'] = {
  closeScreenshotLabel: '關閉截圖',
  originalImageLabel: '查看原尺寸截圖',
  contentsLabel: '項目貢獻',
  detailLabels: {
    role: '角色',
    industry: '產業',
    focus: '重點',
    platform: '平臺',
    dataset: '資料集',
    projectType: '專案類型',
    scale: '規模',
    development: '開發與測試',
    lendingVolume: '據報每日貸款作業量',
    gameFrameRate: '據報 Treasure Chest 影格率',
    desktopAssets: '桌面版 GLB 檔案',
    buildingAsset: '建築 GLB 檔案',
    mobileRequests: '行動版測試的 GLB 請求',
  },
  productLinks: {
    trainge: {
      label: '造訪 Trainge 官網',
      note: '台灣官方網站，使用繁體中文。',
    },
    'wedding-rsvp': {
      label: '開啟邀請網站',
      note: '完整的 RSVP 流程需要賓客專屬邀請連結。',
    },
  },
  traingeWork: {
    name: 'Trainge 產品開發與技術 SEO',
    description:
      '我負責依可用時段預約的前端，並開發能配合不同預約及容量規則的資源行事曆。我也參與了連網健康資料、運動紀錄、多語言技術 SEO 和團隊開發規範的工作。',
    details: {
      role: '前端工程師',
      industry: '健身與健康',
      focus: '產品開發與技術 SEO',
      platform: '網頁應用程式',
    },
    calendarLink: '開啟 Trainge 行事曆',
    selfTrainingLink: '開啟 Trainge 自助訓練',
    bookingEvidence:
      '兩張截圖均使用範例資料，分別展示舊版課程預約流程和更新後的場地預約範例。',
    contributions: {
      'venue-booking': {
        heading: '依可用時段預約',
        navLabel: '預約時段',
        problem:
          '客戶可能選中已經約滿的課程、教練或場地，直到結帳時才發現衝突，只能重新選擇。',
        approach: [
          '我負責實現顯示可預約時段的前端流程。我搭建了 MVP，根據工程和設計評審的回饋迭代，並與後端團隊協調 API 需求。',
          '我禁用了不可預約的時段，並讓客戶一次選擇多個課程時段。',
        ],
        outcome: ['客戶可以直接在日程中查看空閒時段，並在結帳前選好多節課程。'],
        testing: '部署前，我用 Cypress 對預約流程進行了端到端測試。',
      },
      'room-calendar': {
        heading: '資源排程與行事曆',
        navLabel: '資源排程',
        problem:
          '教練、客戶和管理員缺少統一的排程檢視。不同類型的場地還需要各自的容量限制和預約規則。',
        approach: [
          '我開發了月、週、日和日程列表檢視，並按資源配置排程規則。',
          '我為板式網球場等獨占設施實現了時段限制，也為瑜伽室等共享空間實現了按容量安排課程的規則。',
        ],
        outcome: [
          '客戶和員工可以在同一個行事曆中按各項資源的預約規則查看可用時段。',
        ],
      },
      'body-composition': {
        heading: '健康資料串接與視覺化',
        navLabel: '健康資料',
        problem: '客戶希望方便地追蹤體成分變化，省去手動記錄每次測量值的步驟。',
        approach: [
          '我通過現有 API 接入連網體重計的測量資料，並把體重、肌肉量等體成分指標的歷史讀數轉化為圖表。',
        ],
        outcome: ['客戶可以查看歷史測量結果，了解體成分隨時間的變化。'],
      },
      'self-training': {
        heading: '互動式動作選擇與訓練記錄',
        navLabel: '動作與訓練記錄',
        problem:
          '獨立訓練的使用者需要找到合適的動作、調整訓練計畫，並記錄每次訓練。',
        approach: [
          '我負責從查找訓練動作到記錄訓練的前端流程。',
          '我製作了用於按肌群篩選的互動式人體圖、動作選擇介面，以及記錄組數、次數和重量的表單。',
        ],
        outcome: [
          '使用者可以在同一流程中查找針對目標肌群的動作、調整計畫並記錄訓練。',
        ],
      },
      'technical-seo': {
        heading: '技術 SEO 與國際化',
        navLabel: '技術 SEO',
        problem:
          '標題結構不一致、結構化資料不完整和本地化問題給多語言搜尋帶來了技術障礙。',
        approach: [
          '我改進了標題語義、JSON-LD 結構化資料、本地化 URL、hreflang 標註、內部連結、robots 指令、XML 網站地圖和 Google Merchant Center 商品資料來源。',
        ],
        outcome: [
          '這些改動完善了多語言搜尋所需的技術基礎。',
          '長期自然搜尋流量和排名變化無法獨立核實。',
        ],
        testing: '發布前，我用 Cypress 測試並在預備環境驗證了技術改動。',
      },
      'developer-experience': {
        heading: '開發體驗與程式碼品質',
        navLabel: '開發體驗',
        problem:
          '格式不一致給 Pull Request 帶來了無關的改動。本地驗證不足也可能讓建置錯誤進入共用分支。',
        approach: [
          '我引入了團隊共用的 Prettier 配置、lint 規則，並借助 Husky 在推送前自動驗證建置。',
          '這套流程統一了程式碼格式，並在按該配置執行的本地建置失敗時阻止推送。',
        ],
        outcome: ['僅涉及格式的評審改動減少了，開發者也能更早發現建置錯誤。'],
      },
    },
  },
  media: {
    traingeVenue: {
      alt: '場地排程介面包含日期選擇器、可預約時段網格和購物車裡的兩個已選時段。',
      caption:
        'Trainge 場地預約介面，使用範例資料。使用者可對比各場地的空閒時段，並在結帳前選擇合適的時段。',
    },
    traingeCourse: {
      label: '舊版課程預約',
      alt: 'Trainge 課程排程介面，包含日期選擇器和一對一課程的預約控件。',
      caption: '使用者將時段加入購物車並嘗試結帳後，才會知道該時段無法預約。',
    },
    traingeVenueAfter: {
      label: '新版場地預約範例',
      alt: 'Trainge 場地預約表格顯示可預約時段和購物車中已選的兩個時段。',
      caption:
        '場地排程範例會在使用者選擇時段並結帳前顯示可預約時間。圖中使用範例資料。',
    },
    traingeRoom: {
      label: '場地檢視',
      alt: 'Trainge 場地行事曆在同一時間網格中並排顯示預約。',
      caption: '使用範例預約資料的場地行事曆日檢視。',
    },
    traingeAgenda: {
      label: '議程檢視',
      alt: 'Trainge 行事曆包含日期選擇器，以及按日期整理的課程和休假記錄。',
      caption: '議程按日期展示預約和不可用時段。',
    },
    traingeSelfTrainingSelection: {
      label: '選擇訓練動作',
      alt: '人體正面和背面示意圖，背部上方標示，並列出所選動作訓練到的肌肉。',
      caption: '點選目標肌群篩選動作，並查看每個動作訓練到的肌肉。',
    },
    traingeSelfTrainingPlan: {
      label: '訓練計畫',
      alt: '訓練計畫包含動作列表、重量和次數輸入框，以及新增訓練組的按鈕。',
      caption: '儲存訓練前，可以為每個動作新增訓練組，記錄每組的重量和次數。',
    },
    plbMarket: {
      alt: '歷史房產儀表板的表格顯示各區價格、需求指標和趨勢線。',
      caption:
        'Market Capitalization View 的存檔截圖。各列對比新加坡各區的價格、需求和趨勢。',
    },
    portfolio3d: {
      alt: '蜘蛛俠從傾斜的 3D 手機中躍出，螢幕裡可見帝國大廈。',
      caption: '在 Chromium 中截取的桌面場景，接近捲動驅動旋轉的尾段。',
    },
    weddingHero: {
      alt: 'The Couple 部分展示標註為 John Doe 和 Jane Doe 的人物照片。',
      caption: '婚禮邀請展示版中的新人介紹。',
    },
    weddingStory: {
      alt: 'Our Love Story 中的 The Promise 章節，配有婚戒照片。',
      caption: '按章節講述新人的故事。',
    },
    weddingCalendar: {
      alt: 'The Celebration 部分顯示婚禮日期，以及按天、小時、分鐘和秒計算的倒數計時。',
      caption: '婚禮日期與倒數計時。',
    },
  },
  selectedWork: '精選作品',
  workLoadingLabel: '正在載入案例…',
  stackLabel: '技術堆疊',
  sections: {
    problem: '問題',
    context: '背景',
    approach: '工程做法',
    outcome: '成果',
    testing: '測試與驗證',
    availability: '專案現況',
    demo: '公開展示',
  },
  projects: {
    'propertylimbrothers-market-view': {
      name: '新加坡房地產分析儀表板',
      company: 'PropertyLimBrothers · 新加坡',
      description:
        '開發房地產分析儀表板前端，讓分析師比較新加坡各區、探索歷史市場趨勢，並分享套用篩選條件的檢視畫面。平臺資料集涵蓋超過 60 萬筆房地產交易。',
      stack:
        'React, TypeScript, Next.js (SSR/ISR), Tailwind CSS, REST API 串接',
      featuredMetric: {
        label: '房產交易紀錄',
        value: '60 萬+',
      },
      details: {
        role: '全端工程師',
        industry: '房地產與市場分析',
        focus: '資料視覺化與前端效能',
        dataset: '60 萬筆以上的房地產交易',
      },
      narrative: {
        heading: 'Market Capitalization View',
        problem:
          '房地產分析師需要在同一個介面比較新加坡各區的房價、需求和歷史市場趨勢。',
        approach: [
          '我使用現有 REST API 的資料開發市場分析前端，包括歷史趨勢圖和熱力圖。',
          '我將篩選條件保存在網址中，讓分析人員能分享畫面，並以相同條件重新開啟。我也將結果表格虛擬化，捲動時瀏覽器只渲染可見區域附近的列。',
        ],
        outcome: [
          '分析師可以在同一個介面比較各區的市場狀況，並透過連結重新開啟特定的研究畫面。交易筆數指的是平臺資料集的總量。',
        ],
        availability: '原有儀表板已下線。存檔截圖展示當時實作的市場比較介面。',
      },
    },
    trainge: {
      name: 'Trainge 的預約與排程',
      company: 'Trainge · 台灣',
      description:
        '我讓 Trainge 的客戶能在結帳前查看可預約時段，也改善了網站的技術 SEO，支持在台灣用多種語言搜尋服務。',
      stack:
        'React, Next.js, TypeScript, i18next, Zustand, JSON-LD, Bitbucket Pipelines, Jest, Cypress',
    },
    'shopee-scale-and-seo': {
      name: 'Shopee 貸款作業與互動活動',
      company: 'Shopee · 印度尼西亞',
      description:
        '我為 Shopee 內部的貸款與託管工具開發前端流程，也用 Cocos Creator 製作了 Treasure Chest 活動遊戲。',
      stack: 'JavaScript, TypeScript, Cocos Creator, MySQL, NestJS',
      featuredMetric: {
        label: '業務范圍',
        value: '貸款與托管',
      },
      details: {
        role: '初階工程師 → 遊戲工程師 → 全端工程師',
        industry: '電子商務與金融科技',
        focus: '貸款作業與互動活動',
        lendingVolume: '約 14,000 次',
        gameFrameRate: '60 FPS',
      },
      narrative: {
        heading: '貸款與款項託管作業',
        navLabel: '貸款與託管',
        context:
          'Shopee 營運團隊使用內部應用程式處理買家貸款、賣家貸款與託管業務。我從初級工程師做起，之後擔任遊戲工程師，再以全端工程師身分參與貸款與託管工具的開發。',
        approach: [
          '我開發並維護營運團隊用於處理買家貸款、賣家貸款和託管業務的前端功能。',
        ],
        outcome: [
          '這些應用程式支援團隊的日常作業。據報，整體貸款系統每日處理約 14,000 次作業。',
        ],
        availability: '這些應用程式僅供 Shopee 內部團隊使用。',
      },
      treasureChest: {
        heading: 'Treasure Chest 應用程式內活動小遊戲',
        navLabel: 'Treasure Chest',
        context: 'Treasure Chest 是 Shopee App 內的活動小遊戲。',
        approach: [
          '擔任遊戲工程師時，我使用 Cocos Creator 開發 Treasure Chest，並改善渲染與資源載入。',
        ],
        outcome: ['Shopee 在 App 內推出這項活動遊戲，據報影格率為 60 FPS。'],
      },
    },
    'wedding-rsvp': {
      name: '個人化婚禮邀請與出席回覆平臺',
      company: '個人項目',
      description:
        '我設計並部署了個人化婚禮邀請與出席回覆應用程式。每位賓客的連結會顯示對應場次，所有回覆集中保存，方便規劃出席人數。',
      stack:
        'React, Tailwind CSS, Firebase Authentication, Cloud Firestore, Vercel',
      details: {
        role: '設計與開發',
        projectType: '個人專案',
        focus: '個人化邀請與出席回覆管理',
        scale: '約 1,000 份邀請函',
        development: '兩週',
      },
      narrative: {
        heading: '個人化邀請與出席回覆管理',
        navLabel: '邀請與出席回覆',
        problem:
          '不同的賓客受邀參加上午場或晚間場。我需要提供各自適用的活動資訊，並集中管理所有出席回覆。',
        approach: [
          '我設計了從邀請封面到活動資訊與出席回覆的流程。每位賓客可透過專屬連結開啟對應場次的邀請。',
          '我使用 Cloud Firestore 集中保存賓客資料與出席回覆，方便在同一處確認出席情況、規劃人數。',
        ],
        outcome: [
          '應用程式支援約 1,000 份邀請函。我用集中收集的回覆規劃出席人數。',
        ],
        testing: '我測試了從開啟賓客專屬連結到儲存出席回覆的完整流程。在為期兩週的開發與測試中，我使用 AI 協助撰寫程式碼。',
        demo: '公開展示使用範例身分資料。實際的賓客資料與出席回覆皆不公開。',
      },
    },
    'portfolio-3d': {
      name: '隨捲動變化的 3D 作品集',
      company: '個人項目',
      description:
        '為作品集打造隨捲動變化的 3D 場景，讓手機轉動時角色能伸出螢幕，同時減少行動裝置需要下載的檔案。',
      stack:
        'Next.js, React Three Fiber, Three.js, Framer Motion, Meshopt, KTX2',
      referenceLabel: '在 TikTok 觀看視覺參考影片',
      details: {
        desktopAssets: '2.73 MB',
        buildingAsset: '0.99 MB',
        mobileRequests: '0',
      },
      narrative: {
        heading: '隨捲動變化的 3D 場景',
        context:
          '我希望手機能隨頁面捲動而轉動，呈現場景的深度。一段影片讓我想到可以讓角色在手機轉動時伸出螢幕。',
        approach: [
          '我設定視覺方向，並使用 AI 協助實作及除錯，採用 React Three Fiber 和 Three.js。捲動進度控制手機姿態，畫布按需渲染。我用獨立相機渲染手機顯示器中的場景，讓畫面透視隨手機旋轉而變化。',
          '我選用 GLB 模型，讓手機旋轉時保有透視效果。桌面版在首屏內容繪製後載入場景，並在旋轉開始時才請求角色和建築模型。使用 Meshopt 幾何與 KTX2 紋理後，建築模型的 GLB 檔案大小為 993,612 位元組。',
        ],
        outcome: [
          '桌面版的三個 GLB 檔案共 2,727,672 位元組。行動版訪客可以直接瀏覽作品集內容，無須下載 3D 模型。',
        ],
        testing:
          'Chromium 在 1440 px 下記錄了三次 GLB 請求，在 390 px 下沒有 GLB 請求。我在瀏覽器中檢查捲動行為和構圖。回歸測試確認手機模型載入失敗時專案連結仍可使用，並驗證正式建置的標準網址、hreflang 和網站地圖。我使用 AI 協助撰寫與執行測試，並用 Lighthouse 檢查效能與 SEO。',
      },
    },
  },
}
