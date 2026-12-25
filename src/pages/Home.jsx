import "./Home.css";
import { Link } from "react-router-dom";

import {
  Search,
  BookOpen,
  ArrowLeftRight,
  Pill,
  Syringe,
  ClipboardList,
  BookHeart,
  ChevronRight,
  Bell,
  CalendarDays,
  PackageX,
  Clock3,
  PackagePlus,
  TriangleAlert,
  Info,
  ShieldCheck,
  Activity,
  Stethoscope,
  FileText,
  HeartPulse,
  Database,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";

/* =========================================================
   GOOGLE SHEETS
   DÙNG ĐÚNG CƠ CHẾ ĐANG CHẠY Ở News.jsx
========================================================= */

const API_URL =
  "https://script.google.com/macros/s/AKfycbzX_ibLbT_-rz6f5z6i_MV5am4B_lEWwR6hwdpqVj3QYNljZC9SJ00Uvx2-y4pmLpnWDg/exec";


/* =========================================================
   CÔNG CỤ TRA CỨU NHANH
========================================================= */

const quickTools = [
  {
    title: "Tra cứu thuốc",
    description: "Thông tin thuốc chi tiết",
    icon: Pill,
    color: "blue",
    path: "/drug-lookup",
  },

  {
    title: "Tương tác thuốc",
    description: "Kiểm tra tương tác",
    icon: ArrowLeftRight,
    color: "green",
    path: "/interaction",
  },

  {
    title: "Dị ứng thuốc",
    description: "Cảnh báo dị ứng",
    icon: Syringe,
    color: "red",
    path: "/allergy",
  },

  {
    title: "Thay thế thuốc",
    description: "Gợi ý thuốc thay thế",
    icon: ArrowLeftRight,
    color: "purple",
    path: "/drug-substitution",
  },

  {
    title: "ICD-10",
    description: "Tra cứu mã ICD-10",
    icon: BookOpen,
    color: "orange",
    path: "/icd10",
  },

  {
    title: "Hướng dẫn",
    description: "Tra cứu phác đồ",
    icon: BookHeart,
    color: "cyan",
    path: "/guidelines",
  },

  {
    title: "Báo cáo Dược",
    description: "Biểu mẫu & báo cáo",
    icon: ClipboardList,
    color: "pink",
    path: "/report",
  },
];


/* =========================================================
   TỪ KHÓA PHỔ BIẾN
========================================================= */

const popularKeywords = [
  "đái tháo đường",
  "tăng huyết áp",
  "rối loạn lipid",
  "kháng sinh",
  "suy thận",
  "prednison",
];


/* =========================================================
   ICON TIN MỚI
========================================================= */

function getNewsIcon(group) {
  const value = String(group || "").trim();

  if (
    value ===
    "Thuốc hết số lượng, gián đoạn cung ứng"
  ) {
    return PackageX;
  }

  if (value === "Thuốc chậm sử dụng") {
    return Clock3;
  }

  if (value === "Thuốc mới") {
    return PackagePlus;
  }

  if (value === "ADR/Thu hồi thuốc") {
    return TriangleAlert;
  }

  if (value === "Lưu ý khi dùng thuốc") {
    return Info;
  }

  return Bell;
}


/* =========================================================
   FORMAT NGÀY
========================================================= */

function formatDate(value) {
  if (!value) return "";

  const text = String(value).trim();

  if (!text) return "";

  const date = new Date(text);

  if (!Number.isNaN(date.getTime())) {
    return date.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "Asia/Ho_Chi_Minh",
    });
  }

  const isoMatch = text.match(
    /^(\d{4})-(\d{2})-(\d{2})/
  );

  if (isoMatch) {
    return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
  }

  const vnMatch = text.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/
  );

  if (vnMatch) {
    return `${vnMatch[1].padStart(
      2,
      "0"
    )}/${vnMatch[2].padStart(
      2,
      "0"
    )}/${vnMatch[3]}`;
  }

  return text;
}


/* =========================================================
   GIÁ TRỊ NGÀY ĐỂ SẮP XẾP
========================================================= */

function getDateValue(value) {
  if (!value) return 0;

  const text = String(value).trim();

  const isoMatch = text.match(
    /^(\d{4})-(\d{2})-(\d{2})/
  );

  if (isoMatch) {
    return new Date(
      Number(isoMatch[1]),
      Number(isoMatch[2]) - 1,
      Number(isoMatch[3])
    ).getTime();
  }

  const vnMatch = text.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})/
  );

  if (vnMatch) {
    return new Date(
      Number(vnMatch[3]),
      Number(vnMatch[2]) - 1,
      Number(vnMatch[1])
    ).getTime();
  }

  const date = new Date(text);

  if (!Number.isNaN(date.getTime())) {
    return date.getTime();
  }

  return 0;
}


function loadNews() {
  return new Promise((resolve, reject) => {
    const callbackName = "rxcliphaNewsCallback";
    const script = document.createElement("script");

    const timeout = setTimeout(() => {
      cleanup();

      reject(
        new Error(
          "Không thể kết nối đến Google Sheets."
        )
      );
    }, 15000);

    function cleanup() {
      clearTimeout(timeout);

      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }

      try {
        delete window[callbackName];
      } catch {
        window[callbackName] = undefined;
      }
    }

    window[callbackName] = (data) => {
      cleanup();

      if (!Array.isArray(data)) {
        reject(
          new Error(
            "Dữ liệu tin mới không hợp lệ."
          )
        );

        return;
      }

      resolve(data);
    };

    script.onerror = () => {
      cleanup();

      reject(
        new Error(
          "Không thể tải dữ liệu tin mới từ Google Sheets."
        )
      );
    };

    script.src =
      `${API_URL}?type=news&callback=${encodeURIComponent(
        callbackName
      )}&_=${Date.now()}`;

    script.async = true;

    document.body.appendChild(script);
  });
}


/* =========================================================
   HOME
========================================================= */

function Home() {
  const [news, setNews] =
    useState([]);

  const [newsLoading, setNewsLoading] =
    useState(true);

  const [newsError, setNewsError] =
    useState("");

  const [searchValue, setSearchValue] =
    useState("");

  const hasLoadedNews =
    useRef(false);


  /* =======================================================
     LOAD TIN
  ======================================================= */

  useEffect(() => {
    if (hasLoadedNews.current) {
      return;
    }

    hasLoadedNews.current = true;

    let mounted = true;

  async function fetchNews() {
    try {
      setNewsLoading(true);
      setNewsError("");

      const data = await loadNews();

      if (!mounted) return;

      const activeNews = data.filter((item) => {
        const status = String(
          item.TrangThai || ""
        ).trim();

        return status === "Đang hiển thị";
      });

      const sortedNews = [...activeNews].sort(
        (a, b) =>
          getDateValue(b.Ngay) -
          getDateValue(a.Ngay)
      );

      setNews(sortedNews.slice(0, 3));
    } catch (error) {
      console.error(
        "Lỗi tải tin mới:",
        error
      );

      if (!mounted) return;

      setNewsError(
        error.message ||
          "Không thể tải tin mới."
      );
    } finally {
      if (mounted) {
        setNewsLoading(false);
      }
    }
  }

  fetchNews();

  return () => {
    mounted = false;
  };
}, []);


  /* =======================================================
     TÌM KIẾM
  ======================================================= */

  function handleSearchSubmit(event) {
    event.preventDefault();

    const keyword =
      searchValue.trim();

    if (!keyword) {
      return;
    }

    window.location.href =
      `/drug-lookup?search=${encodeURIComponent(
        keyword
      )}`;
  }


  function handleKeywordClick(keyword) {
    setSearchValue(keyword);

    window.location.href =
      `/drug-lookup?search=${encodeURIComponent(
        keyword
      )}`;
  }


  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="home-modern">


      {/* ===================================================
          BACKGROUND DECORATION
      =================================================== */}

      <div className="home-bg-glow home-bg-glow-1"></div>

      <div className="home-bg-glow home-bg-glow-2"></div>

      <div className="home-bg-grid"></div>


      {/* ===================================================
          HERO
      =================================================== */}

      <section className="home-hero">

        <div className="home-hero-content">

          <div className="home-hospital-badge">

            <Stethoscope size={17} />

            <span>
              Bệnh viện Đa khoa Bình Thạnh
            </span>

          </div>


          <div className="home-hero-brand">
            RxCliPha
          </div>


          <h1>
            Thông tin thuốc &
            <br />

            <span>
              Dược lâm sàng ngoại trú
            </span>
          </h1>


          <p>
            Công cụ hỗ trợ Bác sĩ, Điều dưỡng
            và Dược sĩ trong sử dụng thuốc
            dựa trên bằng chứng, an toàn
            và hiệu quả.
          </p>


          {/* SEARCH */}

          <form
            className="home-search"
            onSubmit={
              handleSearchSubmit
            }
          >

            <Search size={24} />

            <input
              type="text"
              value={searchValue}
              onChange={(event) =>
                setSearchValue(
                  event.target.value
                )
              }
              placeholder="Tìm kiếm thuốc, hoạt chất, bệnh lý, hướng dẫn điều trị..."
            />

            <button
              type="submit"
              aria-label="Tìm kiếm"
            >
              <ArrowUpRight
                size={23}
              />
            </button>

          </form>


          {/* KEYWORDS */}

          <div className="home-keywords">

            <strong>
              Từ khóa phổ biến:
            </strong>

            <div className="home-keyword-list">

              {popularKeywords.map(
                (keyword) => (
                  <button
                    key={keyword}
                    type="button"
                    onClick={() =>
                      handleKeywordClick(
                        keyword
                      )
                    }
                  >
                    {keyword}
                  </button>
                )
              )}

            </div>

          </div>

        </div>


        {/* =================================================
            HERO VISUAL
        ================================================= */}

        <div className="home-hero-visual">

          <div className="hero-orbit hero-orbit-1"></div>

          <div className="hero-orbit hero-orbit-2"></div>


          <div className="hero-doctor-card">

            <div className="hero-doctor-icon">
              <Stethoscope size={72} />
            </div>


            <div className="hero-doctor-text">

              <strong>
                Dược lâm sàng
              </strong>

              <span>
                Hỗ trợ quyết định
                điều trị
              </span>

            </div>

          </div>


          <div className="hero-floating-card hero-card-1">

            <div>
              <ShieldCheck size={20} />
            </div>

            <span>
              Thông tin chính xác
            </span>

          </div>


          <div className="hero-floating-card hero-card-2">

            <div>
              <Activity size={20} />
            </div>

            <span>
              Cập nhật liên tục
            </span>

          </div>


          <div className="hero-floating-card hero-card-3">

            <div>
              <HeartPulse size={20} />
            </div>

            <span>
              An toàn người bệnh
            </span>

          </div>


          <div className="hero-pill hero-pill-1">
            <Pill size={25} />
          </div>


          <div className="hero-pill hero-pill-2">
            <FileText size={24} />
          </div>


          <div className="hero-pill hero-pill-3">
            <Database size={23} />
          </div>

        </div>

      </section>


      {/* ===================================================
          QUICK TOOLS
      =================================================== */}

      <section className="home-section">

        <div className="home-section-heading">

          <div>

            <div className="home-heading-title">

              <Sparkles size={21} />

              <h2>
                Công cụ tra cứu nhanh
              </h2>

            </div>


            <p>
              Truy cập nhanh các công cụ
              Dược lâm sàng thường sử dụng
            </p>

          </div>


          <Link
            to="/"
            className="home-view-all"
          >
            Xem tất cả
            <ChevronRight size={18} />
          </Link>

        </div>


        <div className="home-tool-grid">

          {quickTools.map(
            (tool) => {
              const Icon = tool.icon;

              return (
                <Link
                  key={tool.title}
                  to={tool.path}
                  className={`home-tool-card home-tool-${tool.color}`}
                >

                  <div className="home-tool-icon">
                    <Icon size={25} />
                  </div>


                  <div className="home-tool-arrow">
                    <ArrowUpRight
                      size={17}
                    />
                  </div>


                  <h3>
                    {tool.title}
                  </h3>


                  <p>
                    {tool.description}
                  </p>

                </Link>
              );
            }
          )}

        </div>

      </section>


      {/* ===================================================
          LOWER GRID
      =================================================== */}

      <section className="home-lower-grid">


        {/* =================================================
            TIN MỚI
        ================================================= */}

        <div className="home-panel">

          <div className="home-panel-header">

            <div className="home-panel-title">

              <div className="home-panel-icon news">
                <Bell size={20} />
              </div>

              <h2>
                Tin mới
              </h2>

            </div>


            <Link
              to="/news"
              className="home-view-all"
            >
              Xem tất cả
              <ChevronRight size={17} />
            </Link>

          </div>


          <div className="home-news-list">


            {/* LOADING */}

            {newsLoading && (
              <div className="home-empty">

                <Bell size={32} />

                <p>
                  Đang tải thông tin...
                </p>

              </div>
            )}


            {/* ERROR */}

            {!newsLoading &&
              newsError && (
                <div className="home-empty">

                  <TriangleAlert
                    size={32}
                  />

                  <p>
                    {newsError}
                  </p>

                </div>
              )}


            {/* KHÔNG CÓ TIN */}

            {!newsLoading &&
              !newsError &&
              news.length === 0 && (
                <div className="home-empty">

                  <Bell size={32} />

                  <p>
                    Chưa có tin mới.
                  </p>

                </div>
              )}


            {/* DANH SÁCH TIN */}

            {!newsLoading &&
              !newsError &&
              news.length > 0 &&
              news.map((item, index) => {

                const Icon =
                  getNewsIcon(
                    item.Nhom
                  );


                return (
                  <Link
                    key={
                      item.id ||
                      `${item.Ngay}-${item.TieuDe}-${index}`
                    }
                    to={`/news?title=${encodeURIComponent(
                      item.TieuDe || ""
                    )}`}
                    className="home-news-item"
                  >

                    <div className="home-news-image">

                      <Icon size={22} />

                    </div>


                    <div className="home-news-content">

                      <div className="home-news-meta">

                        <span>
                          {item.Nhom ||
                            "Thông báo khoa Dược"}
                        </span>


                        <small>

                          <CalendarDays
                            size={12}
                          />

                          {formatDate(
                            item.Ngay
                          )}

                        </small>

                      </div>


                      <h3>
                        {item.TieuDe}
                      </h3>


                      <p>
                        {item.TomTat ||
                          item.NoiDung ||
                          "Xem thông tin chi tiết."}
                      </p>

                    </div>


                    <ChevronRight
                      className="home-news-chevron"
                      size={20}
                    />

                  </Link>
                );
              })}

          </div>

        </div>


        {/* =================================================
            HƯỚNG DẪN ĐIỀU TRỊ
        ================================================= */}

        <div className="home-panel">

          <div className="home-panel-header">

            <div className="home-panel-title">

              <div className="home-panel-icon guideline">
                <BookHeart size={20} />
              </div>


              <h2>
                Hướng dẫn điều trị nổi bật
              </h2>

            </div>


            <Link
              to="/guidelines"
              className="home-view-all"
            >
              Xem tất cả
              <ChevronRight size={17} />
            </Link>

          </div>


          <Link
            to="/guidelines"
            className="featured-guideline"
          >

            <div className="guideline-illustration">

              <HeartPulse size={60} />

              <div className="guideline-glow"></div>

            </div>


            <div className="guideline-content">

              <div className="guideline-tags">

                <span>
                  Thận - tiết niệu
                </span>


                <small>
                  BMJ · 2024
                </small>

              </div>


              <h3>
                Albumin niệu
              </h3>


              <p>
                Diễn giải kết quả,
                theo dõi và điều trị
                ban đầu.
              </p>


              <span className="guideline-button">

                Xem hướng dẫn

                <ArrowUpRight
                  size={16}
                />

              </span>

            </div>

          </Link>


          <div className="guideline-mini-list">


            <Link to="/guidelines">

              <div className="mini-icon orange">
                <Activity size={19} />
              </div>


              <div>

                <strong>
                  Đái tháo đường type 2
                </strong>


                <span>
                  Bộ Y tế · 2024
                </span>

              </div>


              <ChevronRight size={17} />

            </Link>


            <Link to="/guidelines">

              <div className="mini-icon pink">
                <HeartPulse size={19} />
              </div>


              <div>

                <strong>
                  Tăng huyết áp
                </strong>


                <span>
                  Bộ Y tế · 2025
                </span>

              </div>


              <ChevronRight size={17} />

            </Link>


            <Link to="/guidelines">

              <div className="mini-icon green">
                <Activity size={19} />
              </div>


              <div>

                <strong>
                  Nhiễm khuẩn đường tiết niệu
                </strong>


                <span>
                  IDSA · 2024
                </span>

              </div>


              <ChevronRight size={17} />

            </Link>

          </div>

        </div>

      </section>


      {/* ===================================================
          STATS
      =================================================== */}

      <section className="home-stats">

        <div className="home-stats-heading">

          <div className="home-heading-title">

            <Activity size={21} />

            <h2>
              Số liệu & Cập nhật
            </h2>

          </div>

        </div>


        <div className="home-stat-grid">


          <div className="home-stat-card">

            <div className="home-stat-icon blue">
              <Pill size={23} />
            </div>


            <div>

              <strong>
                8.200+
              </strong>


              <span>
                Thuốc và hoạt chất
              </span>

            </div>


            <small>
              ↗ 3%
            </small>

          </div>


          <div className="home-stat-card">

            <div className="home-stat-icon purple">
              <FileText size={23} />
            </div>


            <div>

              <strong>
                350+
              </strong>


              <span>
                Bài viết chuyên môn
              </span>

            </div>


            <small>
              ↗ 12%
            </small>

          </div>


          <div className="home-stat-card">

            <div className="home-stat-icon green">
              <BookHeart size={23} />
            </div>


            <div>

              <strong>
                120+
              </strong>


              <span>
                Hướng dẫn điều trị
              </span>

            </div>


            <small>
              ↗ 8%
            </small>

          </div>


          <div className="home-stat-card">

            <div className="home-stat-icon cyan">
              <ShieldCheck size={23} />
            </div>


            <div>

              <strong>
                Cập nhật
              </strong>


              <span>
                Từ các nguồn uy tín
              </span>

            </div>


            <small>
              ↻
            </small>

          </div>


        </div>

      </section>

    </div>
  );
}

export default Home;