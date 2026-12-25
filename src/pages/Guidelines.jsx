import { useMemo, useState } from "react";
import {
  Search,
  Download,
  FileText,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  X,
  ZoomIn,
  Image as ImageIcon,
  Lightbulb,
  Link as LinkIcon,
  List,
  Info,
  HeartPulse,
  Stethoscope,
  Activity,
  Wind,
  Bug,
  Brain,
  Utensils,
  Hospital,
  CalendarDays,
  ExternalLink,
} from "lucide-react";

import "./Guidelines.css";

/* =========================================================
   DỮ LIỆU MẪU
   Sau này có thể thay bằng Google Sheets.
========================================================= */

const guidelineData = [
  {
    id: 1,
    group: "Thận - tiết niệu",
    title: "Albumin niệu",
    subtitle: "Diễn giải kết quả, theo dõi và điều trị ban đầu",
    source: "BMJ",
    year: "2024",
    type: "Hướng dẫn quốc tế",
    description:
      "Tóm tắt trực quan về diễn giải UACR, theo dõi, điều trị ban đầu và các trường hợp cần chuyển chuyên khoa thận.",
    infographic: "/guidelines/albuminuria.png",
    pdf: "",
    highlights: [
      "Diễn giải UACR",
      "Theo dõi albumin niệu",
      "Khởi trị điều trị",
      "Khi nào cần chuyển chuyên khoa",
    ],
    keyPoints: [
      "Đánh giá UACR cùng eGFR và bệnh cảnh lâm sàng.",
      "Cần xác định tình trạng tăng albumin niệu dai dẳng trước khi kết luận bệnh thận mạn.",
      "Cân nhắc chuyển chuyên khoa khi có các dấu hiệu nguy cơ cao.",
    ],
  },
  {
    id: 2,
    group: "Nội tiết",
    title: "Đái tháo đường type 2",
    subtitle: "Hướng dẫn chẩn đoán và điều trị",
    source: "Bộ Y tế",
    year: "2024",
    type: "Hướng dẫn chính thức",
    description:
      "Tài liệu hướng dẫn chẩn đoán, mục tiêu điều trị và lựa chọn thuốc trong đái tháo đường type 2.",
    infographic: "",
    pdf: "",
    highlights: [
      "Mục tiêu điều trị",
      "Điều trị không dùng thuốc",
      "Lựa chọn thuốc",
      "Theo dõi và điều chỉnh",
    ],
    keyPoints: [
      "Mục tiêu điều trị cần được cá thể hóa theo người bệnh.",
      "Đánh giá nguy cơ hạ đường huyết và bệnh đồng mắc khi lựa chọn thuốc.",
      "Theo dõi đáp ứng điều trị và điều chỉnh phác đồ phù hợp.",
    ],
  },
  {
    id: 3,
    group: "Tim mạch",
    title: "Tăng huyết áp",
    subtitle: "Hướng dẫn chẩn đoán và điều trị",
    source: "Bộ Y tế",
    year: "2025",
    type: "Hướng dẫn chính thức",
    description:
      "Tóm tắt các nguyên tắc đánh giá, mục tiêu huyết áp và lựa chọn điều trị.",
    infographic: "",
    pdf: "",
    highlights: [
      "Đánh giá nguy cơ tim mạch",
      "Mục tiêu huyết áp",
      "Điều trị thuốc",
      "Theo dõi",
    ],
    keyPoints: [
      "Đánh giá nguy cơ tim mạch tổng thể trước và trong điều trị.",
      "Lựa chọn thuốc dựa trên đặc điểm người bệnh và bệnh đồng mắc.",
      "Theo dõi huyết áp và khả năng dung nạp điều trị.",
    ],
  },
  {
    id: 4,
    group: "Hô hấp",
    title: "COPD",
    subtitle: "Hướng dẫn quản lý và điều trị bệnh phổi tắc nghẽn mạn tính",
    source: "GOLD",
    year: "2024",
    type: "Hướng dẫn quốc tế",
    description:
      "Tóm tắt phân loại, điều trị duy trì, xử trí đợt cấp và theo dõi COPD.",
    infographic: "",
    pdf: "",
    highlights: [
      "Đánh giá triệu chứng",
      "Điều trị duy trì",
      "Đợt cấp",
      "Theo dõi",
    ],
    keyPoints: [
      "Đánh giá triệu chứng và nguy cơ đợt cấp.",
      "Cá thể hóa điều trị duy trì theo đặc điểm người bệnh.",
      "Đánh giá kỹ thuật sử dụng dụng cụ hít.",
    ],
  },
  {
    id: 5,
    group: "Nhiễm khuẩn",
    title: "Nhiễm khuẩn đường tiết niệu",
    subtitle: "Hướng dẫn tiếp cận và điều trị",
    source: "IDSA",
    year: "2024",
    type: "Hướng dẫn quốc tế",
    description:
      "Tóm tắt tiếp cận chẩn đoán, lựa chọn kháng sinh và theo dõi đáp ứng.",
    infographic: "",
    pdf: "",
    highlights: [
      "Phân loại nhiễm khuẩn",
      "Lựa chọn kháng sinh",
      "Hiệu chỉnh liều",
      "Theo dõi đáp ứng",
    ],
    keyPoints: [
      "Phân biệt nhiễm khuẩn tiết niệu không biến chứng và phức tạp.",
      "Lựa chọn kháng sinh dựa trên vị trí nhiễm khuẩn và dữ liệu vi sinh khi có.",
      "Đánh giá chức năng thận khi lựa chọn liều.",
    ],
  },
  {
    id: 6,
    group: "Hồi sức",
    title: "Sepsis và sốc nhiễm khuẩn",
    subtitle: "Tiếp cận ban đầu và điều trị",
    source: "Surviving Sepsis Campaign",
    year: "2024",
    type: "Hướng dẫn quốc tế",
    description:
      "Tóm tắt nhận diện, hồi sức ban đầu, kháng sinh và theo dõi người bệnh nhiễm khuẩn nặng.",
    infographic: "",
    pdf: "",
    highlights: [
      "Nhận diện sớm",
      "Hồi sức",
      "Kháng sinh",
      "Theo dõi đáp ứng",
    ],
    keyPoints: [
      "Đánh giá nhanh mức độ nặng và tưới máu mô.",
      "Kháng sinh cần được sử dụng phù hợp với tình trạng lâm sàng.",
      "Theo dõi đáp ứng hồi sức và điều chỉnh điều trị liên tục.",
    ],
  },
];

const categories = [
  { label: "Tất cả", icon: Activity },
  { label: "Tim mạch", icon: HeartPulse },
  { label: "Nội tiết", icon: Stethoscope },
  { label: "Hô hấp", icon: Wind },
  { label: "Nhiễm khuẩn", icon: Bug },
  { label: "Tiêu hóa", icon: Utensils },
  { label: "Thận - tiết niệu", icon: Hospital },
  { label: "Thần kinh", icon: Brain },
  { label: "Hồi sức", icon: Activity },
  { label: "Khác", icon: List },
];

const sources = [
  "Bộ Y tế",
  "ADA",
  "ESC",
  "IDSA",
  "WHO",
  "BMJ",
  "GOLD",
  "Khác",
];

const years = ["Tất cả các năm", "2026", "2025", "2024", "2023"];

const types = [
  "Hướng dẫn chính thức",
  "Phác đồ điều trị",
  "Hướng dẫn sử dụng thuốc",
  "Protocol bệnh viện",
  "Tóm tắt trực quan (infographic)",
];

function getCategoryClass(group) {
  return group
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

function Guidelines() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [selectedSource, setSelectedSource] = useState("");
  const [selectedYear, setSelectedYear] = useState("Tất cả các năm");
  const [selectedType, setSelectedType] = useState("");
  const [selectedGuideline, setSelectedGuideline] = useState(null);
  const [activeTab, setActiveTab] = useState("infographic");
  const [showFilters, setShowFilters] = useState(false);
  const [showImage, setShowImage] = useState(false);

  const filteredGuidelines = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return guidelineData.filter((item) => {
      const matchesSearch =
        !keyword ||
        [
          item.title,
          item.subtitle,
          item.group,
          item.source,
          item.description,
          ...item.highlights,
        ]
          .join(" ")
          .toLowerCase()
          .includes(keyword);

      const matchesCategory =
        category === "Tất cả" || item.group === category;

      const matchesSource =
        !selectedSource || item.source === selectedSource;

      const matchesYear =
        selectedYear === "Tất cả các năm" ||
        item.year === selectedYear;

      const matchesType =
        !selectedType || item.type === selectedType;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSource &&
        matchesYear &&
        matchesType
      );
    });
  }, [
    search,
    category,
    selectedSource,
    selectedYear,
    selectedType,
  ]);

  const openGuideline = (item) => {
    setSelectedGuideline(item);
    setActiveTab("infographic");
    setShowImage(false);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const closeGuideline = () => {
    setSelectedGuideline(null);
    setShowImage(false);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("Tất cả");
    setSelectedSource("");
    setSelectedYear("Tất cả các năm");
    setSelectedType("");
  };

  const hasFilters =
    search ||
    category !== "Tất cả" ||
    selectedSource ||
    selectedYear !== "Tất cả các năm" ||
    selectedType;

  if (selectedGuideline) {
    return (
      <div className="guidelines-page">
        <div className="guideline-detail">
          <button
            className="guideline-back"
            onClick={closeGuideline}
          >
            <ArrowLeft size={17} />
            Quay lại Hướng dẫn điều trị
          </button>

          <div className="guideline-detail-head">
            <div>
              <div className="guideline-detail-kicker">
                {selectedGuideline.group}
              </div>

              <h1>{selectedGuideline.title}</h1>

              <p>{selectedGuideline.subtitle}</p>

              <div className="guideline-meta">
                <span>{selectedGuideline.source}</span>
                <span>{selectedGuideline.year}</span>
                <span>{selectedGuideline.type}</span>
                <span>Tóm tắt trực quan</span>
              </div>
            </div>

            <div className="guideline-detail-actions">
              {selectedGuideline.pdf && (
                <>
                  <a
                    className="guideline-outline-btn"
                    href={selectedGuideline.pdf}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FileText size={17} />
                    Xem PDF
                  </a>

                  <a
                    className="guideline-primary-btn"
                    href={selectedGuideline.pdf}
                    download
                  >
                    <Download size={17} />
                    Tải PDF
                  </a>
                </>
              )}
            </div>
          </div>

          <div className="guideline-tabs">
            <button
              className={activeTab === "infographic" ? "active" : ""}
              onClick={() => setActiveTab("infographic")}
            >
              <ImageIcon size={16} />
              Tóm tắt trực quan
            </button>

            <button
              className={activeTab === "info" ? "active" : ""}
              onClick={() => setActiveTab("info")}
            >
              <Info size={16} />
              Thông tin chung
            </button>

            <button
              className={activeTab === "contents" ? "active" : ""}
              onClick={() => setActiveTab("contents")}
            >
              <List size={16} />
              Nội dung chính
            </button>

            <button
              className={activeTab === "keypoints" ? "active" : ""}
              onClick={() => setActiveTab("keypoints")}
            >
              <Lightbulb size={16} />
              Điểm cần nhớ
            </button>

            <button
              className={activeTab === "links" ? "active" : ""}
              onClick={() => setActiveTab("links")}
            >
              <LinkIcon size={16} />
              Tài liệu liên quan
            </button>
          </div>

          {activeTab === "infographic" && (
            <section className="guideline-infographic-card">
              <div className="guideline-section-heading">
                <div className="guideline-section-icon">
                  <ImageIcon size={19} />
                </div>

                <div>
                  <h2>Tóm tắt trực quan (Infographic)</h2>
                  <p>
                    Hình ảnh tóm tắt các bước diễn giải, theo dõi và
                    điều trị.
                  </p>
                </div>
              </div>

              <div className="infographic-chips">
                <span className="active">Sơ đồ tổng quan</span>

                {selectedGuideline.highlights.map(
                  (highlight, index) => (
                    <span key={highlight}>
                      {index + 1}. {highlight}
                    </span>
                  )
                )}
              </div>

              <div className="infographic-viewer">
                {selectedGuideline.infographic ? (
                  <img
                    src={selectedGuideline.infographic}
                    alt={`Infographic ${selectedGuideline.title}`}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      event.currentTarget.nextElementSibling.style.display =
                        "flex";
                    }}
                  />
                ) : null}

                <div
                  className="infographic-placeholder"
                  style={{
                    display: selectedGuideline.infographic
                      ? "none"
                      : "flex",
                  }}
                >
                  <ImageIcon size={42} />
                  <strong>Chưa có infographic</strong>
                  <span>
                    Sau này bạn chỉ cần thêm đường dẫn hình ảnh
                    vào dữ liệu hướng dẫn.
                  </span>
                </div>
              </div>

              <div className="infographic-footer">
                <button
                  className="guideline-outline-btn"
                  onClick={() => setShowImage(true)}
                  disabled={!selectedGuideline.infographic}
                >
                  <ZoomIn size={17} />
                  Phóng to
                </button>

                {selectedGuideline.infographic && (
                  <a
                    className="guideline-outline-btn"
                    href={selectedGuideline.infographic}
                    download
                  >
                    <Download size={17} />
                    Tải hình ảnh
                  </a>
                )}

                <span>
                  Nguồn: {selectedGuideline.source} ({selectedGuideline.year})
                </span>
              </div>
            </section>
          )}

          {activeTab === "info" && (
            <section className="guideline-content-card">
              <div className="guideline-section-heading">
                <div className="guideline-section-icon">
                  <Info size={19} />
                </div>

                <div>
                  <h2>Thông tin chung</h2>
                  <p>{selectedGuideline.description}</p>
                </div>
              </div>

              <div className="guideline-info-grid">
                <div>
                  <small>Nhóm bệnh</small>
                  <strong>{selectedGuideline.group}</strong>
                </div>

                <div>
                  <small>Nguồn</small>
                  <strong>{selectedGuideline.source}</strong>
                </div>

                <div>
                  <small>Năm</small>
                  <strong>{selectedGuideline.year}</strong>
                </div>

                <div>
                  <small>Loại tài liệu</small>
                  <strong>{selectedGuideline.type}</strong>
                </div>
              </div>
            </section>
          )}

          {activeTab === "contents" && (
            <section className="guideline-content-card">
              <div className="guideline-section-heading">
                <div className="guideline-section-icon">
                  <List size={19} />
                </div>

                <div>
                  <h2>Nội dung chính</h2>
                  <p>Các nội dung chính được tóm tắt từ tài liệu.</p>
                </div>
              </div>

              <div className="guideline-content-list">
                {selectedGuideline.highlights.map(
                  (item, index) => (
                    <div key={item}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{item}</strong>
                      <ChevronRight size={17} />
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {activeTab === "keypoints" && (
            <section className="guideline-content-card">
              <div className="guideline-section-heading">
                <div className="guideline-section-icon">
                  <Lightbulb size={19} />
                </div>

                <div>
                  <h2>Điểm cần nhớ</h2>
                  <p>
                    Các điểm cần được lưu ý khi áp dụng trong thực hành.
                  </p>
                </div>
              </div>

              <div className="guideline-keypoints">
                {selectedGuideline.keyPoints.map(
                  (item, index) => (
                    <div key={item}>
                      <span>{index + 1}</span>
                      <p>{item}</p>
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {activeTab === "links" && (
            <section className="guideline-content-card">
              <div className="guideline-section-heading">
                <div className="guideline-section-icon">
                  <LinkIcon size={19} />
                </div>

                <div>
                  <h2>Tài liệu liên quan</h2>
                  <p>
                    Các tài liệu liên quan có thể được bổ sung sau.
                  </p>
                </div>
              </div>

              <div className="related-guideline-empty">
                <LinkIcon size={30} />
                <strong>Chưa có tài liệu liên quan</strong>
                <span>
                  Phần này sẽ sử dụng dữ liệu từ cơ sở dữ liệu
                  hướng dẫn sau này.
                </span>
              </div>
            </section>
          )}

          {showImage && selectedGuideline.infographic && (
            <div
              className="guideline-image-modal"
              onClick={() => setShowImage(false)}
            >
              <button
                className="guideline-image-close"
                onClick={() => setShowImage(false)}
                aria-label="Đóng"
              >
                <X size={24} />
              </button>

              <img
                src={selectedGuideline.infographic}
                alt={selectedGuideline.title}
                onClick={(event) => event.stopPropagation()}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="guidelines-page">
      <div className="guidelines-page-header">
        <h1>HƯỚNG DẪN ĐIỀU TRỊ</h1>
        <p>
          Tra cứu phác đồ, hướng dẫn và tài liệu điều trị cập nhật
          dành cho thực hành lâm sàng.
        </p>
      </div>

      <div className="guidelines-search-card">
        <Search size={22} />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Tìm kiếm hướng dẫn điều trị (ví dụ: đái tháo đường, vancomycin, albumin niệu...)"
        />

        {search && (
          <button
            className="guidelines-clear-search"
            onClick={() => setSearch("")}
            aria-label="Xóa tìm kiếm"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <section className="guidelines-category-section">
        <div className="guidelines-section-title-row">
          <h2>Nhóm bệnh</h2>

          <button
            className="guidelines-filter-mobile-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            <List size={16} />
            Bộ lọc
          </button>
        </div>

        <div className="guidelines-category-list">
          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={
                  category === item.label
                    ? "guidelines-category active"
                    : "guidelines-category"
                }
                onClick={() => setCategory(item.label)}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div
        className={
          showFilters
            ? "guidelines-layout filters-open"
            : "guidelines-layout"
        }
      >
        <aside className="guidelines-filter-panel">
          <div className="guidelines-filter-header">
            <h2>Bộ lọc</h2>

            {hasFilters && (
              <button onClick={clearFilters}>Xóa tất cả</button>
            )}
          </div>

          <div className="guidelines-filter-group">
            <h3>Nhóm bệnh</h3>

            {categories.slice(1).map((item) => (
              <label key={item.label}>
                <input
                  type="checkbox"
                  checked={category === item.label}
                  onChange={() =>
                    setCategory(
                      category === item.label
                        ? "Tất cả"
                        : item.label
                    )
                  }
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>

          <div className="guidelines-filter-group">
            <h3>Nguồn</h3>

            {sources.map((source) => (
              <label key={source}>
                <input
                  type="checkbox"
                  checked={selectedSource === source}
                  onChange={() =>
                    setSelectedSource(
                      selectedSource === source ? "" : source
                    )
                  }
                />
                <span>{source}</span>
              </label>
            ))}
          </div>

          <div className="guidelines-filter-group">
            <h3>Năm</h3>

            <div className="guidelines-select">
              <select
                value={selectedYear}
                onChange={(event) =>
                  setSelectedYear(event.target.value)
                }
              >
                {years.map((year) => (
                  <option key={year}>{year}</option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>
          </div>

          <div className="guidelines-filter-group">
            <h3>Loại tài liệu</h3>

            {types.map((type) => (
              <label key={type}>
                <input
                  type="checkbox"
                  checked={selectedType === type}
                  onChange={() =>
                    setSelectedType(
                      selectedType === type ? "" : type
                    )
                  }
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </aside>

        <main className="guidelines-results">
          <div className="guidelines-results-header">
            <div>
              <h2>{filteredGuidelines.length} hướng dẫn điều trị</h2>
              <p>Hiển thị các tài liệu phù hợp với bộ lọc hiện tại.</p>
            </div>

            <div className="guidelines-sort">
              <span>Sắp xếp:</span>
              <select defaultValue="newest">
                <option value="newest">Mới nhất</option>
                <option value="name">Tên A–Z</option>
              </select>
            </div>
          </div>

          {filteredGuidelines.length === 0 ? (
            <div className="guidelines-empty">
              <Search size={34} />
              <h3>Không tìm thấy hướng dẫn</h3>
              <p>
                Hãy thử thay đổi từ khóa hoặc bộ lọc.
              </p>
              <button onClick={clearFilters}>
                Xóa bộ lọc
              </button>
            </div>
          ) : (
            <div className="guidelines-card-list">
              {filteredGuidelines.map((item) => (
                <article
                  className="guideline-card"
                  key={item.id}
                  onClick={() => openGuideline(item)}
                >
                  <div
                    className={`guideline-card-icon ${getCategoryClass(
                      item.group
                    )}`}
                  >
                    {item.group === "Tim mạch" && (
                      <HeartPulse size={28} />
                    )}
                    {item.group === "Nội tiết" && (
                      <Stethoscope size={28} />
                    )}
                    {item.group === "Hô hấp" && (
                      <Wind size={28} />
                    )}
                    {item.group === "Nhiễm khuẩn" && (
                      <Bug size={28} />
                    )}
                    {item.group === "Thận - tiết niệu" && (
                      <Hospital size={28} />
                    )}
                    {item.group === "Hồi sức" && (
                      <Activity size={28} />
                    )}
                    {![
                      "Tim mạch",
                      "Nội tiết",
                      "Hô hấp",
                      "Nhiễm khuẩn",
                      "Thận - tiết niệu",
                      "Hồi sức",
                    ].includes(item.group) && (
                      <FileText size={28} />
                    )}
                  </div>

                  <div className="guideline-card-main">
                    <div className="guideline-card-top">
                      <span>{item.group}</span>
                      {item.id === 1 && <em>Nổi bật</em>}
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.subtitle}</p>

                    <div className="guideline-card-meta">
                      <span>{item.source}</span>
                      <span>•</span>
                      <span>{item.year}</span>
                    </div>
                  </div>

                  <div className="guideline-card-actions">
                    <button
                      className="guideline-summary-btn"
                      onClick={(event) => {
                        event.stopPropagation();
                        openGuideline(item);
                      }}
                    >
                      <ImageIcon size={15} />
                      Xem tóm tắt
                    </button>

                    {item.pdf ? (
                      <a
                        className="guideline-pdf-btn"
                        href={item.pdf}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >
                        <FileText size={15} />
                        Xem PDF
                      </a>
                    ) : (
                      <button
                        className="guideline-pdf-btn disabled"
                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >
                        <FileText size={15} />
                        PDF
                      </button>
                    )}
                  </div>

                  <ChevronRight
                    className="guideline-card-arrow"
                    size={19}
                  />
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Guidelines;
