
import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Section } from './components/Section';
import { Project, Experience, Skill } from './types';
import { 
  Briefcase, 
  Layers, 
  Mail, 
  Github, 
  Linkedin, 
  Twitter, 
  ArrowRight,
  ExternalLink,
  Users,
  Lightbulb,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Quote,
  CheckCircle2,
  XCircle,
  FileText,
  X,
  ZoomIn,
  Images,
  Sparkles
} from 'lucide-react';

// --- Contexts ---

interface LightboxContextType {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  title?: string;
  captions?: string[];
  openLightbox: (images: string[], index?: number, title?: string, captions?: string[]) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextType | undefined>(undefined);

const useLightbox = () => {
  const context = useContext(LightboxContext);
  if (!context) {
    throw new Error('useLightbox must be used within a LightboxProvider');
  }
  return context;
};

const LightboxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [title, setTitle] = useState<string | undefined>(undefined);
  const [captions, setCaptions] = useState<string[] | undefined>(undefined);

  const openLightbox = (imgs: string[], index = 0, t?: string, caps?: string[]) => {
    setImages(imgs);
    setCurrentIndex(index);
    setTitle(t);
    setCaptions(caps);
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
    setImages([]);
    setTitle(undefined);
    setCaptions(undefined);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, images]);

  return (
    <LightboxContext.Provider value={{ isOpen, images, currentIndex, title, captions, openLightbox, closeLightbox }}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/95 backdrop-blur-sm animate-in fade-in duration-200" onClick={closeLightbox}>
          <button onClick={closeLightbox} className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors">
            <X size={32} />
          </button>
          
          <button onClick={prevImage} className="absolute left-6 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all hidden md:block">
            <ChevronLeft size={40} />
          </button>

          <button onClick={nextImage} className="absolute right-6 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all hidden md:block">
            <ChevronRight size={40} />
          </button>

          <div className="relative max-w-7xl max-h-screen w-full flex flex-col items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
             <img 
              src={images[currentIndex]} 
              alt={`Gallery image ${currentIndex + 1}`} 
              className="max-h-[85vh] w-auto object-contain rounded-lg shadow-2xl"
            />
            {(title || (captions && captions[currentIndex])) && (
              <div className="mt-4 px-6 py-3 bg-black/60 backdrop-blur-md rounded-full text-white text-center">
                <span className="font-medium">{captions ? captions[currentIndex] : title}</span>
                {images.length > 1 && <span className="text-white/60 text-sm ml-3">({currentIndex + 1} / {images.length})</span>}
              </div>
            )}
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
};

// --- Data Constants ---

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Creatier Platform",
    category: "SaaS Product Design",
    description: "A comprehensive platform empowering creators with subscription tools and community management.\n一個全方位的平台，賦予創作者訂閱工具與社群管理功能。",
    imageUrl: "https://picsum.photos/1200/800?random=1",
    logoUrl: "https://ui-avatars.com/api/?name=CP&background=38bdf8&color=fff&rounded=true&bold=true&size=128",
    role: "Product Designer",
    year: "2025",
    company: "Knocks Co., Ltd.",
    tools: ["Figma", "Design Systems", "Prototyping"],
    challenge: "Creators struggle with fragmented tools for monetization and managing diverse content types securely.\n創作者在變現與安全管理多樣化內容時，面臨工具碎片化的困境。",
    solution: "Designed a unified dashboard integrating tiered content grading, flexible payment routes, and audience analytics.\n設計了一個統一的儀表板，整合了分級內容管理、彈性支付路徑與受眾分析。",
    results: [
      "Streamlined content workflow reducing upload time by 40%.\n簡化內容工作流程，將上傳時間縮短 40%。",
      "Enhanced compliance with automated grading systems.\n透過自動化分級系統提升合規性。",
      "Increased creator retention through unified community tools.\n透過統一的社群工具提高創作者留存率。"
    ],
    details: {
      background: "Rebuilding content value and audience relationships to establish a sustainable, creator-led economy.\n以內容價值與觀眾關係為核心，建立創作者主導的永續創作經濟。",
      userResearch: "Identified needs for handling sensitive content safely and building deeper fan connections beyond algorithms.\n確認了安全處理敏感內容以及建立超越演算法的深度粉絲連結的需求。",
      problem: [
        "Need for safer, compliant platforms for adult/sensitive content.\n需要針對成人/敏感內容更安全、合規的平台。",
        "Lack of direct ownership of audience relationships.\n缺乏對觀眾關係的直接擁有權。"
      ],
      hypothesis: "Providing granular content control and flexible monetization will empower creators to build sustainable businesses.\n提供細緻的內容控制與彈性的變現模式，將賦能創作者建立永續的事業。",
      hypothesisImages: [
        "https://picsum.photos/600/400?random=101",
        "https://picsum.photos/600/400?random=102"
      ],
      goals: [
        "Rebuild content value (Quality-driven).\n重建內容價值（品質驅動）。",
        "Restructure audience relationships (Depth & Initiative).\n重構觀眾關係（深度與主動性）。",
        "Establish creator ownership (Asset-based management).\n建立創作者主導權（資產化經營）。"
      ],
      principles: "Transparency, Safety, and Creator Autonomy.\n透明、安全與創作者自主。",
      designProcess: [
        { step: "01 Discovery", title: "Research & Strategy\n研究與策略", description: "Market analysis of creator economy trends.\n創作者經濟趨勢的市場分析。", imageUrl: "https://picsum.photos/400/200?random=10" },
        { step: "02 Definition", title: "Feature Specs\n功能規格", description: "Defining grading systems A0-A3 and payment flows.\n定義 A0-A3 分級系統與支付流程。", imageUrl: "https://picsum.photos/400/200?random=11" },
        { step: "03 Iteration", title: "Prototyping\n原型製作", description: "Testing dashboard layouts with beta creators.\n與測試版創作者一起測試儀表板版面。", imageUrl: "https://picsum.photos/400/200?random=12" },
        { step: "04 Handoff", title: "Development\n開發交付", description: "Design system documentation for engineering team.\n提供給工程團隊的設計系統文件。", imageUrl: "https://picsum.photos/400/200?random=13" }
      ],
      output: "A robust SaaS platform handling high-risk content securely.\n一個能安全處理高風險內容的強大 SaaS 平台。",
      features: [
        { title: "Content Grading (A0-A3)", description: "Granular control over content visibility and compliance.\n對內容可見性與合規性的細緻控制。", imageUrl: "https://picsum.photos/400/600?random=11" },
        { title: "Flexible Payments", description: "Support for subscriptions, tipping, and pay-per-view.\n支援訂閱、打賞與單次付費觀看。", imageUrl: "https://picsum.photos/400/600?random=12" },
        { title: "Audience CRM", description: "Tools to manage and segment fanbases effectively.\n有效管理與分眾粉絲群的工具。", imageUrl: "https://picsum.photos/400/600?random=13" },
        { title: "Cross-platform Sync", description: "Seamlessly push content to external platforms.\n無縫將內容推送到外部平台。", imageUrl: "https://picsum.photos/400/600?random=14" }
      ],
      iterations: [
        {
          title: "MVP to Scale",
          description: "Evolved from basic upload tools to a full creator ecosystem.\n從基礎上傳工具演進為完整的創作者生態系。",
          before: "Basic Upload\n基礎上傳",
          after: "Ecosystem\n生態系",
          beforeImage: "https://picsum.photos/500/300?random=50",
          afterImage: "https://picsum.photos/500/300?random=51"
        }
      ],
      projectResults: [
        "Successful MVP launch with core creator group.\n核心創作者群體成功發布 MVP。",
        "Established scalable content safety protocols.\n建立了可擴展的內容安全協定。"
      ],
      reflection: "Balancing compliance with creator freedom is key to a healthy platform.\n在合規性與創作者自由之間取得平衡是健康平台的關鍵。"
    }
  },
  {
    id: 2,
    title: "OXO Game play",
    category: "AI Gaming & Social App",
    description: "An AI-powered mobile gaming platform integrating one-click video editing and community features.\n結合 AI 一鍵剪輯與社群功能的行動遊戲平台。",
    imageUrl: "https://picsum.photos/1200/800?random=2",
    logoUrl: "https://ui-avatars.com/api/?name=OX&background=22d3ee&color=fff&rounded=true&bold=true&size=128",
    role: "Product Designer",
    year: "2022 - 2025",
    company: "ELKROOM CO., LTD.",
    tools: ["Figma", "After Effects", "AI Integration"],
    challenge: "Gamers struggle to edit and share highlights easily, and existing platforms lack integrated community features.\n玩家難以輕鬆剪輯並分享精彩片段，且現有平台缺乏整合的社群功能。",
    solution: "Created an app that uses AI to auto-edit gameplay and provides a dedicated social space for gamers.\n開發了一款應用程式，利用 AI 自動剪輯遊戲過程，並為玩家提供專屬的社群空間。",
    results: [
      "Launched MVP with AI editing capabilities.\n推出了具備 AI 剪輯功能的 MVP。",
      "Built a highly engaged gamer community.\n建立了高互動性的玩家社群。",
      "Simplified the video creation process for non-editors.\n簡化了非專業剪輯者的影片創作流程。"
    ],
    details: {
      background: "In the booming Creator Economy, everyone wants to share, but video editing remains a high barrier.\n在創作者經濟蓬勃發展的當下，人人都想分享，但影片剪輯仍是高門檻。",
      userResearch: "Gamers want to share moments but find editing software too complex and existing social networks too broad.\n玩家想要分享精彩時刻，但覺得剪輯軟體太複雜，且現有的社群網絡太過廣泛。",
      problem: [
        "\"The overall community experience is insufficient, making it difficult for users to stay.\"\n「整體社群體驗不足，難以留住用戶。」",
        "\"In addition to launching games and managing functions, there is no other incentive to use.\"\n「除了啟動遊戲和管理功能外，沒有其他使用誘因。」",
        "\"AI technology has become popular, and we have trained image and sound models.\"\n「AI 技術已普及，我們已訓練好影像與聲音模型。」"
      ],
      hypothesis: "By lowering the barrier to content creation with AI, we can foster a vibrant, self-sustaining community.\n透過 AI 降低內容創作門檻，我們可以培育一個充滿活力且自我維持的社群。",
      hypothesisImages: [
        "https://picsum.photos/600/400?random=103",
        "https://picsum.photos/600/400?random=104"
      ],
      goals: [
        "Lower entry barriers for content creation.\n降低內容創作的進入門檻。",
        "Increase user retention through social features.\n透過社群功能提高用戶留存率。",
        "Leverage AI for unique value proposition.\n利用 AI 創造獨特的價值主張。"
      ],
      principles: "Simplicity, Immersion, and Connection.\n簡約、沉浸與連結。",
      designProcess: [
         { step: "01 Discovery", title: "User Needs\n用戶需求", description: "Surveying gamers on editing pain points.\n調查玩家在剪輯上的痛點。", imageUrl: "https://picsum.photos/400/200?random=14" },
        { step: "02 Definition", title: "AI Integration\nAI 整合", description: "Mapping AI triggers to game events.\n將 AI 觸發對應至遊戲事件。", imageUrl: "https://picsum.photos/400/200?random=15" },
        { step: "03 Design", title: "Interface Design\n介面設計", description: "Designing the dark-mode gaming aesthetic.\n設計深色模式的遊戲美學。", imageUrl: "https://picsum.photos/400/200?random=16" },
        { step: "04 Testing", title: "Beta Testing\nBeta 測試", description: "Refining AI accuracy with user feedback.\n根據用戶回饋優化 AI 準確度。", imageUrl: "https://picsum.photos/400/200?random=17" }
      ],
      output: "An all-in-one gaming companion app.\n一款全方位的遊戲伴侶應用程式。",
      features: [
        { title: "Game Highlights", description: "Auto-detected best moments.\n自動偵測的最佳時刻。", imageUrl: "https://picsum.photos/400/800?random=15" },
        { title: "AI Editor", description: "One-click highlight generation.\n一鍵生成精彩片段。", imageUrl: "https://picsum.photos/400/800?random=16" },
        { title: "Game Forum", description: "Dedicated discussions for each game title.\n針對每款遊戲的專屬討論區。", imageUrl: "https://picsum.photos/400/800?random=17" },
        { title: "Player Profile", description: "Showcase achievements and stats.\n展示成就與數據。", imageUrl: "https://picsum.photos/400/800?random=18" }
      ],
      iterations: [
        { 
          title: "Home Page Flow", 
          description: "Improved navigation from a static list to an engaging feed.\n將導覽從靜態列表改進為互動性更高的動態牆。",
          before: "Static List\n靜態列表", 
          after: "Social Feed\n社群動態",
          beforeImage: "https://picsum.photos/500/300?random=52",
          afterImage: "https://picsum.photos/500/300?random=53"
        },
        { 
          title: "Editor UI", 
          description: "Simplified timeline controls for better usability.\n簡化時間軸控制以提升易用性。",
          before: "Complex Tool\n複雜工具", 
          after: "One-Click\n一鍵操作",
          beforeImage: "https://picsum.photos/500/300?random=54",
          afterImage: "https://picsum.photos/500/300?random=55"
        }
      ],
      projectResults: [
        "High daily active users on the editor feature.\n編輯器功能擁有高日活躍用戶數。",
        "Growing library of user-generated content.\n用戶生成內容庫持續成長。"
      ],
      reflection: "Technology should serve the user experience, not complicate it.\n科技應服務於用戶體驗，而非使其複雜化。"
    }
  },
  {
    id: 3,
    title: "Live Streaming UI",
    category: "Entertainment & Fintech",
    description: "A dual-focus platform combining high-engagement live streaming with secure fintech wallet features.\n一個結合高互動直播與安全金融錢包功能的雙重焦點平台。",
    imageUrl: "https://picsum.photos/1200/800?random=3",
    logoUrl: "https://ui-avatars.com/api/?name=LS&background=38bdf8&color=fff&rounded=true&bold=true&size=128",
    role: "UI / UX Designer",
    year: "2018 - 2022",
    company: "TREVI Technology",
    tools: ["Sketch", "Prototyping", "Fintech Logic"],
    challenge: "Balancing the excitement of live gaming with the trust and clarity required for financial transactions.\n在直播遊戲的刺激感與金融交易所需的信任與清晰度之間取得平衡。",
    solution: "Designed distinct visual modes: immersive dark mode for streaming and clean, structured layouts for the wallet.\n設計了獨特的視覺模式：直播採用沉浸式深色模式，錢包則採用乾淨、結構化的版面。",
    results: [
      "Increased user engagement in interactive games.\n提升了互動遊戲中的用戶參與度。",
      "Simplified complex betting and transaction flows.\n簡化了複雜的投注與交易流程。",
      "Enhanced visual consistency across desktop and mobile.\n提升了桌面與行動裝置的視覺一致性。"
    ],
    details: {
      background: "Focused on the game streaming industry, enhancing player entertainment experiences and visual presentation for more immersive and interactive gameplay.\n專注於遊戲直播領域，提升玩家的娛樂體驗與視覺呈現，帶來更沉浸與互動的遊戲過程。",
      userResearch: "Users need quick, impulsive interaction in games but slow, clear confirmation in banking.\n用戶在遊戲中需要快速、直覺的互動，但在銀行業務中則需要緩慢、清晰的確認。",
      problem: [
        "Complex financial data was hard to read in a gaming context.\n複雜的金融數據在遊戲情境中難以閱讀。",
        "Lack of engagement tools in traditional streams.\n傳統直播缺乏互動工具。"
      ],
      hypothesis: "Separating the UI contexts while maintaining brand unity will satisfy both needs.\n在維持品牌一致性的同時分離 UI 情境，將能滿足雙重需求。",
      hypothesisImages: [
        "https://picsum.photos/600/400?random=105",
        "https://picsum.photos/600/400?random=106"
      ],
      goals: [
        "Maximize engagement time.\n最大化參與時間。",
        "Ensure zero-error transaction UI.\n確保零錯誤的交易介面。",
        "Create a seamless transition between play and pay.\n建立遊玩與支付間的無縫轉換。"
      ],
      principles: "Clarity in Finance, Excitement in Play.\n金融求清晰，遊玩求刺激。",
      designProcess: [
        { step: "01 Analysis", title: "Competitor Analysis\n競品分析", description: "Studying top streaming and banking apps.\n研究頂尖直播與銀行應用程式。", imageUrl: "https://picsum.photos/400/200?random=18" },
        { step: "02 Flow", title: "User Flows\n使用者流程", description: "Mapping betting and wallet journeys.\n繪製投注與錢包流程圖。", imageUrl: "https://picsum.photos/400/200?random=19" },
        { step: "03 Visuals", title: "High-Fidelity UI\n高保真 UI", description: "Crafting the gifting animations.\n製作禮物動畫。", imageUrl: "https://picsum.photos/400/200?random=20" },
        { step: "04 Validation", title: "Usability Testing\n易用性測試", description: "Testing wallet security flows.\n測試錢包安全流程。", imageUrl: "https://picsum.photos/400/200?random=21" }
      ],
      output: "A comprehensive entertainment ecosystem.\n一個全方位的娛樂生態系。",
      features: [
        { title: "Smart Bank Dashboard", description: "Clean asset management interface.\n乾淨的資產管理介面。", imageUrl: "https://picsum.photos/400/600?random=5" },
        { title: "Live Game Interface", description: "Real-time betting overlay.\n即時投注覆蓋層。", imageUrl: "https://picsum.photos/400/600?random=6" },
        { title: "Interactive Gifting", description: "Animated virtual gifts.\n動態虛擬禮物。", imageUrl: "https://picsum.photos/400/600?random=7" },
        { title: "Scratch Card Games", description: "Instant win mini-games.\n即時中獎小遊戲。", imageUrl: "https://picsum.photos/400/600?random=8" }
      ],
      iterations: [
        { 
          title: "Betting Overlay", 
          description: "Moved from a separate page to a transparent overlay to keep users in the stream.\n從獨立頁面改為透明覆蓋層，讓用戶留在直播中。",
          before: "Separate Page\n獨立頁面", 
          after: "Overlay\n覆蓋層",
          beforeImage: "https://picsum.photos/500/300?random=56",
          afterImage: "https://picsum.photos/500/300?random=57"
        },
        { 
          title: "Wallet Navigation", 
          description: "Simplified nested menus into a clear dashboard.\n將巢狀選單簡化為清晰的儀表板。",
          before: "Nested Menu\n巢狀選單", 
          after: "Dashboard\n儀表板",
          beforeImage: "https://picsum.photos/500/300?random=58",
          afterImage: "https://picsum.photos/500/300?random=59"
        }
      ],
      projectResults: [
        "Increased betting volume per user.\n提升了每位用戶的投注量。",
        "Reduced support tickets related to payments.\n減少了與支付相關的客服案件。"
      ],
      reflection: "Context-aware design is crucial for multi-functional apps.\n情境感知設計對多功能應用程式至關重要。"
    }
  },
  {
    id: 4,
    title: "Others",
    category: "Graphic & Web Design",
    description: "A collection of various design projects including Brand Identity, Marketing Visuals, and Web Design.\n精選各式設計專案，包含品牌識別、行銷視覺與網頁設計。",
    imageUrl: "https://picsum.photos/1200/800?random=4",
    role: "UI / UX Designer",
    year: "2016 - 2018",
    company: "Geetik Creative",
    tools: ["HTML/CSS", "Web Design", "SEO Principles"],
    challenge: "",
    solution: "",
    results: [],
    details: {
      features: [
        { 
            title: "Brand Identity (品牌識別)", 
            description: "Logo design and visual identity systems for startups and SMEs.\n為新創與中小企業設計的 Logo 與視覺識別系統。",
            images: ["https://picsum.photos/600/600?random=70"], // Cover image
            subFeatures: [
                {
                    title: "Tech Startup Branding\n科技新創品牌",
                    subtitle: "Visual Identity System / 視覺識別系統",
                    images: ["https://picsum.photos/600/400?random=200", "https://picsum.photos/600/400?random=201", "https://picsum.photos/600/400?random=202"]
                },
                {
                    title: "Cafe Visual Identity\n咖啡廳視覺識別",
                    subtitle: "Rebranding & Packaging / 品牌重塑與包裝",
                    images: ["https://picsum.photos/600/400?random=203", "https://picsum.photos/600/400?random=204", "https://picsum.photos/600/400?random=205"]
                },
                {
                    title: "Personal Logo Design\n個人 Logo 設計",
                    subtitle: "Personal Branding / 個人品牌識別",
                    images: ["https://picsum.photos/600/400?random=206", "https://picsum.photos/600/400?random=207", "https://picsum.photos/600/400?random=208"]
                }
            ]
        },
        { 
            title: "Marketing Visuals (行銷視覺)", 
            description: "High-conversion banners and social media creatives.\n高轉化率的廣告 Banner 與社群媒體素材。", 
            images: ["https://picsum.photos/600/600?random=72"], // Cover image
             subFeatures: [
                {
                    title: "Seasonal Campaign Banners\n季節性活動 Banner",
                    subtitle: "Promotional Campaign / 促銷活動視覺",
                    images: ["https://picsum.photos/600/400?random=209", "https://picsum.photos/600/400?random=210", "https://picsum.photos/600/400?random=211"]
                },
                {
                    title: "Social Media Series\n社群媒體系列貼文",
                    subtitle: "Instagram Grid Design / 社群排版設計",
                    images: ["https://picsum.photos/600/400?random=212", "https://picsum.photos/600/400?random=213", "https://picsum.photos/600/400?random=214"]
                },
                {
                    title: "Email Marketing Assets\nEDM 行銷素材",
                    subtitle: "Newsletter Layout / 電子報版型",
                    images: ["https://picsum.photos/600/400?random=215", "https://picsum.photos/600/400?random=216", "https://picsum.photos/600/400?random=217"]
                }
            ]
        },
        { 
            title: "Web Design (網頁設計)", 
            description: "Responsive corporate websites and landing pages.\n響應式企業官網與著陸頁設計。", 
            images: ["https://picsum.photos/600/600?random=74"], // Cover image
             subFeatures: [
                {
                    title: "Corporate Official Site\n企業形象官網",
                    subtitle: "B2B Official Website / 企業形象官網",
                    images: ["https://picsum.photos/600/400?random=218", "https://picsum.photos/600/400?random=219", "https://picsum.photos/600/400?random=220"]
                },
                {
                    title: "Event Landing Page\n活動著陸頁",
                    subtitle: "Campaign Landing Page / 活動頁面設計",
                    images: ["https://picsum.photos/600/400?random=221", "https://picsum.photos/600/400?random=222", "https://picsum.photos/600/400?random=223"]
                },
                {
                    title: "Portfolio Website\n個人作品集網站",
                    subtitle: "Personal Portfolio / 個人作品集網站",
                    images: ["https://picsum.photos/600/400?random=224", "https://picsum.photos/600/400?random=225", "https://picsum.photos/600/400?random=226"]
                }
            ]
        },
        { 
            title: "Graphic Arts (平面設計)", 
            description: "Posters, brochures, and print materials.\n海報、手冊與印刷品設計。", 
            images: ["https://picsum.photos/600/600?random=76"], // Cover image
             subFeatures: [
                {
                    title: "Exhibition Posters\n展覽海報設計",
                    subtitle: "Key Visual Design / 主視覺海報",
                    images: ["https://picsum.photos/600/400?random=227", "https://picsum.photos/600/400?random=228", "https://picsum.photos/600/400?random=229"]
                },
                {
                    title: "Brochure Layout\n手冊排版設計",
                    subtitle: "Print Layout Design / 印刷品排版",
                    images: ["https://picsum.photos/600/400?random=230", "https://picsum.photos/600/400?random=231", "https://picsum.photos/600/400?random=232"]
                },
                {
                    title: "Package Design\n產品包裝設計",
                    subtitle: "Retail Packaging / 零售包裝設計",
                    images: ["https://picsum.photos/600/400?random=233", "https://picsum.photos/600/400?random=234", "https://picsum.photos/600/400?random=235"]
                }
            ]
        }
      ]
    }
  },
  {
    id: 5,
    title: "Smart Bank",
    category: "Fintech Mobile App",
    description: "A next-generation mobile banking experience focusing on security, clarity, and ease of use.\n打造專注於安全性、清晰度與易用性的新世代行動銀行體驗。",
    imageUrl: "https://picsum.photos/1200/800?random=5",
    logoUrl: "https://ui-avatars.com/api/?name=SB&background=10b981&color=fff&rounded=true&bold=true&size=128",
    role: "UI/UX Designer",
    year: "2021",
    company: "Smart Bank",
    tools: ["Figma", "Prototyping", "User Research"],
    challenge: "Traditional banking apps are often cluttered and confusing. The challenge was to simplify complex financial data while maintaining high security standards.\n傳統銀行 App 往往資訊雜亂且令人困惑。挑戰在於簡化複雜的金融數據，同時維持高標準的安全性。",
    solution: "We designed a clean, card-based interface with biometric authentication and real-time spending analytics to empower users.\n我們設計了乾淨的卡片式介面，整合生物辨識驗證與即時消費分析，賦予用戶更多掌控權。",
    results: [
      "Increased user engagement with financial health tools by 45%.\n提升了用戶對財務健康工具的參與度達 45%。",
      "Reduced time-to-transfer for common transactions by 30%.\n將常用轉帳交易的時間縮短了 30%。"
    ],
    details: {
      background: "Smart Bank aims to redefine personal finance management for the digital native generation.\nSmart Bank 旨在為數位原生世代重新定義個人理財管理。",
      userResearch: "Users wanted a banking app that felt as simple as a social media app but as secure as a vault.\n用戶想要一款像社群軟體一樣簡單，但像金庫一樣安全的銀行 App。",
      problem: [
        "Overwhelming dashboards with too much data.\n資訊過載的儀表板。",
        "Hidden fees and unclear transaction histories.\n隱藏費用與不清晰的交易紀錄。"
      ],
      hypothesis: "Simplifying the dashboard to show only 'Actionable Insights' will reduce anxiety and improve financial decision making.\n將儀表板簡化為僅顯示「可行動的洞察」，將能降低焦慮並改善財務決策。",
      hypothesisImages: [
        "https://picsum.photos/600/400?random=107",
        "https://picsum.photos/600/400?random=108"
      ],
      goals: [
        "Simplify the transfer flow.\n簡化轉帳流程。",
        "Visualize spending habits.\n視覺化消費習慣。"
      ],
      principles: "Clarity, Security, and Speed.\n清晰、安全與速度。",
      designProcess: [
        { step: "01 Discovery", title: "User Interviews", description: "Interviewed 15 users about their banking pain points.", imageUrl: "https://picsum.photos/400/200?random=30" },
        { step: "02 Design", title: "Wireframing", description: "Created low-fidelity wireframes for the core transfer flow.", imageUrl: "https://picsum.photos/400/200?random=31" }
      ],
      output: "A fully functional mobile banking prototype.\n一個功能完整的行動銀行原型。",
      features: [
        { title: "Smart Dashboard", description: "At-a-glance view of your finances.\n一目了然的財務概況。", imageUrl: "https://picsum.photos/400/600?random=30" },
        { title: "Quick Transfer", description: "Send money in 3 taps.\n三步驟快速轉帳。", imageUrl: "https://picsum.photos/400/600?random=31" }
      ],
      iterations: [
        {
          title: "Transfer Flow",
          description: "Simplified from 5 steps to 3.\n從 5 個步驟簡化為 3 個。",
          before: "5 Steps",
          after: "3 Steps",
          beforeImage: "https://picsum.photos/500/300?random=80",
          afterImage: "https://picsum.photos/500/300?random=81"
        }
      ],
      projectResults: [
        "Launched successfully in 2 markets.\n成功在 2 個市場發布。",
        "Rated 4.8/5 on App Store.\nApp Store 評分 4.8/5。"
      ],
      reflection: "Trust is built through transparency and good design.\n信任建立在透明度與優秀的設計之上。"
    }
  }
];

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "UI/UX Designer",
    company: "NYX 諾克思",
    period: "May 2025 - Nov 2025",
    description: "Designed for a creator monetization platform. Handled web & mobile content including video feeds, login flows, and subscription systems. Established and maintained the design system.\n負責創作者變現平台設計。處理網頁與移動端內容，包含影音動態、登入流程與訂閱系統。建立並維護設計系統。",
    // NYX (Sky Blue/Cyan)
    logoUrl: "https://ui-avatars.com/api/?name=NYX&background=0ea5e9&color=fff&rounded=true&bold=true&size=128"
  },
  {
    id: 2,
    role: "Product Designer",
    company: "ELKROOM",
    period: "May 2022 - Mar 2025",
    description: "Built an AI-powered gaming video editing app from scratch. Collaborated with PMs to define requirements, optimized UX under resource constraints, and designed community interactions.\n從 0 到 1 打造 AI 遊戲剪輯 App。與 PM 協作定義需求，在資源限制下優化 UX，並設計社群互動機制。",
    // ELKROOM (Black)
    logoUrl: "https://ui-avatars.com/api/?name=EL&background=000000&color=fff&rounded=true&bold=true&size=128"
  },
  {
    id: 3,
    role: "UI / UX Designer",
    company: "TREVI Technology",
    period: "Jun 2018 - Mar 2022",
    description: "Focused on game streaming experiences. Designed game visuals, live interaction features, and financial backend systems (Desktop/Mobile) to enhance immersion.\n專注於遊戲直播體驗。設計遊戲視覺、即時互動功能及金融後台系統（桌面/移動端）以增強沉浸感。",
    // TREVI (Dark Blue)
    logoUrl: "https://ui-avatars.com/api/?name=TR&background=1e3a8a&color=fff&rounded=true&bold=true&size=128"
  },
  {
    id: 4,
    role: "UI / UX Designer",
    company: "Geetik Creative 技達創意",
    period: "Jul 2016 - May 2018",
    description: "Provided web design and SEO services. Communicated with clients to clarify brand positioning and target audiences, ensuring designs met business goals.\n提供網頁設計與 SEO 服務。與客戶溝通釐清品牌定位與目標受眾，確保設計符合商業目標。",
    // Geetik (Black)
    logoUrl: "https://ui-avatars.com/api/?name=GE&background=000000&color=fff&rounded=true&bold=true&size=128"
  }
];

const SKILLS: Skill[] = [
  { category: "Design Tools", items: ["Figma", "Sketch", "Zeplin", "Adobe After Effects", "UI/UX Design"] },
  { category: "Technical", items: ["HTML/CSS", "Design Systems", "Prototyping", "Wireframing"] },
  { category: "Soft Skills", items: ["Cross-functional Collaboration", "User Research", "Project Management", "English (Basic)"] }
];

// --- Helper Components ---

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const SocialLink = ({ href, icon: Icon }: { href: string; icon: React.ElementType }) => (
  <a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 bg-white/50 hover:bg-white rounded-full text-slate-500 hover:text-slate-900 transition-all duration-200 border border-slate-200 shadow-sm hover:scale-110 backdrop-blur-sm"
  >
    <Icon size={20} />
  </a>
);

// --- Background Decorations ---

const BackgroundDecorations = () => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
    {/* Ambient Gradient Orbs */}
    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-pulse-slow transform translate-x-1/2 -translate-y-1/2"></div>
    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-400/5 rounded-full blur-[100px] mix-blend-multiply opacity-70 animate-pulse-slow delay-1000 transform -translate-x-1/3 translate-y-1/3"></div>
    <div className="absolute top-[40%] left-[20%] w-[400px] h-[400px] bg-purple-300/5 rounded-full blur-[80px] mix-blend-multiply opacity-50 animate-pulse-slow delay-2000"></div>
    
    {/* Subtle Grid Overlay */}
    <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] z-0"></div>
  </div>
);

// --- Category Gallery Component (Project 4) ---
const CategoryGallery = ({ feature, onClose }: { feature: any, onClose: () => void }) => {
    const { openLightbox } = useLightbox();

    return (
        <div className="fixed inset-0 z-[60] bg-slate-50 overflow-y-auto animate-in slide-in-from-bottom-10 duration-500">
             <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                 <h2 className="text-2xl font-bold text-slate-900">{feature.title} Gallery</h2>
                 <button onClick={onClose} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
                     <X size={24} className="text-slate-600" />
                 </button>
             </div>
             <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
                 {feature.subFeatures?.map((sub: any, rowIdx: number) => (
                     <div key={rowIdx} className="space-y-6">
                         <div className="mb-6 pl-4 border-l-4 border-primary">
                            <h3 className="text-xl font-bold text-slate-900 whitespace-pre-line">{sub.title}</h3>
                            {sub.subtitle && (
                                <p className="text-slate-500 text-sm mt-1 font-medium">{sub.subtitle}</p>
                            )}
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                             {sub.images.map((img: string, imgIdx: number) => (
                                 <div 
                                    key={imgIdx} 
                                    className="aspect-[6/4] cursor-zoom-in rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group relative bg-slate-200"
                                    onClick={() => openLightbox(sub.images, imgIdx)}
                                 >
                                     <img 
                                        src={img} 
                                        alt={`${sub.title} ${imgIdx + 1}`} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                     />
                                     <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                         <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={32} />
                                     </div>
                                 </div>
                             ))}
                         </div>
                     </div>
                 ))}
             </div>
        </div>
    );
};

// --- Navigation Component ---

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    if (!isHome) {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled ? 'bg-white/80 backdrop-blur-xl border-slate-200/50 py-4 shadow-sm' : 'bg-transparent border-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between relative z-50">
        <Link to="/" className="text-xl font-bold tracking-tighter relative z-20 text-slate-900 group">
          JESSICA<span className="text-primary group-hover:text-cyan-400 transition-colors">.YIN</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <button onClick={() => handleScrollTo('about')} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">About</button>
          
          {/* Dropdown Menu for Work */}
          <div className="relative group">
            <button 
              onClick={() => handleScrollTo('work')}
              className="flex items-center space-x-1 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-2"
            >
              <span>Work</span>
              <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
            </button>
            
            {/* Dropdown Content */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
              <div className="bg-white/90 border border-slate-100/50 rounded-xl p-2 w-64 shadow-xl backdrop-blur-xl ring-1 ring-black/5">
                {PROJECTS.map((project) => (
                  <Link 
                    key={project.id}
                    to={`/project/${project.id}`}
                    className="block px-4 py-3 rounded-lg hover:bg-slate-50/50 text-sm text-slate-600 hover:text-primary transition-colors"
                  >
                    {project.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <button onClick={() => handleScrollTo('experience')} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Experience</button>
          <button onClick={() => handleScrollTo('contact')} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Contact</button>
        </div>
        
        <button onClick={() => handleScrollTo('contact')} className="px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
          Get in Touch
        </button>
      </div>
    </nav>
  );
};

// --- Page Components ---

const Home = () => {
  const { openLightbox } = useLightbox();

  return (
    <div className="relative">
      <BackgroundDecorations />
      
      <div className="relative z-10 animate-in fade-in duration-500">
        
        {/* Merged Hero & About Section */}
        <section id="about" className="min-h-screen flex items-center pt-32 pb-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
            <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-[2.5rem] p-8 md:p-12 lg:p-16 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
              
              {/* Glass Reflection Effect */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-50"></div>
             

              {/* Bottom: Bio & Image Side-by-Side */}
              <div className="flex flex-col md:flex-row gap-12 items-start">
                 {/* Left: Smaller Portrait Image */}
                 <div className="w-full md:w-64 lg:w-80 shrink-0">
                    <div 
                        className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/50 relative group cursor-zoom-in"
                        onClick={() => openLightbox(["https://picsum.photos/800/1200?random=99"])}
                    >
                       <img 
                         src="https://picsum.photos/800/1200?random=99" 
                         alt="Jessica Yin" 
                         className="absolute inset-0 w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" 
                       />
                       <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl"></div>
                       <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <ZoomIn className="text-white drop-shadow-lg" size={32}/>
                       </div>
                    </div>
                 </div>

                 {/* Right: Narrative Bio Content */}
                 <div className="flex-1 space-y-8">
                    <div className="flex items-center gap-5">
                      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                        Hey, I'm Jessica.
                      </h2>
                      
                    </div>
                    
                    <div className="text-lg md:text-xl leading-relaxed text-slate-600 space-y-6">
                      <p className="whitespace-pre-line">
                          Living and creating in Taiwan. I grew up with a passion for art and technology, and now I channel that into crafting digital experiences that matter.
                          {'\n'}生活與創作於台灣。我從小熱愛藝術與科技，現在將這份熱情轉化為打造具有影響力的數位體驗。
                      </p>
                      <p className="whitespace-pre-line">
                          I'm a <strong className="text-slate-900 font-semibold bg-primary/10 px-1 rounded">Senior Product Designer</strong> with over 8 years of experience, specializing in complex system design and mobile interactions. My approach to design is clean, organic, and logical. I aim to spark joy and better the world by thinking outside the box.
                          {'\n'}我是一名擁有超過 8 年經驗的資深產品設計師，專精於複雜系統設計與移動端互動。我的設計風格簡潔、有機且具邏輯性。
                      </p>
                      <p className="whitespace-pre-line">
                          I believe excellent design is like <strong className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-500 font-bold">flowing water</strong>—although invisible and formless, it brings a comfortable and seamless experience.
                          {'\n'}我認為優秀的設計如同流動的水，雖然隱於無形，卻能帶來舒適順暢的體驗。
                      </p>
                    </div>

                    {/* Highlight Cards & CTAs */}
                    <div className="space-y-8 pt-8 border-t border-slate-100">
                       {/* Cards */}
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           <div className="p-6 bg-white/50 rounded-2xl border border-white hover:border-primary/30 shadow-sm hover:shadow-lg transition-all duration-300 group">
                              <div className="flex items-center gap-3 mb-3">
                                 <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                                   <Users className="text-primary" size={20} />
                                 </div>
                                 <h3 className="font-bold text-slate-900">Team Collaboration</h3>
                              </div>
                              <p className="text-slate-500 text-sm leading-relaxed whitespace-pre-line">
                                Adept at working closely with PMs and engineers to define requirements.
                                {'\n'}擅長與 PM 及工程師緊密協作定義需求。
                              </p>
                           </div>
                           
                           <div className="p-6 bg-white/50 rounded-2xl border border-white hover:border-cyan-400/30 shadow-sm hover:shadow-lg transition-all duration-300 group">
                              <div className="flex items-center gap-3 mb-3">
                                 <div className="p-2 bg-cyan-400/10 rounded-lg group-hover:bg-cyan-400/20 transition-colors">
                                    <Lightbulb className="text-cyan-400" size={20} />
                                 </div>
                                 <h3 className="font-bold text-slate-900">Resource Optimization</h3>
                              </div>
                              <p className="text-slate-500 text-sm leading-relaxed whitespace-pre-line">
                                 Balancing user needs and development costs within constraints.
                                 {'\n'}在限制條件下平衡使用者需求與開發成本。
                              </p>
                           </div>
                       </div>

                       {/* Buttons */}
                       <div className="flex flex-col sm:flex-row gap-4">
                          <button 
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="group flex items-center justify-center space-x-2 px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
                          >
                            <span>View Portfolio</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </button>
                          <a href="https://jessicayin.framer.website/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 px-8 py-4 bg-white/50 text-slate-900 border border-slate-200 rounded-full font-semibold hover:bg-white transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 backdrop-blur-sm">
                            <span>My Framer Site</span>
                            <ExternalLink size={16} />
                          </a>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Skills */}
        <Section id="experience">
          <div className="flex flex-col gap-24">
            
            {/* Experience Column */}
            <div className="space-y-10 w-full">
              <div className="flex items-center space-x-4 mb-8">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                  <Briefcase className="text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Experience</h2>
              </div>
              
              <div className="space-y-8 relative border-l-2 border-slate-200/60 ml-3 pl-8 sm:pl-10">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="relative group">
                    <div className="absolute -left-[45px] sm:-left-[53px] top-1 w-5 h-5 rounded-full bg-white border-2 border-slate-300 group-hover:border-primary group-hover:scale-125 transition-all z-10 shadow-sm"></div>
                    
                    <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white/60 hover:bg-white rounded-2xl border border-transparent hover:border-slate-100 hover:shadow-lg transition-all duration-300 backdrop-blur-sm">
                      {/* Logo */}
                      {exp.logoUrl && (
                        <img 
                          src={exp.logoUrl} 
                          alt={exp.company} 
                          className="w-14 h-14 rounded-xl object-contain bg-white border border-slate-100 p-1 shrink-0 shadow-sm group-hover:shadow-md transition-shadow" 
                        />
                      )}

                      <div className="flex-1">
                        <div className="flex flex-col gap-1 mb-4">
                           {/* 1. Company Name (Top) */}
                           <div className="text-slate-700 font-bold flex items-center gap-1 text-lg">
                               {exp.company}
                               {exp.id === 2 && (
                                   <a href="https://elkroom.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-cyan-500 transition-colors">
                                       <ExternalLink size={14} />
                                   </a>
                               )}
                           </div>
                           
                           {/* 2. Role (Middle) */}
                           <h3 className="text-xl font-bold text-slate-900 leading-tight">{exp.role}</h3>
                           
                           {/* 3. Period (Bottom) */}
                           <div className="text-sm font-bold tracking-wider text-primary uppercase">{exp.period}</div>
                        </div>
                        <p className="text-slate-500 leading-relaxed text-sm whitespace-pre-line group-hover:text-slate-600 transition-colors border-t border-slate-100 pt-3 mt-1">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Column */}
            <div className="space-y-10 w-full">
              <div className="flex items-center space-x-4 mb-8">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                  <Layers className="text-cyan-400" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Skills</h2>
              </div>

              <div className="grid gap-6">
                {SKILLS.map((skillGroup, idx) => (
                  <div key={idx} className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-white shadow-sm hover:shadow-md hover:border-cyan-100 transition-all duration-300">
                    <h3 className="text-lg font-bold mb-4 text-slate-900 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                      {skillGroup.category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((item) => (
                        <span key={item} className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 hover:border-cyan-300 hover:shadow-sm transition-all cursor-default select-none">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </Section>

        {/* Portfolio Grid */}
        <Section id="work">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 tracking-tight">Product Design</h2>
              <p className="text-slate-500 whitespace-pre-line text-lg">
                Highlights from my journey in Product & UI/UX Design.
                {'\n'}產品設計與 UI/UX 設計的精選案例。
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {PROJECTS.map((project) => (
              <Link to={`/project/${project.id}`} key={project.id} className="group relative rounded-[2rem] overflow-hidden bg-white aspect-[4/3] cursor-pointer border border-white/50 shadow-lg hover:shadow-2xl transition-all duration-500 block hover:-translate-y-1">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 md:p-10">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs font-bold tracking-widest uppercase mb-4">
                      {project.category}
                    </span>
                    <h3 className="text-3xl font-bold mb-3 text-white">
                      {project.title}
                    </h3>
                    <p className="text-slate-200 text-sm mb-6 line-clamp-2 group-hover:text-white transition-colors whitespace-pre-line">
                      {project.description}
                    </p>
                    <div className="flex items-center space-x-2 text-sm font-bold text-cyan-300">
                      <span>View Case Study</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        {/* Contact Section */}
        <Section id="contact" className="mb-20">
          <div className="bg-white/70 backdrop-blur-xl border border-white rounded-[2.5rem] p-8 md:p-24 overflow-hidden relative text-center shadow-xl hover:shadow-2xl transition-shadow duration-500">
            
            {/* Decorative background blurs inside card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none mix-blend-multiply"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/20 blur-[80px] rounded-full pointer-events-none mix-blend-multiply"></div>

            <div className="relative z-10 flex flex-col items-center justify-center space-y-10 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900 tracking-tight">
                  Let's create something <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">extraordinary.</span>
                </h2>
                <p className="text-xl text-slate-600 whitespace-pre-line font-medium">
                  I'm always open to discussing product design work or partnership opportunities.
                  {'\n'}我隨時歡迎討論產品設計工作或合作機會。
                </p>
                
                <div className="space-y-6 pt-6 flex flex-col items-center w-full">
                  <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <a href="mailto:jessica.yin@example.com" className="group flex items-center justify-center space-x-3 px-8 py-5 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 hover:border-primary/50 shadow-sm hover:shadow-lg transition-all text-slate-900 min-w-[280px]">
                      <div className="p-2 bg-slate-100 rounded-full group-hover:bg-primary/10 transition-colors">
                        <Mail size={20} className="group-hover:text-primary transition-colors text-slate-600"/>
                      </div>
                      <span className="font-semibold">jessica.yin@example.com</span>
                    </a>
                     <a href="tel:0919988272" className="group flex items-center justify-center space-x-3 px-8 py-5 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 hover:border-primary/50 shadow-sm hover:shadow-lg transition-all text-slate-900 min-w-[280px]">
                       <span className="font-semibold">0919-988-272</span>
                    </a>
                  </div>
                  
                  <div className="flex space-x-4 pt-6">
                    <SocialLink href="#" icon={Linkedin} />
                    <SocialLink href="#" icon={Twitter} />
                    <SocialLink href="#" icon={Github} />
                    <SocialLink href="https://www.cakeresume.com/me/jessica-yin" icon={FileText} />
                  </div>
                </div>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
};

// --- Project Page Component ---

const ProjectPage = () => {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === Number(id));
  const [activeSection, setActiveSection] = useState('background');
  const [activeCategory, setActiveCategory] = useState<any | null>(null); // For Project 4 Category Overlay
  
  // Use Global Lightbox
  const { openLightbox } = useLightbox();
  
  // Ref for intersection observer
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset

      // Basic scroll spy logic
      if (project?.details) {
        const sections = ['background', 'userResearch', 'problem', 'hypothesis', 'goals', 'principles', 'designProcess', 'output', 'results', 'reflection'];
        
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element && element.offsetTop <= scrollPosition) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [project]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100; // Offset for sticky header if any
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center text-slate-900">Project not found</div>;
  }

  // --- STANDARD LAYOUT (For other projects) ---
  if (!project.details) {
    return (
      <div className="relative bg-slate-50 min-h-screen">
        <BackgroundDecorations />
        <div className="relative z-10 pt-24 pb-20 animate-in fade-in duration-500">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <Link to="/#work" className="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-900 mb-8 transition-colors group">
              <div className="p-2 bg-white rounded-full shadow-sm group-hover:shadow-md border border-slate-200 transition-all">
                <ArrowLeft size={16} />
              </div>
              <span className="font-medium">Back</span>
            </Link>
            
            <div className="mb-12">
              <span className="inline-block px-3 py-1 bg-white border border-slate-200 rounded-full text-primary font-mono text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">{project.category}</span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 tracking-tight">{project.title}</h1>
              <p className="text-xl text-slate-600 max-w-3xl whitespace-pre-line leading-relaxed">{project.description}</p>
            </div>

            <div 
              className="w-full aspect-video rounded-[2rem] overflow-hidden mb-16 border border-white shadow-xl cursor-zoom-in group relative"
              onClick={() => openLightbox([project.imageUrl])}
            >
              <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                 <ZoomIn className="text-white drop-shadow-lg" size={48} />
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-8 mb-20 p-8 bg-white/60 backdrop-blur-md rounded-2xl border border-white shadow-sm">
              <div>
                <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Role</div>
                <div className="font-bold text-slate-900 text-lg">{project.role}</div>
              </div>
              <div>
                <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Year</div>
                <div className="font-bold text-slate-900 text-lg">{project.year}</div>
              </div>
              <div>
                <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Company</div>
                <div className="font-bold text-slate-900 text-lg">{project.company}</div>
              </div>
              <div>
                <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Tools</div>
                <div className="font-bold text-slate-900 text-lg">{project.tools.join(", ")}</div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-16 mb-24">
              <div className="md:col-span-2 space-y-16">
                <section>
                  <h2 className="text-2xl font-bold mb-6 flex items-center space-x-3 text-slate-900">
                    <span className="w-10 h-1 bg-primary rounded-full"></span>
                    <span>The Challenge</span>
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">{project.challenge}</p>
                </section>
                
                <section>
                  <h2 className="text-2xl font-bold mb-6 flex items-center space-x-3 text-slate-900">
                    <span className="w-10 h-1 bg-cyan-400 rounded-full"></span>
                    <span>The Solution</span>
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">{project.solution}</p>
                </section>
              </div>
              
              <div className="bg-white p-8 rounded-2xl border border-slate-100 h-fit shadow-lg sticky top-32">
                <h3 className="font-bold text-xl mb-6 text-slate-900 flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-500"/>
                  Key Results
                </h3>
                <ul className="space-y-4">
                  {project.results.map((result, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-slate-600 text-sm leading-relaxed">
                      <div className="min-w-1.5 h-1.5 rounded-full bg-green-50 mt-2"></div>
                      <span className="whitespace-pre-line">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    );
  }

  // --- DETAILED LAYOUT (For OXO Game play, Creatier, etc) ---
  
  // Dynamic Nav Items based on available data
  const navItems = [
    project.details.background && { id: 'background', label: '專案背景' },
    project.details.userResearch && { id: 'userResearch', label: '使用者研究' },
    project.details.problem && { id: 'problem', label: '定義問題' },
    project.details.hypothesis && { id: 'hypothesis', label: '建立假設' },
    project.details.goals && { id: 'goals', label: '專案目標' },
    project.details.principles && { id: 'principles', label: '設計原則' },
    project.details.designProcess && { id: 'designProcess', label: '設計重點' },
    (project.details.output || project.details.features) && { id: 'output', label: '設計產出' },
    project.details.projectResults && { id: 'results', label: '專案成果' },
    project.details.reflection && { id: 'reflection', label: '反思與學習' },
  ].filter(Boolean) as { id: string; label: string }[];

  const showSidebar = navItems.length > 1;

  return (
    <div className="relative bg-slate-50 min-h-screen text-slate-900">
       <BackgroundDecorations />
       
       {/* Project 4 Category Overlay */}
       {activeCategory && (
           <CategoryGallery 
             feature={activeCategory} 
             onClose={() => setActiveCategory(null)} 
           />
       )}

       <div className="relative z-10">
       {/* Hero for Case Study */}
       <div className="pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto border-b border-slate-200/50">
        <Link to="/#work" className="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-900 mb-8 transition-colors group">
            <div className="p-2 bg-white rounded-full shadow-sm group-hover:shadow-md border border-slate-200 transition-all">
                <ArrowLeft size={16} />
            </div>
            <span className="font-medium">Back</span>
        </Link>
        <div className="flex items-center gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
           {project.logoUrl && (
             <img src={project.logoUrl} alt={`${project.title} Logo`} className="w-16 h-16 md:w-24 md:h-24 rounded-2xl shadow-xl border border-white bg-white p-1" />
           )}
           <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight">{project.title}</h1>
        </div>
        
        {/* Project Meta / Description */}
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
           <div className="max-w-3xl text-lg text-slate-600 whitespace-pre-line leading-relaxed flex flex-col gap-8">
               <p>{project.description}</p>
               <div className="flex flex-col gap-2 shrink-0">
                 <div className="flex flex-col gap-y-2 text-sm font-medium text-slate-500 bg-white/50 w-fit px-6 py-4 rounded-2xl border border-white shadow-sm backdrop-blur-sm">
                   <div className="flex items-center gap-2">
                       <span className="font-bold text-slate-900">{project.role}</span>
                       <span className="text-slate-300">•</span>
                       <span>{project.year}</span>
                       <span className="text-slate-300">•</span>
                       <span>{project.company}</span>
                   </div>
                   {project.id === 2 && (
                      <a href="https://elkroom.com/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-primary hover:text-cyan-500 transition-colors">
                        <span>elkroom.com</span>
                        <ExternalLink size={12} />
                      </a>
                   )}
                 </div>
               </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left Sidebar Navigation - Only show if enough items */}
          {showSidebar && (
              <div className="hidden lg:block lg:col-span-3">
                 <div className="sticky top-32 space-y-2 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white shadow-lg shadow-slate-200/50">
                   {navItems.map((item) => (
                     <button
                       key={item.id}
                       onClick={() => scrollToSection(item.id)}
                       className={`group flex items-center w-full px-4 py-3 text-left transition-all rounded-xl ${activeSection === item.id ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
                     >
                       <div className={`w-2 h-2 rounded-full mr-3 transition-all duration-300 ${activeSection === item.id ? 'bg-primary scale-125' : 'bg-slate-300 group-hover:bg-slate-400'}`}></div>
                       <span className="text-base">{item.label}</span>
                     </button>
                   ))}
                 </div>
              </div>
          )}

          {/* Right Content Area - Adjust col-span based on sidebar presence */}
          <div className={`col-span-12 ${showSidebar ? 'lg:col-span-9' : 'lg:col-span-12 max-w-6xl mx-auto'} space-y-24`}>
            
            {/* 專案背景 */}
            {project.details.background && (
                <section id="background" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">專案背景</h2>
                  <p className="text-xl leading-relaxed text-slate-600 whitespace-pre-line">{project.details.background}</p>
                </section>
            )}

            {/* 使用者研究 */}
            {project.details.userResearch && (
                <section id="userResearch" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">使用者研究</h2>
                  <div className="bg-white/80 p-8 rounded-3xl border border-white shadow-sm backdrop-blur-sm relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[40px] pointer-events-none"></div>
                     <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line relative z-10">{project.details.userResearch}</p>
                  </div>
                </section>
            )}

            {/* 定義問題 */}
            {project.details.problem && (
                <section id="problem" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">定義問題</h2>
                  <h3 className="text-2xl font-bold mb-8 text-primary flex items-center gap-3">
                    <span className="p-2 bg-primary/10 rounded-lg text-primary"><Quote size={20}/></span>
                    Product Issues
                  </h3>
                  <div className="grid gap-6">
                    {(Array.isArray(project.details.problem) ? project.details.problem : [project.details.problem]).map((item, idx) => (
                      <div key={idx} className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative group overflow-hidden">
                         <div className="absolute top-0 left-0 w-1 h-full bg-primary group-hover:h-full transition-all duration-500"></div>
                         <p className="text-lg text-slate-600 italic whitespace-pre-line relative z-10">"{item}"</p>
                      </div>
                    ))}
                  </div>
                </section>
            )}

            {/* 建立假設 */}
            {project.details.hypothesis && (
                <section id="hypothesis" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">建立假設</h2>
                  <div className="bg-gradient-to-br from-white to-primary/5 border border-primary/20 p-10 rounded-3xl shadow-lg shadow-primary/5">
                     <h3 className="text-xl font-bold mb-4 text-primary flex items-center gap-2">
                       <Lightbulb size={20}/> Hypothesis
                     </h3>
                     <p className="text-xl text-slate-700 whitespace-pre-line font-medium leading-relaxed mb-8">{project.details.hypothesis}</p>
                     
                     {/* Images */}
                     {project.details.hypothesisImages && (
                       <div className="grid md:grid-cols-2 gap-6">
                         {project.details.hypothesisImages.map((img, idx) => (
                           <div 
                            key={idx} 
                            className="rounded-2xl overflow-hidden border border-primary/10 shadow-sm aspect-video cursor-zoom-in group relative"
                            onClick={() => openLightbox(project.details?.hypothesisImages || [], idx)}
                           >
                             <img src={img} alt={`Hypothesis visualization ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                             </div>
                           </div>
                         ))}
                       </div>
                     )}
                  </div>
                </section>
            )}

            {/* 專案目標 */}
            {project.details.goals && (
                <section id="goals" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">專案目標</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {project.details.goals.map((goal, idx) => (
                      <div key={idx} className="bg-white/60 backdrop-blur-sm border border-white p-6 rounded-2xl hover:border-primary/30 transition-all shadow-sm hover:shadow-lg group">
                        <div className="text-5xl font-bold text-slate-100 mb-4 group-hover:text-primary/20 transition-colors">0{idx + 1}</div>
                        <p className="font-medium text-slate-700 whitespace-pre-line text-lg">{goal}</p>
                      </div>
                    ))}
                  </div>
                </section>
            )}

            {/* 設計原則 */}
            {project.details.principles && (
                <section id="principles" className="scroll-mt-32">
                   <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">設計原則</h2>
                   <div className="bg-white/80 backdrop-blur-md border border-white p-10 rounded-3xl shadow-sm relative overflow-hidden">
                     <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
                     <p className="text-lg leading-relaxed whitespace-pre-line text-slate-600 relative z-10">{project.details.principles}</p>
                   </div>
                </section>
            )}

            {/* 設計重點 (New Section) */}
            {project.details.designProcess && (
                <section id="designProcess" className="scroll-mt-32">
                   <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">設計重點</h2>
                   <div className="space-y-6">
                     {project.details.designProcess?.map((process, idx) => (
                       <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-primary/20 transition-all group">
                         <div className="text-xs font-bold text-primary mb-3 tracking-widest uppercase bg-primary/10 w-fit px-2 py-1 rounded">{process.step}</div>
                         <h3 className="text-xl font-bold mb-3 text-slate-900 whitespace-pre-line">{process.title}</h3>
                         <p className="text-slate-600 whitespace-pre-line text-sm leading-relaxed mb-4">{process.description}</p>
                         {/* Render Process Image if available */}
                         {process.imageUrl && (
                           <div 
                            className="mt-6 rounded-xl overflow-hidden border border-slate-100 shadow-sm cursor-zoom-in group/img relative"
                            onClick={() => process.imageUrl && openLightbox([process.imageUrl])}
                           >
                             <img src={process.imageUrl} alt={process.title} className="w-full h-auto object-cover" />
                             <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/10 transition-colors flex items-center justify-center">
                                <ZoomIn className="text-white opacity-0 group-hover/img:opacity-100 transition-opacity" size={32} />
                             </div>
                           </div>
                         )}
                       </div>
                     ))}
                   </div>
                </section>
            )}

            {/* 設計產出 (Main Features) */}
            {(project.details.output || project.details.features) && (
                <section id="output" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">設計產出</h2>
                  {project.details.output && (
                    <p className="text-lg text-slate-600 mb-10 whitespace-pre-line">{project.details.output}</p>
                  )}
                  
                  {/* Feature Grid */}
                  {project.details.features && (
                    <div className="grid md:grid-cols-2 gap-8 mb-20">
                      {project.details.features.map((feature, idx) => (
                        <div key={idx} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-primary/30 transition-all shadow-lg hover:shadow-2xl">
                           {/* Check for Project 4 (Other Works) - Nested Gallery Trigger */}
                           {project.id === 4 && feature.subFeatures ? (
                                /* PROJECT 4: Single Cover Image -> Click to open CategoryGallery */
                                <div 
                                  className="aspect-[3/2] relative cursor-pointer group-hover:scale-[1.02] transition-transform duration-500 overflow-hidden bg-slate-100"
                                  onClick={() => setActiveCategory(feature)}
                                >
                                  {feature.images && feature.images[0] && (
                                      <img 
                                        src={feature.images[0]} 
                                        alt={feature.title} 
                                        className="w-full h-full object-cover" 
                                      />
                                  )}
                                  {/* Badge indicating gallery */}
                                  <div className="absolute bottom-3 right-3 bg-black/50 hover:bg-black/70 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors">
                                    <Images size={14} />
                                    <span>View Collection</span>
                                  </div>
                                </div>
                           ) : feature.images && feature.images.length > 0 ? (
                                /* Standard Grid for other projects if they use multiple images */
                                <div className={`grid gap-1 bg-slate-100 grid-cols-1 sm:grid-cols-2`}>
                                    {feature.images.map((img, i) => (
                                        <div 
                                          key={i} 
                                          className={`aspect-[3/2] overflow-hidden relative cursor-zoom-in group/subimg`}
                                          onClick={() => openLightbox(feature.images || [], i)}
                                        >
                                            <img 
                                              src={img} 
                                              alt={`${feature.title} ${i + 1}`} 
                                              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" 
                                            />
                                            <div className="absolute inset-0 bg-black/0 group-hover/subimg:bg-black/10 transition-colors flex items-center justify-center">
                                                <ZoomIn className="text-white opacity-0 group-hover/subimg:opacity-100 transition-opacity" size={24} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                           ) : (
                               /* Standard Single Image */
                               feature.imageUrl && (
                                   <div 
                                    className={`bg-slate-100 overflow-hidden relative cursor-zoom-in group/singleimg ${project.id === 2 ? 'aspect-[9/16]' : 'aspect-video'}`}
                                    onClick={() => feature.imageUrl && openLightbox([feature.imageUrl])}
                                   >
                                     <img src={feature.imageUrl} alt={feature.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" />
                                     <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                     <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/singleimg:opacity-100 transition-opacity pointer-events-none">
                                        <ZoomIn className="text-white drop-shadow-lg" size={40} />
                                     </div>
                                   </div>
                               )
                           )}
                           
                           <div className="p-8">
                             <h4 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h4>
                             <p className="text-slate-500 whitespace-pre-line leading-relaxed">{feature.description}</p>
                           </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Comparisons / Iterations */}
                  {project.details.iterations && (
                     <div className="space-y-16">
                       <h3 className="text-2xl font-bold text-slate-900">Design Iterations</h3>
                       {project.details.iterations.map((iter, idx) => (
                         <div key={idx} className="space-y-6">
                           <h4 className="text-xl font-semibold text-primary">{iter.title}</h4>
                           <p className="text-slate-600 whitespace-pre-line text-lg">{iter.description}</p>
                           
                           {/* New Refined Comparison Layout */}
                           <div className="grid md:grid-cols-2 gap-8 lg:gap-12 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                              {/* Before Column */}
                              <div className="space-y-4">
                                  <div className="flex items-center gap-3 mb-2">
                                      <div className="p-1.5 bg-red-50 rounded-full text-red-500">
                                        <XCircle size={24} strokeWidth={2.5} />
                                      </div>
                                      <span className="text-xl font-bold text-slate-900">Before</span>
                                  </div>
                                  <p className="text-slate-500 leading-relaxed whitespace-pre-line text-sm pl-1">{iter.before}</p>
                                  {iter.beforeImage && (
                                    <div 
                                        className={`w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm group relative cursor-zoom-in ${project.id === 2 ? 'aspect-[9/16]' : 'aspect-[4/3]'}`}
                                        onClick={() => iter.beforeImage && openLightbox([iter.beforeImage])}
                                    >
                                        <img src={iter.beforeImage} alt="Before" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ZoomIn className="text-white drop-shadow-md" size={32} />
                                        </div>
                                    </div>
                                  )}
                              </div>

                              {/* After Column */}
                              <div className="space-y-4">
                                  <div className="flex items-center gap-3 mb-2">
                                      <div className="p-1.5 bg-green-50 rounded-full text-green-500">
                                        <CheckCircle2 size={24} strokeWidth={2.5} />
                                      </div>
                                      <span className="text-xl font-bold text-slate-900">After</span>
                                  </div>
                                  <p className="text-slate-800 font-medium leading-relaxed whitespace-pre-line text-sm pl-1">{iter.after}</p>
                                  {iter.afterImage && (
                                    <div 
                                        className={`w-full rounded-2xl overflow-hidden border border-green-200 shadow-md ring-4 ring-green-50 relative cursor-zoom-in group ${project.id === 2 ? 'aspect-[9/16]' : 'aspect-[4/3]'}`}
                                        onClick={() => iter.afterImage && openLightbox([iter.afterImage])}
                                    >
                                        <img src={iter.afterImage} alt="After" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ZoomIn className="text-white drop-shadow-md" size={32} />
                                        </div>
                                    </div>
                                  )}
                              </div>
                           </div>
                         </div>
                       ))}
                     </div>
                  )}
                </section>
            )}

            {/* 專案成果 */}
            {project.details.projectResults && (
                <section id="results" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">專案成果</h2>
                  <ul className="space-y-6">
                    {project.details.projectResults.map((res, idx) => (
                       <li key={idx} className="flex items-start space-x-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                         <div className="w-8 h-8 rounded-full bg-green-50 text-green-500 flex items-center justify-center font-bold text-sm shrink-0 border border-green-100">
                           ✓
                         </div>
                         <p className="text-lg text-slate-700 pt-0.5 whitespace-pre-line">{res}</p>
                       </li>
                    ))}
                  </ul>
                </section>
            )}

            {/* 反思與學習 */}
            {project.details.reflection && (
                <section id="reflection" className="scroll-mt-32 mb-24">
                  <h2 className="text-3xl font-bold mb-6 text-slate-900 lg:hidden">反思與學習</h2>
                  <div className="relative bg-gradient-to-r from-slate-900 to-slate-800 text-white p-10 rounded-[2.5rem] shadow-2xl overflow-hidden">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
                     <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-[80px]"></div>
                     <div className="relative z-10 flex gap-6">
                       <Quote className="text-white/30 shrink-0" size={40} />
                       <p className="text-xl italic text-white/90 leading-relaxed whitespace-pre-line font-light">"{project.details.reflection}"</p>
                     </div>
                  </div>
                </section>
            )}

          </div>
        </div>
      </div>
      <Footer />
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="py-12 text-center border-t border-slate-200 mt-auto bg-white/60 backdrop-blur-md relative z-10">
    <div className="max-w-7xl mx-auto px-6">
       <Link to="/" className="text-2xl font-bold tracking-tighter text-slate-900 mb-6 block opacity-50 hover:opacity-100 transition-opacity">
          JESSICA<span className="text-primary">.YIN</span>
        </Link>
       <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Jessica Yin. All rights reserved.</p>
    </div>
  </footer>
);

// --- Main App with Router ---

export default function App() {
  return (
    <Router>
      <LightboxProvider>
        <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-primary/30 selection:text-slate-900">
            <ScrollToTop />
            <NavBar />
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectPage />} />
            </Routes>
        </div>
      </LightboxProvider>
    </Router>
  );
}
