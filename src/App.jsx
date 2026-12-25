import {
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import "./App.css";

import Home from "./pages/Home";
import Interaction from "./pages/Interaction";
import Report from "./pages/Report";
import News from "./pages/News";
import DrugLookup from "./pages/DrugLookup";
import Allergy from "./pages/Allergy";
import DrugSubstitution from "./pages/DrugSubstitution";
import Guidelines from "./pages/Guidelines";

import {
  House,
  Search,
  BookOpen,
  ArrowLeftRight,
  Pill,
  Syringe,
  BookHeart,
  X,
  Send,
  Bot,
  ClipboardList,
  Newspaper,
  UserRound,
  Hospital,
  HeartPulse,
  Menu,
  Minus,
  Paperclip,
  Link2,
  FileText,
  Calculator,
  AlertTriangle,
  Info,
} from "lucide-react";


/* =====================================================
   MENU
===================================================== */

const menuItems = [
  {
    path: "/",
    label: "Trang chủ",
    icon: House,
    end: true,
  },
  {
    path: "/news",
    label: "Tin mới",
    icon: Newspaper,
  },
  {
    path: "/drug-lookup",
    label: "Tra cứu thuốc",
    icon: Search,
  },
  {
    path: "/icd10",
    label: "ICD-10",
    icon: BookOpen,
  },
  {
    path: "/report",
    label: "Báo cáo Dược",
    icon: ClipboardList,
  },
  {
    path: "/interaction",
    label: "Tương tác thuốc",
    icon: ArrowLeftRight,
  },
  {
    path: "/drug-substitution",
    label: "Thay thế thuốc",
    icon: Pill,
  },
  {
    path: "/allergy",
    label: "Dị ứng thuốc",
    icon: Syringe,
  },
  {
    path: "/guidelines",
    label: "Hướng dẫn điều trị",
    icon: BookHeart,
  },
];


/* =====================================================
   RXCLIPHA AI - QUICK ACTIONS
===================================================== */

const rxAiActions = [
  {
    title: "Tra cứu thuốc",
    subtitle: "Thông tin, liều dùng, lưu ý",
    icon: Search,
    color: "blue",
    prompt: "Tra cứu thông tin thuốc",
  },
  {
    title: "Tương tác thuốc",
    subtitle: "Kiểm tra DDI",
    icon: Link2,
    color: "pink",
    prompt: "Kiểm tra tương tác thuốc",
  },
  {
    title: "Hướng dẫn điều trị",
    subtitle: "Theo phác đồ, guideline",
    icon: FileText,
    color: "green",
    prompt: "Tìm hướng dẫn điều trị",
  },
  {
    title: "Tính liều & Clinical Scores",
    subtitle: "CrCl, CHA₂DS₂-VASc, ...",
    icon: Calculator,
    color: "purple",
    prompt: "Tính liều thuốc hoặc Clinical Score",
  },
  {
    title: "Thay thế thuốc",
    subtitle: "Hoạt chất tương đương",
    icon: ArrowLeftRight,
    color: "orange",
    prompt: "Tìm thuốc thay thế",
  },
  {
    title: "ADR & Dị ứng",
    subtitle: "Cảnh báo, xử trí",
    icon: AlertTriangle,
    color: "red",
    prompt: "Tra cứu ADR và dị ứng thuốc",
  },
];

const rxAiSuggestions = [
  "Paracetamol liều người lớn",
  "Tương tác Warfarin + NSAID",
  "Liều Vancomycin",
];


/* =====================================================
   MENU LINK
===================================================== */

function MenuLink({
  item,
  onClick,
}) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.end}
      onClick={onClick}
      className={({ isActive }) =>
        isActive ? "active" : ""
      }
    >
      <Icon size={20} />

      <span>
        {item.label}
      </span>
    </NavLink>
  );
}


/* =====================================================
   RXCLIPHA AI MASCOT
===================================================== */

function RxAiMascot({
  small = false,
}) {
  return (
    <div
      className={
        small
          ? "rx-ai-mascot rx-ai-mascot-small"
          : "rx-ai-mascot"
      }
    >
      <div className="rx-ai-mascot-glow" />

      <div className="rx-ai-robot">
        <div className="rx-ai-robot-head">
          <div className="rx-ai-robot-face">
            <span />
            <span />
            <div className="rx-ai-robot-smile">
              ⌣
            </div>
          </div>
        </div>

        <div className="rx-ai-robot-body">
          <div className="rx-ai-robot-plus">
            +
          </div>
        </div>
      </div>

      {!small && (
        <>
          <span className="rx-ai-spark spark-one">
            +
          </span>

          <span className="rx-ai-spark spark-two">
            •
          </span>

          <span className="rx-ai-spark spark-three">
            •
          </span>
        </>
      )}
    </div>
  );
}


/* =====================================================
   APP
===================================================== */

function App() {

  /* ===================================================
     CHAT STATE
  =================================================== */

  const [openChat, setOpenChat] =
    useState(false);

  const [chatMinimized, setChatMinimized] =
    useState(false);

  const [chatMessage, setChatMessage] =
    useState("");


  /* ===================================================
     MOBILE MENU
  =================================================== */

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);


  /* ===================================================
     LOCATION
  =================================================== */

  const location =
    useLocation();


  /* ===================================================
     TỰ ĐỘNG ĐÓNG MENU KHI CHUYỂN TRANG
  =================================================== */

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);


  /* ===================================================
     KHÓA SCROLL BODY KHI MENU MOBILE MỞ
  =================================================== */

  useEffect(() => {

    if (mobileMenuOpen) {
      document.body.style.overflow =
        "hidden";
    } else {
      document.body.style.overflow =
        "";
    }

    return () => {
      document.body.style.overflow =
        "";
    };

  }, [mobileMenuOpen]);


  /* ===================================================
     CHAT FUNCTIONS
  =================================================== */

  const openRxAi = () => {
    setOpenChat(true);
    setChatMinimized(false);
  };


  const closeRxAi = () => {
    setOpenChat(false);
    setChatMinimized(false);
  };


  const toggleRxAi = () => {
    if (openChat) {
      closeRxAi();
    } else {
      openRxAi();
    }
  };


  const handleRxAiPrompt = (prompt) => {
    setChatMessage(prompt);
  };


  const sendRxAiMessage = () => {

    if (!chatMessage.trim()) {
      return;
    }

    /*
      TODO:
      Kết nối API RxCliPha AI tại đây.

      Ví dụ sau này:

      await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({
          message: chatMessage
        })
      });
    */

    console.log(
      "RxCliPha AI:",
      chatMessage
    );

    setChatMessage("");
  };


  /* ===================================================
     RETURN
  =================================================== */

  return (
    <div className="app">

      {/* =====================================================
          DESKTOP SIDEBAR
      ===================================================== */}

      <aside className="sidebar">

        <div className="logo">

          <div className="logo-icon">
            <strong>eRx</strong>
          </div>

          <div>
            <h2>
              RxCliPha
            </h2>

            <p>
              Rx Dược lâm sàng
            </p>
          </div>

        </div>


        <nav>

          {menuItems.map(
            (item) => (
              <MenuLink
                key={item.path}
                item={item}
              />
            )
          )}

        </nav>

      </aside>


      {/* =====================================================
          MOBILE OVERLAY
      ===================================================== */}

      {mobileMenuOpen && (

        <div
          className="mobile-overlay"
          onClick={() =>
            setMobileMenuOpen(false)
          }
        />

      )}


      {/* =====================================================
          MOBILE SIDEBAR
      ===================================================== */}

      <aside
        className={
          mobileMenuOpen
            ? "mobile-sidebar mobile-sidebar-open"
            : "mobile-sidebar"
        }
      >

        {/* HEADER */}

        <div className="mobile-sidebar-header">

          <div className="mobile-logo">

            <div className="mobile-logo-icon">
              <strong>eRx</strong>
            </div>

            <div>

              <strong>
                RxCliPha
              </strong>

              <span>
                Rx Dược lâm sàng
              </span>

            </div>

          </div>


          <button
            className="mobile-close-button"
            onClick={() =>
              setMobileMenuOpen(false)
            }
            aria-label="Đóng menu"
          >
            <X size={22} />
          </button>

        </div>


        {/* MENU */}

        <nav className="mobile-nav">

          {menuItems.map(
            (item) => (
              <MenuLink
                key={item.path}
                item={item}
                onClick={() =>
                  setMobileMenuOpen(false)
                }
              />
            )
          )}

        </nav>


        {/* FOOTER */}

        <div className="mobile-sidebar-footer">

          <div className="mobile-footer-icon">
            <HeartPulse size={18} />
          </div>

          <div>

            <strong>
              RxCliPha
            </strong>

            <span>
              Dược lâm sàng ngoại trú
            </span>

          </div>

        </div>

      </aside>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="content">


        {/* =================================================
            MOBILE TOP BAR
        ================================================= */}

        <div className="mobile-topbar">

          <div className="mobile-topbar-left">

            <div className="mobile-top-logo">
              <strong>eRx</strong>
            </div>

            <div className="mobile-top-text">

              <strong>
                RxCliPha
              </strong>

              <span>
                Rx Dược lâm sàng
              </span>

            </div>

          </div>


          <button
            className="mobile-menu-button"
            onClick={() =>
              setMobileMenuOpen(true)
            }
            aria-label="Mở menu"
          >
            <Menu size={25} />
          </button>

        </div>


        {/* =================================================
            DESKTOP HEADER
        ================================================= */}

        <header>

          <div className="header-info">


            {/* NGƯỜI PHÁT TRIỂN */}

            <div className="header-card">

              <div className="header-icon">

                <UserRound
                  size={25}
                />

              </div>

              <div className="header-text">

                <span>
                  Phát triển bởi
                </span>

                <strong>
                  DS. Nguyễn Duy Anh
                </strong>

              </div>

            </div>


            {/* ĐƯỜNG PHÂN CÁCH */}

            <div className="header-divider">
            </div>


            {/* ĐƠN VỊ */}

            <div className="header-card">

              <div className="header-icon">

                <Hospital
                  size={25}
                />

              </div>

              <div className="header-text">

                <strong>
                  Khoa Dược
                </strong>

                <span>
                  Bệnh viện Đa Khoa Bình Thạnh
                </span>

              </div>

            </div>


            {/* ĐƯỜNG PHÂN CÁCH */}

            <div className="header-divider">
            </div>


            {/* MÔ TẢ RXCLIPHA */}

            <div className="header-card platform-card">

              <div className="header-icon">

                <HeartPulse
                  size={30}
                />

              </div>

              <div className="header-text">

                <strong>
                  Nền tảng thông tin thuốc
                </strong>

                <span>
                  & Dược lâm sàng ngoại trú
                </span>

              </div>

            </div>

          </div>

        </header>


        {/* =================================================
            ROUTES
        ================================================= */}

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/drug-lookup"
            element={<DrugLookup />}
          />

          <Route
            path="/interaction"
            element={<Interaction />}
          />

          <Route
            path="/report"
            element={<Report />}
          />

          <Route
            path="/news"
            element={<News />}
          />

          <Route
            path="/allergy"
            element={<Allergy />}
          />

          <Route
            path="/drug-substitution"
            element={<DrugSubstitution />}
          />

          <Route
            path="/guidelines"
            element={<Guidelines />}
          />

        </Routes>

      </main>


      {/* =====================================================
          RXCLIPHA AI CHAT
      ===================================================== */}

      {openChat && (

        <div
          className={
            chatMinimized
              ? "rx-ai-chat rx-ai-chat-minimized"
              : "rx-ai-chat"
          }
        >

          {/* =================================================
              CHAT HEADER
          ================================================= */}

          <div className="rx-ai-header">

            <div className="rx-ai-header-left">

              <div className="rx-ai-header-avatar">

                <RxAiMascot small />

              </div>


              <div>

                <div className="rx-ai-title">

                  RxCliPha

                  <span>
                    AI
                  </span>

                </div>


                <div className="rx-ai-subtitle">

                  <i />

                  Trợ lý Dược lâm sàng
                  thông minh

                </div>

              </div>

            </div>


            <div className="rx-ai-header-actions">

              <button
                type="button"
                onClick={() =>
                  setChatMinimized(
                    !chatMinimized
                  )
                }
                aria-label="Thu nhỏ"
              >
                <Minus size={21} />
              </button>


              <button
                type="button"
                onClick={closeRxAi}
                aria-label="Đóng"
              >
                <X size={23} />
              </button>

            </div>

          </div>


          {!chatMinimized && (

            <>

              {/* =================================================
                  CHAT CONTENT
              ================================================= */}

              <div className="rx-ai-body-content">


                {/* WELCOME */}

                <div className="rx-ai-welcome">

                  <div className="rx-ai-welcome-avatar">

                    <RxAiMascot small />

                  </div>


                  <div className="rx-ai-welcome-message">

                    <h3>

                      👋 Xin chào!
                      Tôi là{" "}

                      <b>
                        RxCliPha AI
                      </b>

                    </h3>


                    <p>

                      Trợ lý Dược lâm sàng
                      của bạn. Tôi có thể hỗ
                      trợ tra cứu thuốc, tương
                      tác thuốc, hướng dẫn điều
                      trị, đánh giá liều, theo
                      dõi ADR và nhiều hơn nữa.

                    </p>


                    <p className="question">

                      Bạn cần tôi hỗ trợ gì hôm nay?

                    </p>

                  </div>

                </div>


                {/* QUICK ACTIONS */}

                <div className="rx-ai-actions-grid">

                  {rxAiActions.map(
                    (item, index) => {

                      const Icon =
                        item.icon;

                      return (

                        <button
                          type="button"
                          className={`rx-ai-action ${item.color}`}
                          key={index}
                          onClick={() =>
                            handleRxAiPrompt(
                              item.prompt
                            )
                          }
                        >

                          <div className="action-icon">

                            <Icon
                              size={24}
                              strokeWidth={2.1}
                            />

                          </div>


                          <div className="action-text">

                            <strong>
                              {item.title}
                            </strong>

                            <span>
                              {item.subtitle}
                            </span>

                          </div>

                        </button>

                      );

                    }
                  )}

                </div>

              </div>


              {/* =================================================
                  CHAT INPUT
              ================================================= */}

              <div className="rx-ai-input-area">


                <div className="rx-ai-input-box">

                  <button
                    type="button"
                    className="attachment-button"
                    aria-label="Đính kèm"
                  >

                    <Paperclip
                      size={20}
                    />

                  </button>


                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) =>
                      setChatMessage(
                        e.target.value
                      )
                    }
                    onKeyDown={(e) => {

                      if (
                        e.key === "Enter"
                      ) {
                        sendRxAiMessage();
                      }

                    }}
                    placeholder="Nhập câu hỏi của bạn..."
                  />


                  <button
                    type="button"
                    className="send-button"
                    onClick={
                      sendRxAiMessage
                    }
                    aria-label="Gửi"
                  >

                    <Send size={19} />

                  </button>

                </div>


                {/* SUGGESTIONS */}

                <div className="rx-ai-suggestions">

                  {rxAiSuggestions.map(
                    (item, index) => (

                      <button
                        type="button"
                        key={index}
                        onClick={() =>
                          handleRxAiPrompt(
                            item
                          )
                        }
                      >
                        {item}
                      </button>

                    )
                  )}

                </div>


                {/* DISCLAIMER */}

                <div className="rx-ai-disclaimer">

                  <Info size={15} />

                  <span>

                    RxCliPha AI có thể mắc
                    sai sót. Vui lòng kiểm tra
                    lại thông tin với nguồn
                    chính thống.

                  </span>

                </div>

              </div>

            </>

          )}

        </div>

      )}


      {/* =====================================================
          RXCLIPHA AI FLOATING BUTTON
      ===================================================== */}

      {!openChat && (

        <button
          type="button"
          className="rx-ai-launcher"
          onClick={toggleRxAi}
          aria-label="Mở RxCliPha AI"
        >

          <RxAiMascot />

          <div className="rx-ai-brand">

            <span>
              RxCliPha
            </span>

            <strong>
              AI
            </strong>

          </div>

          <span className="rx-ai-online" />

        </button>

      )}

    </div>
  );
}


export default App;