import {
  Search,
  ArrowLeftRight,
  Pill,
  X,
  Check,
  AlertTriangle,
  Clock3,
  ShieldAlert,
  HeartPulse,
  Droplets,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  FileText,
  Stethoscope,
  CircleAlert,
  Hospital,
  UserRound,
} from "lucide-react";

import { useMemo, useState } from "react";

import "./DrugSubstitution.css";

/* =========================================================
   DỮ LIỆU MẪU
========================================================= */

const substitutionData = [
  {
    id: 1,

    tenThuoc: "Ceftriaxone",
    hoatChat: "Ceftriaxone",
    nhomThuoc: "Cephalosporin thế hệ 3",

    duongDung: "Tiêm/truyền tĩnh mạch",

    lieuThuongDung: "1–2 g mỗi 24 giờ",

    chiDinh: [
      "Nhiễm khuẩn đường tiết niệu phức tạp",
      "Nhiễm khuẩn hô hấp",
      "Nhiễm khuẩn ổ bụng",
      "Nhiễm khuẩn da – mô mềm",
    ],

    lyDoThayThe: [
      "Hết thuốc",
      "Dị ứng",
      "Chống chỉ định",
      "Tương tác thuốc",
      "ADR",
      "Suy thận",
      "Suy gan",
      "Không dung nạp",
      "Khác",
    ],

    suggestions: [
      {
        tenThuoc: "Cefotaxime",
        hoatChat: "Cefotaxime",
        nhomThuoc: "Cephalosporin thế hệ 3",

        reasons: [
          "Cùng nhóm dược lý",
          "Phù hợp một số chỉ định",
        ],

        cautions: [
          "Cần cân nhắc liều ở suy thận",
        ],

        status: "green",

        duongDung: "Tiêm/truyền tĩnh mạch",
        lieu: "1–2 g mỗi 6–8 giờ",
        suyThan: "Có",
        pho: "Tương tự",
        luuY: "Nguy cơ cơn co giật khi dùng liều cao, đặc biệt ở người bệnh suy thận.",
      },

      {
        tenThuoc: "Ceftazidime",
        hoatChat: "Ceftazidime",
        nhomThuoc: "Cephalosporin thế hệ 3",

        reasons: [
          "Phù hợp một số chỉ định",
          "Phổ tác dụng rộng hơn trên một số Gram âm",
        ],

        cautions: [
          "Cần cân nhắc theo nguy cơ vi sinh vật gây bệnh",
        ],

        status: "blue",

        duongDung: "Tiêm/truyền tĩnh mạch",
        lieu: "1–2 g mỗi 8 giờ",
        suyThan: "Có",
        pho: "Rộng (Pseudomonas)",
        luuY: "Theo dõi đáp ứng và điều chỉnh theo chức năng thận.",
      },

      {
        tenThuoc: "Cefepime",
        hoatChat: "Cefepime",
        nhomThuoc: "Cephalosporin thế hệ 4",

        reasons: [
          "Phù hợp chỉ định",
          "Phổ tác dụng rộng",
        ],

        cautions: [
          "Cần theo dõi chức năng thận và nguy cơ độc tính thần kinh",
        ],

        status: "blue",

        duongDung: "Tiêm/truyền tĩnh mạch",
        lieu: "1–2 g mỗi 12 giờ",
        suyThan: "Có",
        pho: "Rộng hơn",
        luuY: "Cần hiệu chỉnh liều ở người bệnh suy thận.",
      },

      {
        tenThuoc: "Piperacillin/Tazobactam",
        hoatChat: "Piperacillin + Tazobactam",
        nhomThuoc: "Penicillin + chất ức chế β-lactamase",

        reasons: [
          "Thay thế trong một số trường hợp đặc biệt",
          "Phổ tác dụng rộng",
        ],

        cautions: [
          "Không phù hợp nếu dị ứng penicillin",
          "Cần cân nhắc chức năng thận",
        ],

        status: "yellow",

        duongDung: "Tiêm/truyền tĩnh mạch",
        lieu: "4,5 g mỗi 6–8 giờ",
        suyThan: "Có",
        pho: "Rộng hơn (kỵ khí + Pseudomonas)",
        luuY: "Cân nhắc nguy cơ dị ứng chéo với penicillin và chức năng thận.",
      },
    ],
  },

  {
    id: 2,

    tenThuoc: "Amoxicillin",
    hoatChat: "Amoxicillin",
    nhomThuoc: "Penicillin",

    duongDung: "Đường uống",

    lieuThuongDung: "500 mg mỗi 8 giờ",

    chiDinh: [
      "Nhiễm khuẩn hô hấp",
      "Nhiễm khuẩn tai mũi họng",
      "Nhiễm khuẩn răng miệng",
      "Nhiễm khuẩn đường tiết niệu",
    ],

    lyDoThayThe: [
      "Hết thuốc",
      "Dị ứng",
      "Chống chỉ định",
      "ADR",
    ],

    suggestions: [
      {
        tenThuoc: "Cefuroxime",
        hoatChat: "Cefuroxime",
        nhomThuoc: "Cephalosporin thế hệ 2",

        reasons: [
          "Có thể phù hợp một số chỉ định",
          "Đường uống",
        ],

        cautions: [
          "Đánh giá tiền sử dị ứng β-lactam",
        ],

        status: "green",

        duongDung: "Đường uống",
        lieu: "250–500 mg mỗi 12 giờ",
        suyThan: "Có",
        pho: "Khác",
        luuY: "Cần đánh giá tiền sử dị ứng β-lactam.",
      },

      {
        tenThuoc: "Azithromycin",
        hoatChat: "Azithromycin",
        nhomThuoc: "Macrolid",

        reasons: [
          "Có thể sử dụng trong một số chỉ định hô hấp",
          "Đường uống thuận tiện",
        ],

        cautions: [
          "Không thay thế trực tiếp cho mọi chỉ định",
        ],

        status: "yellow",

        duongDung: "Đường uống",
        lieu: "500 mg mỗi 24 giờ",
        suyThan: "Thường không cần",
        pho: "Khác",
        luuY: "Cần đánh giá chỉ định cụ thể trước khi thay thế.",
      },
    ],
  },
];

/* =========================================================
   CHỈ ĐỊNH GỢI Ý
========================================================= */

const indications = [
  "Nhiễm khuẩn đường tiết niệu",
  "Viêm phổi cộng đồng",
  "Nhiễm khuẩn da – mô mềm",
  "Nhiễm khuẩn ổ bụng",
  "Nhiễm khuẩn huyết",
  "Viêm màng não",
  "Viêm xương khớp",
];

/* =========================================================
   LÝ DO THAY THẾ
========================================================= */

const replacementReasons = [
  {
    label: "Hết thuốc",
    icon: Clock3,
    type: "blue",
  },
  {
    label: "Dị ứng",
    icon: ShieldAlert,
    type: "red",
  },
  {
    label: "Chống chỉ định",
    icon: AlertTriangle,
    type: "yellow",
  },
  {
    label: "Tương tác thuốc",
    icon: ArrowLeftRight,
    type: "gray",
  },
  {
    label: "ADR",
    icon: CircleAlert,
    type: "gray",
  },
  {
    label: "Suy thận",
    icon: Droplets,
    type: "gray",
  },
  {
    label: "Suy gan",
    icon: HeartPulse,
    type: "gray",
  },
  {
    label: "Không dung nạp",
    icon: Pill,
    type: "gray",
  },
  {
    label: "Khác",
    icon: UserRound,
    type: "gray",
  },
];

/* =========================================================
   COMPONENT
========================================================= */

export default function DrugSubstitution() {
  const [keyword, setKeyword] = useState("");
  const [selectedDrug, setSelectedDrug] = useState(
    substitutionData[0]
  );

  const [showSuggestions, setShowSuggestions] =
    useState(false);

  const [selectedReason, setSelectedReason] =
    useState("Hết thuốc");

  const [indication, setIndication] = useState(
    "Nhiễm khuẩn đường tiết niệu"
  );

  const [showIndicationSuggestions, setShowIndicationSuggestions] =
    useState(false);

  const [showResults, setShowResults] =
    useState(true);

  const [expandedDrug, setExpandedDrug] =
    useState(null);

  /* =========================================================
     GỢI Ý THUỐC
  ========================================================= */

  const drugSuggestions = useMemo(() => {
    const value = keyword
      .toLowerCase()
      .trim();

    if (!value) {
      return substitutionData;
    }

    return substitutionData.filter((drug) => {
      return (
        drug.tenThuoc
          .toLowerCase()
          .includes(value) ||
        drug.hoatChat
          .toLowerCase()
          .includes(value)
      );
    });
  }, [keyword]);

  /* =========================================================
     GỢI Ý CHỈ ĐỊNH
  ========================================================= */

  const indicationSuggestions =
    useMemo(() => {
      const value = indication
        .toLowerCase()
        .trim();

      if (!value) {
        return indications;
      }

      return indications.filter((item) =>
        item.toLowerCase().includes(value)
      );
    }, [indication]);

  /* =========================================================
     CHỌN THUỐC
  ========================================================= */

  const handleSelectDrug = (drug) => {
    setSelectedDrug(drug);
    setKeyword(drug.tenThuoc);

    setShowSuggestions(false);

    setShowResults(false);

    setExpandedDrug(null);
  };

  /* =========================================================
     TÌM THUỐC THAY THẾ
  ========================================================= */

  const handleSearch = () => {
    setShowSuggestions(false);
    setShowIndicationSuggestions(false);

    setShowResults(true);
    setExpandedDrug(null);
  };

  /* =========================================================
     XÓA THUỐC
  ========================================================= */

  const handleClearDrug = () => {
    setKeyword("");
    setSelectedDrug(null);

    setShowSuggestions(false);
    setShowResults(false);
  };

  /* =========================================================
     CHỌN LÝ DO
  ========================================================= */

  const handleReason = (reason) => {
    setSelectedReason(reason);
  };

  /* =========================================================
     CHỌN CHỈ ĐỊNH
  ========================================================= */

  const handleSelectIndication = (item) => {
    setIndication(item);
    setShowIndicationSuggestions(false);
  };

  /* =========================================================
     KẾT QUẢ
  ========================================================= */

  const suggestions =
    selectedDrug?.suggestions || [];

  return (
    <div className="drug-substitution-page">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="substitution-page-header">

        <div className="substitution-title-block">

  <div>
    <h1>
      THAY THẾ THUỐC
    </h1>

    <p>
      Gợi ý lựa chọn thuốc thay thế phù hợp dựa trên chỉ định, đặc tính thuốc và các yếu tố lâm sàng.
    </p>
  </div>

</div>

      </div>

      {/* =====================================================
          SEARCH CARD
      ===================================================== */}

      <section className="substitution-search-card">

        <div className="substitution-search-heading">

          <Search size={27} />

          <h2>
            Tìm thuốc thay thế
          </h2>

        </div>

        <div className="substitution-search-grid">

          {/* ================================================
              THUỐC CẦN THAY
          ================================================ */}

          <div className="substitution-search-column">

            <label>
              Thuốc cần thay thế
            </label>

            <div className="substitution-input-wrapper">

              <Search size={19} />

              <input
                type="text"
                value={keyword}
                placeholder="Nhập tên thuốc hoặc hoạt chất..."

                onChange={(e) => {
                  const value =
                    e.target.value;

                  setKeyword(value);
                  setShowSuggestions(
                    value.trim().length > 0
                  );
                  setShowResults(false);
                }}

                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
              />

              {keyword && (
                <button
                  className="substitution-clear-button"
                  onClick={handleClearDrug}
                >
                  <X size={17} />
                </button>
              )}

            </div>

            {/* GỢI Ý THUỐC */}

            {showSuggestions &&
              drugSuggestions.length > 0 && (

                <div className="substitution-suggestions">

                  {drugSuggestions.map((drug) => (

                    <button
                      key={drug.id}
                      onClick={() =>
                        handleSelectDrug(drug)
                      }
                    >

                      <Pill size={19} />

                      <span>

                        <strong>
                          {drug.tenThuoc}
                        </strong>

                        <small>
                          {drug.nhomThuoc}
                        </small>

                      </span>

                    </button>

                  ))}

                </div>

              )}

          </div>

          {/* ================================================
              LÝ DO THAY THẾ
          ================================================ */}

          <div className="substitution-search-column">

            <label>
              Lý do thay thế
            </label>

            <div className="reason-grid">

              {replacementReasons.map(
                (reason) => {

                  const Icon = reason.icon;

                  const active =
                    selectedReason ===
                    reason.label;

                  return (
                    <button
                      key={reason.label}
                      className={`
                        reason-button
                        reason-${reason.type}
                        ${active ? "active" : ""}
                      `}
                      onClick={() =>
                        handleReason(
                          reason.label
                        )
                      }
                    >

                      <Icon size={15} />

                      <span>
                        {reason.label}
                      </span>

                    </button>
                  );
                }
              )}

            </div>

          </div>

          {/* ================================================
              CHỈ ĐỊNH
          ================================================ */}

          <div className="substitution-search-column">

            <label>
              Chỉ định / Mục tiêu điều trị
            </label>

            <div className="substitution-input-wrapper">

              <Search size={19} />

              <input
                type="text"
                value={indication}
                placeholder="Chọn chỉ định..."

                onChange={(e) => {
                  setIndication(
                    e.target.value
                  );

                  setShowIndicationSuggestions(
                    true
                  );

                  setShowResults(false);
                }}

                onFocus={() =>
                  setShowIndicationSuggestions(
                    true
                  )
                }

                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setShowIndicationSuggestions(
                      false
                    );
                  }
                }}
              />

              {indication && (
                <button
                  className="substitution-clear-button"
                  onClick={() => {
                    setIndication("");
                    setShowIndicationSuggestions(
                      true
                    );
                  }}
                >
                  <X size={17} />
                </button>
              )}

            </div>

            {showIndicationSuggestions && (
              <div className="indication-suggestions">

                {indicationSuggestions.map(
                  (item) => (

                    <button
                      key={item}
                      onClick={() =>
                        handleSelectIndication(
                          item
                        )
                      }
                    >
                      {item}
                    </button>

                  )
                )}

              </div>
            )}

            <div className="popular-indications">

              <strong>
                Gợi ý chỉ định phổ biến
              </strong>

              <div>

                {indications.map((item) => (

                  <button
                    key={item}
                    onClick={() =>
                      handleSelectIndication(
                        item
                      )
                    }
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

          </div>

        </div>

        <button
          className="substitution-search-main-button"
          onClick={handleSearch}
        >
          <Search size={20} />
          Tìm thuốc thay thế
        </button>

      </section>

      {/* =====================================================
          RESULT AREA
      ===================================================== */}

      {showResults &&
        selectedDrug && (

          <>

            {/* ===============================================
                TOP RESULT
            =============================================== */}

            <div className="substitution-result-grid">

              {/* =============================================
                  THUỐC ĐANG DÙNG
              ============================================= */}

              <section className="current-drug-card">

                <div className="current-drug-header">

                  <div>

                    <h2>
                      <Pill size={19} />
                      Thuốc cần thay thế
                    </h2>

                  </div>

                  <span>
                    Cần thay thế
                  </span>

                </div>

                <div className="current-drug-body">

                  <div className="current-drug-main">

                    <div className="current-drug-icon">
                      <Pill size={29} />
                    </div>

                    <div>

                      <h3>
                        {selectedDrug.tenThuoc}
                      </h3>

                      <p>
                        {selectedDrug.nhomThuoc}
                      </p>

                    </div>

                  </div>

                  <div className="current-drug-info">

                    <div>
                      <strong>
                        Đường dùng
                      </strong>

                      <span>
                        {selectedDrug.duongDung}
                      </span>
                    </div>

                    <div>
                      <strong>
                        Liều thường dùng
                      </strong>

                      <span>
                        {selectedDrug.lieuThuongDung}
                      </span>
                    </div>

                    <div>
                      <strong>
                        Chỉ định hiện tại
                      </strong>

                      <span>
                        {indication}
                      </span>
                    </div>

                    <div>
                      <strong>
                        Lý do thay thế
                      </strong>

                      <span className="reason-tag">
                        {selectedReason}
                      </span>
                    </div>

                  </div>

                </div>

              </section>

              {/* =============================================
                  ĐỀ XUẤT
              ============================================= */}

              <section className="suggestions-result-card">

                <div className="suggestions-result-header">

                  <div>

                    <h2>

                      <ClipboardCheck size={21} />

                      Các thuốc thay thế được đề xuất

                      <span>
                        ({suggestions.length} lựa chọn)
                      </span>

                    </h2>

                  </div>

                </div>

                <div className="suggestion-cards">

                  {suggestions.map(
                    (drug, index) => (

                      <div
                        className={`
                          substitution-option-card
                          ${
                            drug.status === "green"
                              ? "option-green"
                              : drug.status === "yellow"
                                ? "option-yellow"
                                : ""
                          }
                        `}
                        key={drug.tenThuoc}
                      >

                        <div className="option-number">
                          {index + 1}
                        </div>

                        <div className="option-icon">
                          <Pill size={22} />
                        </div>

                        <div className="option-content">

                          <h3>
                            {drug.tenThuoc}
                          </h3>

                          <p>
                            {drug.nhomThuoc}
                          </p>

                          <div className="option-reasons">

                            {drug.reasons.map(
                              (reason) => (

                                <div
                                  key={reason}
                                >
                                  <Check
                                    size={15}
                                  />

                                  <span>
                                    {reason}
                                  </span>
                                </div>

                              )
                            )}

                            {drug.cautions.map(
                              (caution) => (

                                <div
                                  className="option-warning"
                                  key={caution}
                                >

                                  <AlertTriangle
                                    size={15}
                                  />

                                  <span>
                                    {caution}
                                  </span>

                                </div>

                              )
                            )}

                          </div>

                          <button
                            className="view-option-button"
                            onClick={() =>
                              setExpandedDrug(
                                expandedDrug ===
                                  drug.tenThuoc
                                  ? null
                                  : drug.tenThuoc
                              )
                            }
                          >
                            Xem chi tiết
                            <ChevronRight
                              size={17}
                            />
                          </button>

                          {expandedDrug ===
                            drug.tenThuoc && (

                            <div className="option-detail">

                              <div>
                                <strong>
                                  Đường dùng
                                </strong>
                                <span>
                                  {drug.duongDung}
                                </span>
                              </div>

                              <div>
                                <strong>
                                  Liều
                                </strong>
                                <span>
                                  {drug.lieu}
                                </span>
                              </div>

                              <div>
                                <strong>
                                  Hiệu chỉnh suy thận
                                </strong>
                                <span>
                                  {drug.suyThan}
                                </span>
                              </div>

                              <div>
                                <strong>
                                  Phổ kháng khuẩn
                                </strong>
                                <span>
                                  {drug.pho}
                                </span>
                              </div>

                              <div>
                                <strong>
                                  Lưu ý
                                </strong>
                                <span>
                                  {drug.luuY}
                                </span>
                              </div>

                            </div>

                          )}

                        </div>

                      </div>

                    )
                  )}

                </div>

              </section>

            </div>

            {/* ===============================================
                BOTTOM GRID
            =============================================== */}

            <div className="substitution-bottom-grid">

              {/* =============================================
                  SO SÁNH
              ============================================= */}

              <section className="comparison-card">

                <div className="comparison-header">

                  <h2>

                    <ClipboardList size={21} />

                    So sánh các lựa chọn thay thế

                  </h2>

                </div>

                <div className="comparison-table-wrapper">

                  <table className="comparison-table">

                    <thead>

                      <tr>

                        <th>
                          Tiêu chí
                        </th>

                        <th>
                          {selectedDrug.tenThuoc}
                          <small>
                            (thuốc đang dùng)
                          </small>
                        </th>

                        {suggestions.map(
                          (drug) => (

                            <th
                              key={
                                drug.tenThuoc
                              }
                            >
                              {drug.tenThuoc}
                            </th>

                          )
                        )}

                      </tr>

                    </thead>

                    <tbody>

                      <tr>

                        <th>
                          Nhóm dược lý
                        </th>

                        <td>
                          {selectedDrug.nhomThuoc}
                        </td>

                        {suggestions.map(
                          (drug) => (
                            <td
                              key={
                                drug.tenThuoc
                              }
                            >
                              {drug.nhomThuoc}
                            </td>
                          )
                        )}

                      </tr>

                      <tr>

                        <th>
                          Đường dùng
                        </th>

                        <td>
                          {selectedDrug.duongDung}
                        </td>

                        {suggestions.map(
                          (drug) => (
                            <td
                              key={
                                drug.tenThuoc
                              }
                            >
                              {drug.duongDung}
                            </td>
                          )
                        )}

                      </tr>

                      <tr>

                        <th>
                          Liều thường dùng
                        </th>

                        <td>
                          {selectedDrug.lieuThuongDung}
                        </td>

                        {suggestions.map(
                          (drug) => (
                            <td
                              key={
                                drug.tenThuoc
                              }
                            >
                              {drug.lieu}
                            </td>
                          )
                        )}

                      </tr>

                      <tr>

                        <th>
                          Hiệu chỉnh suy thận
                        </th>

                        <td>
                          Có
                        </td>

                        {suggestions.map(
                          (drug) => (
                            <td
                              key={
                                drug.tenThuoc
                              }
                            >
                              {drug.suyThan}
                            </td>
                          )
                        )}

                      </tr>

                      <tr>

                        <th>
                          Phổ kháng khuẩn
                        </th>

                        <td>
                          Rộng
                        </td>

                        {suggestions.map(
                          (drug) => (
                            <td
                              key={
                                drug.tenThuoc
                              }
                            >
                              {drug.pho}
                            </td>
                          )
                        )}

                      </tr>

                      <tr>

                        <th>
                          Một số lưu ý
                        </th>

                        <td>
                          Đánh giá chỉ định
                        </td>

                        {suggestions.map(
                          (drug) => (
                            <td
                              key={
                                drug.tenThuoc
                              }
                            >
                              {drug.luuY}
                            </td>
                          )
                        )}

                      </tr>

                    </tbody>

                  </table>

                </div>

              </section>

              {/* =============================================
                  RIGHT INFO
              ============================================= */}

              <div className="substitution-info-column">

                {/* CƠ SỞ ĐỀ XUẤT */}

                <section className="basis-card">

                  <div className="basis-header">

                    <div className="basis-icon">
                      <FileText size={21} />
                    </div>

                    <div>

                      <h2>
                        Cơ sở đề xuất
                      </h2>

                      <p>
                        Hệ thống đưa ra lựa chọn dựa trên:
                      </p>

                    </div>

                  </div>

                  <div className="basis-list">

                    <div>
                      <Check size={17} />
                      <span>
                        Chỉ định điều trị
                      </span>
                    </div>

                    <div>
                      <Check size={17} />
                      <span>
                        Dị ứng thuốc và nguy cơ dị ứng chéo
                      </span>
                    </div>

                    <div>
                      <Check size={17} />
                      <span>
                        Nhóm dược lý
                      </span>
                    </div>

                    <div>
                      <Check size={17} />
                      <span>
                        Tương tác thuốc
                      </span>
                    </div>

                    <div>
                      <Check size={17} />
                      <span>
                        Đường dùng và liều dùng
                      </span>
                    </div>

                    <div>
                      <Check size={17} />
                      <span>
                        Tình trạng cung ứng thuốc
                      </span>
                    </div>

                    <div>
                      <Check size={17} />
                      <span>
                        Chức năng thận, chức năng gan
                      </span>
                    </div>

                    <div>
                      <Check size={17} />
                      <span>
                        Hướng dẫn chuyên môn và dược thư
                      </span>
                    </div>

                  </div>

                </section>

                {/* LƯU Ý */}

                <section className="clinical-warning-card">

                  <div className="clinical-warning-header">

                    <AlertTriangle size={21} />

                    <h2>
                      Lưu ý dược lâm sàng
                    </h2>

                  </div>

                  <ul>

                    <li>
                      Gợi ý thay thế chỉ nhằm hỗ trợ
                      dược sĩ/bác sĩ trong quá trình
                      lựa chọn thuốc.
                    </li>

                    <li>
                      Cần đánh giá toàn bộ tình trạng
                      lâm sàng, căn nguyên vi sinh
                      trước khi thay đổi điều trị.
                    </li>

                    <li>
                      Kiểm tra tiền sử dị ứng, chức năng
                      thận, chức năng gan và các tương
                      tác thuốc liên quan.
                    </li>

                    <li>
                      Cân nhắc tình hình cung ứng thuốc
                      tại cơ sở sử dụng.
                    </li>

                  </ul>

                </section>

              </div>

            </div>

          </>

        )}

      {/* =====================================================
          EMPTY STATE
      ===================================================== */}

      {!selectedDrug && (

        <div className="substitution-empty">

          <ArrowLeftRight size={46} />

          <h2>
            Tìm thuốc thay thế
          </h2>

          <p>
            Nhập tên thuốc và lựa chọn lý do thay thế
            để bắt đầu tra cứu.
          </p>

        </div>

      )}

    </div>
  );
}