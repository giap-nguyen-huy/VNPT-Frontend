import Image from "next/image";
import DepartmentPageLayout from "../../../components/department-page-layout";

const organizationChart =
  "https://benhvienhuongson.vn/readfile/640px/autopx/uploads/167a.jpg";

export const metadata = {
  title: "Phòng Kế hoạch Tổng hợp",
};

const duties = [
  "Căn cứ vào nhiệm vụ của bệnh viện, hướng dẫn các khoa, phòng lập kế hoạch thực hiện các mặt hoạt động của bệnh viện.",
  "Tổ chức, theo dõi, đôn đốc, đánh giá hiệu quả việc thực hiện kế hoạch quy chế bệnh viện để báo cáo giám đốc xem xét, chỉ đạo.",
  "Tổ chức đào tạo liên tục cho các thành viên trong bệnh viện và tuyến dưới. Phối hợp với các trường để tổ chức thực hành cho học viên.",
  "Tổng kết đánh giá công tác chuyên môn, triển khai công tác nghiên cứu khoa học trong toàn bệnh viện.",
  "Tổ chức việc điều hòa phối hợp công tác giữa các khoa, phòng trong bệnh viện, giữa bệnh viện với các cơ quan có liên quan nhằm nâng cao hiệu quả công tác khám bệnh chữa bệnh của bệnh viện.",
  "Tham mưu cho Giám đốc về chỉ đạo và hỗ trợ chuyên môn kỹ thuật cho tuyến dưới.",
  "Tổ chức thực hiện công tác hợp tác quốc tế theo kế hoạch của bệnh viện và quy định của Nhà nước.",
  "Đảm bảo việc lưu trữ, thống kê, khai thác hồ sơ bệnh án theo quy định.",
  "Tổ chức công tác thường trực toàn bệnh viện.",
  "Xây dựng quy hoạch phát triển chuyên môn kỹ thuật của bệnh viện để trình giám đốc xét duyệt và báo cáo cấp trên.",
  "Định kỳ sơ kết, tổng kết công tác điều trị, báo cáo giám đốc và cơ quan cấp trên.",
  "Chuẩn bị các phương án phòng chống thiên tai, thảm họa và các trường hợp bất thường khác để trình giám đốc và các tổ chức thực hiện.",
];

const workAreas = [
  "Các bộ phận:",
  "Khám bệnh, chữa bệnh.",
  "Nghiên cứu khoa học và đào tạo cán bộ.",
  "Chỉ đạo tuyến.",
  "Hợp tác quốc tế.",
  "Báo cáo, thống kê, lưu trữ, thư viện.",
];

export default function PlanningDepartmentPage() {
  return (
    <DepartmentPageLayout title="Phòng KHTH">
      <section className="department-content-section">
        <h2>I. Cơ cấu tổ chức</h2>
        <figure className="department-chart">
          <a href={organizationChart} target="_blank" rel="noreferrer">
            <Image
              src={organizationChart}
              alt="Sơ đồ cơ cấu tổ chức Phòng Kế hoạch Tổng hợp"
              width={640}
              height={480}
              unoptimized
            />
            <figcaption>Mở sơ đồ gốc nếu ảnh không hiển thị.</figcaption>
          </a>
        </figure>
      </section>

      <section className="department-content-section">
        <h2>II. Vị trí chức năng, nhiệm vụ của phòng KHTH</h2>
        <p>
          Phòng Kế hoạch Tổng hợp của Bệnh viện đa khoa huyện Hương Sơn là phòng nghiệp vụ chịu sự lãnh đạo trực tiếp của Giám đốc Bệnh viện và chịu trách nhiệm trước Giám đốc về:
        </p>
        <ul className="department-list">
          <li>Kế hoạch hoạt động của các khoa, phòng.</li>
          <li>Đôn đốc và kiểm tra việc thực hiện quy chế bệnh viện.</li>
          <li>Tổ chức chỉ đạo công tác nghiệp vụ chuyên môn bệnh viện.</li>
        </ul>

        <h3>1. Nhiệm vụ</h3>
        <ol className="department-list">
          {duties.map((duty) => <li key={duty}>{duty}</li>)}
        </ol>

        <h3>2. Tổ chức</h3>
        <ol className="department-list">
          {workAreas.map((area) => <li key={area}>{area}</li>)}
        </ol>

        <h3>3. Lãnh đạo</h3>
        <ol className="department-list">
          <li>Trưởng phòng: 01 Bác sỹ.</li>
          <li>Phó trưởng phòng: 01 Cử nhân điều dưỡng.</li>
        </ol>
      </section>
    </DepartmentPageLayout>
  );
}
