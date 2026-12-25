import { useMemo, useState } from "react";

import {
  Search,
  ChevronDown,
  Eye,
  Check,
  AlertTriangle,
  Info,
  ShieldCheck,
  Pill,
  X,
} from "lucide-react";

import "./Allergy.css";

/*
=====================================================
DANH SÁCH KHÁNG SINH
=====================================================
*/

const antibiotics = [
  "Amoxicillin",
  "Penicillin G",
  "Penicillin V",
  "Flucloxacillin",
  "Fenicillin",
  "Piperacillin",
  "Cefalexin",
  "Cefazolin",
  "Cefalothin",
  "Cefuroxime",
  "Cefaclor",
  "Cefamandole",
  "Ceftibuten",
  "Ceftriaxone",
  "Cefotaxime",
  "Ceftazidime",
  "Cefepime",
  "Cefiderocol",
  "Ceftaroline",
  "Ceftolozane",
  "Meropenem",
  "Imipenem",
  "Ertapenem",
  "Aztreonam",
];

/*
=====================================================
MỨC ĐỘ
=====================================================

black  = cùng thuốc / đường chéo
gray   = PPL
yellow = tương đồng R1/R2 hoặc dữ liệu lâm sàng
red    = giống nhau tại R1/R2
none   = không có nguy cơ theo ma trận
*/

const riskLabels = {
  black: "Cùng thuốc",
  gray: "Khả năng dị ứng do PPL",
  yellow: "Có khả năng dị ứng chéo",
  red: "Có khả năng dị ứng chéo cao hơn",
  none: "Không có nguy cơ dị ứng chéo",
};

/*
=====================================================
DỮ LIỆU QUAN HỆ
=====================================================

Các quan hệ dưới đây được tổ chức riêng để sau này
có thể chuyển toàn bộ sang Google Sheets.
*/

const allergyRelations = {
  Ceftriaxone: {
    Cefotaxime: "red",
    Cefuroxime: "yellow",
    Cefepime: "yellow",
    Ceftazidime: "yellow",
    Ceftaroline: "yellow",
    Ceftolozane: "yellow",
    Ceftibuten: "yellow",
    Cefamandole: "yellow",
    Cefaclor: "yellow",
  },

  Cefotaxime: {
    Ceftriaxone: "red",
    Cefepime: "red",
    Ceftazidime: "yellow",
    Cefuroxime: "yellow",
  },

  Cefepime: {
    Cefotaxime: "red",
    Ceftriaxone: "yellow",
    Ceftazidime: "yellow",
    Cefiderocol: "yellow",
  },

  Ceftazidime: {
    Cefepime: "yellow",
    Ceftriaxone: "yellow",
    Cefotaxime: "yellow",
    Aztreonam: "red",
  },

  Cefuroxime: {
    Ceftriaxone: "yellow",
    Cefotaxime: "yellow",
    Cefaclor: "yellow",
    Ceftibuten: "yellow",
  },

  Cefalexin: {
    Cefaclor: "red",
    Cefadroxil: "red",
    Cefazolin: "yellow",
  },

  Cefaclor: {
    Cefalexin: "red",
    Cefuroxime: "yellow",
    Cefamandole: "yellow",
  },

  Ceftazidime: {
    Aztreonam: "red",
  },
};

/*
=====================================================
MỘT SỐ QUAN HỆ PPL
=====================================================
*/

const pplGroups = [
  ["Amoxicillin", "Penicillin G"],
  ["Amoxicillin", "Penicillin V"],
  ["Penicillin G", "Penicillin V"],
  ["Penicillin G", "Piperacillin"],
  ["Penicillin V", "Piperacillin"],
];

/*
=====================================================
TẠO MA TRẬN
=====================================================
*/

function getRisk(drugA, drugB) {
  if (drugA === drugB) {
    return "black";
  }

  if (
    allergyRelations[drugA] &&
    allergyRelations[drugA][drugB]
  ) {
    return allergyRelations[drugA][drugB];
  }

  if (
    allergyRelations[drugB] &&
    allergyRelations[drugB][drugA]
  ) {
    return allergyRelations[drugB][drugA];
  }

  const pplExists = pplGroups.some(
    ([a, b]) =>
      (a === drugA && b === drugB) ||
      (a === drugB && b === drugA)
  );

  if (pplExists) {
    return "gray";
  }

  return "none";
}

/*
=====================================================
COMPONENT
=====================================================
*/

export default function Allergy() {
  const [search, setSearch] = useState("");
  const [selectedDrug, setSelectedDrug] = useState("");
  const [showAll, setShowAll] = useState(false);

  // =====================================================
  // KIỂM SOÁT HIỂN THỊ HỘP GỢI Ý
  // =====================================================

  const [showSuggestions, setShowSuggestions] = useState(false);

  /*
  -----------------------------------------------
  GỢI Ý THUỐC
  -----------------------------------------------
  */

  const suggestions = useMemo(() => {
    if (!search.trim()) {
      return antibiotics;
    }

    const keyword = search
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return antibiotics.filter((drug) =>
      drug
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .includes(keyword)
    );
  }, [search]);

  /*
  -----------------------------------------------
  THUỐC LIÊN QUAN
  -----------------------------------------------
  */

  const relatedDrugs = useMemo(() => {
    if (!selectedDrug) {
      return [];
    }

    return antibiotics.filter((drug) => {
      if (drug === selectedDrug) return true;

      return getRisk(selectedDrug, drug) !== "none";
    });
  }, [selectedDrug]);

  /*
  -----------------------------------------------
  KẾT QUẢ NGUY CƠ
  -----------------------------------------------
  */

  const riskResults = useMemo(() => {
    if (!selectedDrug) {
      return [];
    }

    return antibiotics
      .filter((drug) => drug !== selectedDrug)
      .map((drug) => ({
        drug,
        risk: getRisk(selectedDrug, drug),
      }))
      .filter((item) =>
        ["red", "yellow", "gray"].includes(item.risk)
      )
      .sort((a, b) => {
        const order = {
          red: 0,
          yellow: 1,
          gray: 2,
        };

        return order[a.risk] - order[b.risk];
      });
  }, [selectedDrug]);

  /*
  -----------------------------------------------
  GỢI Ý THUỐC
  -----------------------------------------------
  */

  const alternatives = useMemo(() => {
    if (!selectedDrug) {
      return [];
    }

    return antibiotics.filter((drug) => {
      if (drug === selectedDrug) {
        return false;
      }

      return getRisk(selectedDrug, drug) === "none";
    });
  }, [selectedDrug]);

  /*
  =====================================================
  TRA CỨU
  =====================================================
  */

  const handleSearch = () => {
    // QUAN TRỌNG:
    // Bấm Tra cứu thì đóng hộp gợi ý
    setShowSuggestions(false);

    if (!search.trim()) {
      return;
    }

    const exact = antibiotics.find(
      (drug) =>
        drug.toLowerCase() ===
        search.trim().toLowerCase()
    );

    if (exact) {
      setSelectedDrug(exact);
      return;
    }

    if (suggestions.length > 0) {
      setSelectedDrug(suggestions[0]);
      setSearch(suggestions[0]);
    }
  };

  /*
  =====================================================
  CHỌN THUỐC TỪ HỘP GỢI Ý
  =====================================================
  */

  const handleSelectDrug = (drug) => {
    setSelectedDrug(drug);
    setSearch(drug);

    // Chọn thuốc xong thì đóng hộp gợi ý
    setShowSuggestions(false);
  };

  const visibleRows = showAll
    ? antibiotics
    : selectedDrug
      ? relatedDrugs
      : antibiotics;

  const visibleColumns = showAll
    ? antibiotics
    : selectedDrug
      ? relatedDrugs
      : antibiotics;

  return (
    <div className="allergy-page">

      {/* =========================================
          PAGE HEADER
      ========================================= */}

      <div className="allergy-page-header">
        <h1>DỊ ỨNG THUỐC</h1>

        <p>
          Tra cứu dị ứng chéo giữa các kháng sinh β-lactam
        </p>
      </div>

      {/* =========================================
          SEARCH
      ========================================= */}

      <section className="allergy-search-card">

        <div className="allergy-search-title">
          <div>
            <strong>Chọn thuốc cần tra cứu</strong>

            <span>
              Nhập tên thuốc hoặc chọn từ danh sách gợi ý
            </span>
          </div>
        </div>

        <div className="allergy-search-row">

          <div className="allergy-search-input">

            <Search size={21} />

            <input
              type="text"
              value={search}
              placeholder="Ví dụ: Ceftriaxone"

              onChange={(e) => {
                setSearch(e.target.value);

                // Khi người dùng nhập lại thì hiện gợi ý
                setShowSuggestions(true);
              }}

              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />

            <ChevronDown size={19} />

          </div>

          <button
            className="allergy-search-button"
            onClick={handleSearch}
          >
            <Search size={19} />
            Tra cứu
          </button>

        </div>

        {/* =========================================
            GỢI Ý THUỐC
            Chỉ hiện khi người dùng đang nhập
            ========================================= */}

        {showSuggestions &&
          search &&
          suggestions.length > 0 && (
            <div className="allergy-suggestions">

              {suggestions
                .slice(0, 6)
                .map((drug) => (
                  <button
                    key={drug}
                    onClick={() =>
                      handleSelectDrug(drug)
                    }
                  >
                    <Pill size={17} />

                    <span>
                      <strong>{drug}</strong>

                      <small>
                        Kháng sinh β-lactam
                      </small>
                    </span>
                  </button>
                ))}

            </div>
          )}

      </section>

      {/* =========================================
          MAIN GRID
      ========================================= */}

      <div className="allergy-main-grid">

        {/* =======================================
            MATRIX
        ======================================= */}

        <section className="allergy-matrix-card">

          <div className="allergy-card-header">

            <div>
              <h2>
                Bảng dị ứng chéo kháng sinh β-lactam
              </h2>

              <p>
                {selectedDrug
                  ? `Đang hiển thị mối liên quan với ${selectedDrug}`
                  : "Chọn một thuốc để xem các mối liên quan"}
              </p>
            </div>

            <button
              className={
                showAll
                  ? "matrix-toggle"
                  : "matrix-toggle active"
              }
              onClick={() => setShowAll(false)}
            >
              <Eye size={17} />
              Chỉ hiển thị liên quan
            </button>

            <button
              className={
                showAll
                  ? "matrix-toggle active"
                  : "matrix-toggle"
              }
              onClick={() => setShowAll(true)}
            >
              Hiện tất cả
            </button>

          </div>

          <div className="allergy-table-wrapper">

            <table className="allergy-table">

              <thead>
                <tr>

                  <th className="allergy-corner">
                    <em>
                      Beta-lactam
                      <br />
                      Antibiotic
                    </em>
                  </th>

                  {visibleColumns.map((drug) => (
                    <th
                      key={drug}
                      className={
                        selectedDrug === drug
                          ? "selected-header"
                          : ""
                      }
                    >
                      <span>{drug}</span>
                    </th>
                  ))}

                </tr>
              </thead>

              <tbody>

                {visibleRows.map((rowDrug) => (

                  <tr key={rowDrug}>

                    <th
                      className={
                        selectedDrug === rowDrug
                          ? "selected-row-header"
                          : ""
                      }
                    >
                      {rowDrug}
                    </th>

                    {visibleColumns.map((columnDrug) => {

                      const risk = getRisk(
                        rowDrug,
                        columnDrug
                      );

                      const isSelected =
                        selectedDrug === rowDrug ||
                        selectedDrug === columnDrug;

                      return (
                        <td
                          key={`${rowDrug}-${columnDrug}`}
                          className={`
                            allergy-cell
                            risk-${risk}
                            ${
                              isSelected
                                ? "cell-selected"
                                : ""
                            }
                          `}
                          title={
                            `${rowDrug} – ${columnDrug}: ${
                              riskLabels[risk]
                            }`
                          }
                        >

                          {risk === "none" && (
                           <span className="allergy-safe-check">
                           <Check size={11} />
                           </span>
                         )}

                          {risk === "black" && null}

                        </td>
                      );
                    })}

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* =====================================
              LEGEND
          ===================================== */}

          <div className="allergy-legend">

            <strong>Chú thích màu sắc</strong>

            <div className="legend-list">

              <div>
                <span className="legend-color black"></span>

                <small>
                  Cùng thuốc (đường chéo chính)
                  <br />
                  
                </small>
              </div>

              <div>
                <span className="legend-color gray"></span>

                <small>
                  Khả năng dị ứng do Penicilloyl-poly-L-lysine (PPL)
                  <br />
            
                </small>
              </div>

              <div>
                <span className="legend-color yellow"></span>

                <small>
                  Có khả năng dị ứng chéo dựa trên tương đồng chuỗi bên R1/R2
                  <br />
                </small>
              </div>

              <div>
                <span className="legend-color red"></span>

                <small>
                  Có khả năng dị ứng chéo do giống nhau tại R1/R2
                  <br />
                </small>
              </div>

              <div className="legend-check">
  <span className="allergy-safe-check legend-safe-check">
    <Check size={12} />
  </span>

  <small>
    Không có nguy cơ dị ứng chéo

    <br />
  </small>
</div>

            </div>

          </div>

          <div className="allergy-reference">

            <div className="allergy-reference-title">
              <strong>Tài liệu tham khảo</strong>
            </div>

            <div className="allergy-reference-content">

              <div className="allergy-reference-name">
                ESCMID Clinical Guidelines on the Evaluation and Management
                of a Reported Antibiotic Allergy (2026)
              </div>

              <div className="allergy-reference-doi">
                doi: 10.1016/j.cmi.2026.02.011
              </div>

            </div>

          </div>

        </section>

        {/* =======================================
            RIGHT SIDE
        ======================================= */}

        <aside className="allergy-results">

          {/* =====================================
              RESULT CARD
          ===================================== */}

          <section className="allergy-result-card">

            <div className="result-card-header">

              <h2>
                Kết quả tra cứu
                {selectedDrug
                  ? `: ${selectedDrug}`
                  : ""}
              </h2>

              {selectedDrug && (
                <button
                  className="clear-drug-button"
                  onClick={() => {
                    setSelectedDrug("");
                    setSearch("");
                    setShowSuggestions(false);
                  }}
                >
                  <X size={18} />
                </button>
              )}

            </div>

            {!selectedDrug ? (

              <div className="result-empty">

                <ShieldCheck size={48} />

                <strong>
                  Chưa chọn thuốc
                </strong>

                <p>
                  Nhập tên thuốc để xem nguy cơ
                  dị ứng chéo.
                </p>

              </div>

            ) : (

              <>

                <div className="result-summary">

                  <AlertTriangle size={18} />

                  <strong>
                    Có {riskResults.length} mối liên quan
                    cần lưu ý
                  </strong>

                </div>

                <div className="risk-result-list">

                  {riskResults.map((item) => (

                    <div
                      key={item.drug}
                      className="risk-result-item"
                    >

                      <span
                        className={`risk-dot ${item.risk}`}
                      ></span>

                      <div>

                        <strong>
                          {item.drug}
                        </strong>

                        <p>

                          {item.risk === "red" &&
                            "Nguy cơ dị ứng chéo cao hơn do tương đồng chuỗi bên R1/R2."}

                          {item.risk === "yellow" &&
                            "Có khả năng dị ứng chéo dựa trên tương đồng chuỗi bên và/hoặc dữ liệu lâm sàng."}

                          {item.risk === "gray" &&
                            "Có khả năng dị ứng liên quan đến PPL."}

                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              </>

            )}

          </section>

          {/* =====================================
              ALTERNATIVES
          ===================================== */}

          <section className="allergy-alternative-card">

            <div className="alternative-title">

              <div className="alternative-icon">
                <Check size={21} />
              </div>

              <div>
                <h2>
                  Gợi ý thuốc có thể sử dụng
                </h2>

                <p>
                  Các thuốc không ghi nhận nguy cơ
                  dị ứng chéo theo ma trận hiện tại.
                </p>
              </div>

            </div>

            {selectedDrug ? (

              <div className="alternative-list">

                {alternatives.map((drug) => (

                  <button
                    key={drug}
                    onClick={() =>
                      handleSelectDrug(drug)
                    }
                  >
                    {drug}
                  </button>

                ))}

              </div>

            ) : (

              <div className="alternative-empty">
                Chọn một thuốc để xem gợi ý.
              </div>

            )}

            <div className="alternative-note">

              <Info size={18} />

              <span>
                Gợi ý này chỉ dựa trên ma trận
                dị ứng chéo. Cần kết hợp tiền sử
                dị ứng, tình trạng lâm sàng và đánh
                giá của người bệnh trước khi lựa chọn.
              </span>

            </div>

          </section>

        </aside>

      </div>

    </div>
  );
}