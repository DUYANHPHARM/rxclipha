import "./DrugLookup.css";

import {
  Search,
  Pill,
  Syringe,
  FileText,
  CircleAlert,
  ShieldAlert,
  HeartPulse,
  Droplets,
  BookOpen,
  ClipboardList,
  FlaskConical,
  Package,
  Thermometer,
  Info,
} from "lucide-react";

import { useMemo, useState } from "react";

/* =========================================================
   DỮ LIỆU MẪU
   Sau khi xác nhận cấu trúc DrugList sẽ nối Google Sheets
========================================================= */

const sampleDrugs = [
  {
    tenThuoc: "Ciprofloxacin",
    hoatChat: "Ciprofloxacin",
    nhomThuoc: "Fluoroquinolone thế hệ 2",
    hamLuong: "500 mg",

    chiDinh:
      "Nhiễm khuẩn đường tiết niệu phức tạp, nhiễm khuẩn tiêu hóa, nhiễm khuẩn da – mô mềm, viêm xương khớp, nhiễm khuẩn hô hấp và các chỉ định phù hợp theo hướng dẫn điều trị.",

    lieuThongThuong:
      "400 mg mỗi 8–12 giờ đường tĩnh mạch hoặc 500–750 mg mỗi 12 giờ đường uống.",

    lieuThan:
      "Điều chỉnh liều theo độ thanh thải creatinin. Cần đánh giá mức độ suy thận trước khi lựa chọn liều.",

    lieuGan:
      "Thường không cần điều chỉnh liều ở người bệnh suy gan nhẹ đến trung bình; cân nhắc theo tình trạng lâm sàng.",

    chongChiDinh:
      "Quá mẫn với ciprofloxacin hoặc các quinolone khác; sử dụng đồng thời với một số thuốc chống chỉ định theo hướng dẫn sử dụng thuốc.",

    thanTrong:
      "Tiền sử co giật hoặc rối loạn thần kinh trung ương; nguy cơ viêm gân và đứt gân; kéo dài QT; rối loạn nhịp; cần lưu ý ở người bệnh suy thận.",

    ghiChu:
      "Uống cách xa các chế phẩm chứa Mg2+, Ca2+, Al3+ và các cation đa hóa trị để hạn chế ảnh hưởng đến hấp thu thuốc.",

    coTiemTruyen: true,

    dangBaoChe:
      "Dung dịch tiêm 200 mg/100 mL hoặc 400 mg/200 mL.",

    duongDung:
      "Truyền tĩnh mạch.",

    huongDanPha:
      "Dung dịch tiêm truyền trong hơn 60 phút (truyền chậm qua tĩnh mạch lớn nguy cơ kích thích tĩnh mạch như châm chích nóng đau, đỏ, sưng)",

    baoQuan:
      "Dung dịch trong suốt hoặc vàng bảo quản nhiệt độ phòng (không bảo quản trong tủ lạnh vì nguy cơ bị kết tinh). Nên sử dụng ngay sau khi mở nắp (độ bền hoá học có thể được 14 ngày khi bảo quản nhiệt độ thường tuy nhiên không đảm bảo độ an toàn vi sinh).",

    chuYDacBiet:
      "Kiểm tra dung dịch trước khi truyền. Không sử dụng nếu có thay đổi màu sắc hoặc xuất hiện tiểu phân bất thường, tránh ánh sáng.",

    luuYLamSang:
      "Theo dõi phản ứng tại vị trí truyền, chức năng thận và các dấu hiệu bất lợi liên quan đến quinolone.",

    taiLieu: [
      "Bộ Y tế (2022). Dược thư quốc gia Việt Nam, lần xuất bản thứ ba.",
      "Hướng dẫn sử dụng thuốc của nhà sản xuất.",
    ],
  },

  {
    tenThuoc: "Repaglinid",
    hoatChat: "Repaglinid",
    nhomThuoc: "Glinid",
    hamLuong: "0,5 mg",

    chiDinh:
      "Điều trị đái tháo đường type 2 phối hợp với chế độ ăn và luyện tập khi cần kiểm soát đường huyết.",

    lieuThongThuong:
      "Khởi đầu 0,5 mg trước mỗi bữa ăn chính. Có thể điều chỉnh liều dựa trên đáp ứng đường huyết.",

    lieuThan:
      "Suy thận nhẹ – trung bình: thường không cần hiệu chỉnh đáng kể. Suy thận nặng: khởi đầu liều thấp và tăng liều thận trọng.",

    lieuGan:
      "Suy gan nhẹ: có thể cần khởi đầu liều thấp và tăng khoảng cách giữa các lần điều chỉnh. Suy gan nặng: tránh dùng.",

    chongChiDinh:
      "Đái tháo đường type 1, nhiễm toan ceton do đái tháo đường, suy gan nặng và một số phối hợp thuốc chống chỉ định.",

    thanTrong:
      "Theo dõi nguy cơ hạ đường huyết, đặc biệt khi bỏ bữa, thay đổi chế độ ăn hoặc phối hợp với thuốc hạ đường huyết khác.",

    ghiChu:
      "Nếu bỏ bữa thì bỏ liều tương ứng. Cần cá thể hóa liều dựa trên đường huyết và đáp ứng điều trị.",

    coTiemTruyen: false,

    taiLieu: [
      "Hướng dẫn sử dụng thuốc của nhà sản xuất.",
      "Dược thư quốc gia Việt Nam.",
    ],
  },
];

/* =========================================================
   NORMALIZE
========================================================= */

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/* =========================================================
   COMPONENT
========================================================= */

export default function DrugLookup() {
  const [keyword, setKeyword] = useState("");
  const [selectedDrug, setSelectedDrug] = useState(null);

  // Trạng thái hiển thị hộp gợi ý
  const [showSuggestions, setShowSuggestions] =
    useState(false);

  const suggestions = useMemo(() => {
    const value = normalizeText(keyword);

    if (!value) return [];

    return sampleDrugs
      .filter((drug) => {
        return (
          normalizeText(drug.tenThuoc).includes(value) ||
          normalizeText(drug.hoatChat).includes(value)
        );
      })
      .slice(0, 8);
  }, [keyword]);

  /* =========================================================
     TRA CỨU THUỐC
  ========================================================= */

  const handleLookup = () => {
    // Khi bấm Tra cứu -> ẩn hộp gợi ý
    setShowSuggestions(false);

    const value = normalizeText(keyword);

    if (!value) {
      setSelectedDrug(null);
      return;
    }

    const result = sampleDrugs.find((drug) => {
      return (
        normalizeText(drug.tenThuoc) === value ||
        normalizeText(drug.hoatChat) === value
      );
    });

    if (result) {
      setSelectedDrug(result);
      return;
    }

    const partialResult = sampleDrugs.find((drug) => {
      return (
        normalizeText(drug.tenThuoc).includes(value) ||
        normalizeText(drug.hoatChat).includes(value)
      );
    });

    setSelectedDrug(partialResult || null);
  };

  /* =========================================================
     CHỌN THUỐC TỪ GỢI Ý
  ========================================================= */

  const handleSuggestionClick = (drug) => {
    setKeyword(drug.tenThuoc);
    setSelectedDrug(drug);

    // Chọn thuốc -> ẩn hộp gợi ý
    setShowSuggestions(false);
  };

  return (
    <div className="drug-lookup-page">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="drug-lookup-page-header">
        <div>
          <h1>
            TRA CỨU THUỐC
          </h1>

          <p>
            Tra cứu nhanh thông tin thuốc thường dùng trong lâm sàng
          </p>
        </div>
      </div>

      {/* =================================================
          SEARCH CARD
      ================================================= */}

      <section className="drug-search-card">

        <div className="drug-search-title">

          <div className="drug-search-icon">
            <ClipboardList size={22} />
          </div>

          <div>
            <h2>
              TRA CỨU THÔNG TIN THUỐC
            </h2>

            <p>
              Nhập tên hoạt chất hoặc tên thuốc
            </p>
          </div>

        </div>

        <div className="drug-search-divider"></div>

        <div className="drug-search-row">

          <div className="drug-search-input-wrap">

            <Search size={21} />

            <input
              value={keyword}
              placeholder="Ví dụ: Ciprofloxacin"

              onChange={(e) => {
                const value = e.target.value;

                setKeyword(value);

                // Khi người dùng nhập lại -> hiện gợi ý
                setShowSuggestions(
                  value.trim().length > 0
                );

                // Đang nhập lại -> xóa kết quả cũ
                setSelectedDrug(null);
              }}

              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLookup();
                }
              }}
            />

          </div>

          <button
            className="drug-search-button"
            onClick={handleLookup}
          >
            <Search size={18} />
            Tra cứu
          </button>

        </div>

        {/* =================================================
            GỢI Ý THUỐC
        ================================================= */}

        {showSuggestions &&
          suggestions.length > 0 && (
            <div className="drug-suggestions">

              {suggestions.map((drug) => (

                <button
                  key={drug.tenThuoc}
                  onClick={() =>
                    handleSuggestionClick(drug)
                  }
                >

                  <Pill size={16} />

                  <span>

                    <strong>
                      {drug.tenThuoc}
                    </strong>

                    <small>
                      {drug.hoatChat}
                    </small>

                  </span>

                </button>

              ))}

            </div>
          )}

      </section>

      {/* =================================================
          RESULT
      ================================================= */}

      {selectedDrug ? (

        <DrugResult drug={selectedDrug} />

      ) : (

        <div className="drug-empty-state">

          <Pill size={42} />

          <h2>
            Tra cứu thông tin thuốc
          </h2>

          <p>
            Nhập tên thuốc hoặc hoạt chất để xem thông tin.
          </p>

        </div>

      )}

    </div>
  );
}

/* =========================================================
   RESULT
========================================================= */

function DrugResult({ drug }) {
  return (
    <section className="drug-result">

      {/* =================================================
          TWO MAIN BLOCKS
      ================================================= */}

      <div
        className={
          drug.coTiemTruyen
            ? "drug-result-grid has-injection"
            : "drug-result-grid"
        }
      >

        {/* =================================================
            LEFT BLOCK
        ================================================= */}

        <div className="drug-main-card">

          <div className="drug-card-header">

            <div>

              <span className="drug-section-label">
                THÔNG TIN THUỐC
              </span>

              <h2>
                {drug.tenThuoc}
              </h2>

              <p>
                {drug.nhomThuoc}
              </p>

            </div>

            <div className="drug-type-badge">
              {drug.hoatChat}
            </div>

          </div>

          {/* CHỈ ĐỊNH */}

          <InfoBlock
            className="indication"
            icon={<FileText size={21} />}
            title="Chỉ định"
          >
            <p>
              {drug.chiDinh}
            </p>
          </InfoBlock>

          {/* LIỀU DÙNG */}

          <div className="drug-info-block dosage-block">

            <div className="drug-info-heading">

              <HeartPulse size={21} />

              <span>
                Liều dùng
              </span>

            </div>

            <div className="dosage-item dosage-normal">

              <div className="dosage-title">

                <Pill size={17} />

                <strong>
                  Liều thông thường
                </strong>

              </div>

              <p>
                {drug.lieuThongThuong}
              </p>

            </div>

            <div className="dosage-item dosage-renal">

              <div className="dosage-title">

                <Droplets size={17} />

                <strong>
                  Hiệu chỉnh theo chức năng thận
                </strong>

              </div>

              <p>
                {drug.lieuThan}
              </p>

            </div>

            <div className="dosage-item dosage-hepatic">

              <div className="dosage-title">

                <HeartPulse size={17} />

                <strong>
                  Hiệu chỉnh theo chức năng gan
                </strong>

              </div>

              <p>
                {drug.lieuGan}
              </p>

            </div>

          </div>

          {/* CHỐNG CHỈ ĐỊNH */}

          <InfoBlock
            className="contraindication"
            icon={<ShieldAlert size={21} />}
            title="Chống chỉ định"
          >
            <p>
              {drug.chongChiDinh}
            </p>
          </InfoBlock>

          {/* THẬN TRỌNG */}

          <InfoBlock
            className="precaution"
            icon={<CircleAlert size={21} />}
            title="Thận trọng"
          >
            <p>
              {drug.thanTrong}
            </p>
          </InfoBlock>

          {/* GHI CHÚ */}

          <InfoBlock
            className="note"
            icon={<Info size={21} />}
            title="Ghi chú"
          >
            <p>
              {drug.ghiChu}
            </p>
          </InfoBlock>

        </div>

        {/* =================================================
            RIGHT BLOCK
        ================================================= */}

        {drug.coTiemTruyen && (

          <div className="drug-injection-card">

            <div className="drug-card-header injection-header">

              <div className="injection-title">

                <Syringe size={23} />

                <h2>
                  Thông tin pha tiêm / truyền
                </h2>

              </div>

            </div>

            {/* DẠNG BÀO CHẾ */}

            <InjectionBlock
              icon={<FlaskConical size={21} />}
              title="Dạng bào chế"
            >
              <p>
                {drug.dangBaoChe}
              </p>
            </InjectionBlock>

            {/* ĐƯỜNG DÙNG */}

            <InjectionBlock
              icon={<Syringe size={21} />}
              title="Đường dùng & hướng dẫn pha"
            >
              <p>
                {drug.duongDung}
              </p>

              <p>
                {drug.huongDanPha}
              </p>
            </InjectionBlock>

            {/* BẢO QUẢN */}

            <InjectionBlock
              icon={<Package size={21} />}
              title="Bảo quản"
            >
              <p>
                {drug.baoQuan}
              </p>
            </InjectionBlock>

            {/* CHÚ Ý ĐẶC BIỆT */}

            <InjectionBlock
              icon={<CircleAlert size={21} />}
              title="Chú ý đặc biệt"
              className="special"
            >
              <p>
                {drug.chuYDacBiet}
              </p>
            </InjectionBlock>

            {/* LƯU Ý LÂM SÀNG */}

            <InjectionBlock
              icon={<FileText size={21} />}
              title="Lưu ý lâm sàng"
            >
              <p>
                {drug.luuYLamSang}
              </p>
            </InjectionBlock>

          </div>

        )}

      </div>

      {/* =================================================
          REFERENCES — CHUNG CHO CẢ 2 BLOCK
      ================================================= */}

      <div className="drug-reference-card">

        <div className="drug-reference-title">

          <BookOpen size={21} />

          <span>
            TÀI LIỆU THAM KHẢO
          </span>

        </div>

        <div className="drug-reference-list">

          {drug.taiLieu?.map((item, index) => (

            <div
              className="drug-reference-item"
              key={index}
            >

              <strong>
                [{index + 1}]
              </strong>

              <span>
                {item}
              </span>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

/* =========================================================
   GENERIC INFO BLOCK
========================================================= */

function InfoBlock({
  icon,
  title,
  children,
  className = "",
}) {
  return (
    <div
      className={`drug-info-block ${className}`}
    >

      <div className="drug-info-heading">

        {icon}

        <span>
          {title}
        </span>

      </div>

      <div className="drug-info-content">
        {children}
      </div>

    </div>
  );
}

/* =========================================================
   INJECTION BLOCK
========================================================= */

function InjectionBlock({
  icon,
  title,
  children,
  className = "",
}) {
  return (
    <div
      className={`injection-info-block ${className}`}
    >

      <div className="injection-info-heading">

        {icon}

        <span>
          {title}
        </span>

      </div>

      <div className="injection-info-content">
        {children}
      </div>

    </div>
  );
}