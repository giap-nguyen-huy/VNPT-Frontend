import DepartmentPageLayout from "../../../components/department-page-layout";

export const metadata = {
  title: "Phòng Tổ chức - Hành chính",
};

const staff = [
  { name: "DS Lê Đình Hạnh", role: "Trưởng phòng", phone: "0914.927.924", tel: "0914927924" },
  { name: "Nguyễn Thị Hường", role: "Văn thư", phone: "0919.952.789", tel: "0919952789" },
  { name: "Hồ Huy An", role: "Bảo vệ", phone: "0914.540.420", tel: "0914540420" },
  { name: "Đào Viết Huy", role: "Bảo vệ", phone: "0919.169.132", tel: "0919169132" },
  { name: "Đào Thiện Thi", role: "Lái xe", phone: "0949.442.789", tel: "0949442789" },
  { name: "Nguyễn Thành Lợi", role: "Phụ trách điện nước", phone: "0987.219.452", tel: "0987219452" },
  { name: "Phan Thị Hoa", role: "Tạp vụ", phone: "0824.221.671", tel: "0824221671" },
];

const organizationDuties = [
  "Căn cứ vào nhiệm vụ chung của bệnh viện, lập kế hoạch tổ chức bộ máy, sắp xếp nhân lực, đào tạo nhân lực, kế hoạch tuyển dụng nhân lực để trình giám đốc xét duyệt và tổ chức thực hiện;",
  "Tổ chức thực hiện quản lý hồ sơ lí lịch theo phương pháp khoa học, làm thống kê báo cáo theo quy định;",
  "Xây dựng lề lối làm việc và quan hệ công tác giữa các khoa, phòng trình Giám đốc bệnh viện xét duyệt, tổ chức thực hiện;",
  "Tổ chức thực hiện tốt công tác bảo vệ chính trị nội bộ, quan hệ chặt chẽ với các tổ chức Đảng, chính quyền địa phương để phối hợp công tác trong công việc có liên quan.",
  "Tổ chức thực hiện các chế độ chính sách của Nhà nước, của Ngành Y tế đối với mọi viên chức và người bệnh trong bệnh viện;",
  "Phối hợp với các đoàn thể quần chúng tổ chức phong trào thi đua, các đợt học tập thời sự, chính trị, chính sách, văn hoá, ngoại ngữ để nâng cao y đức, tinh thần trách nhiện và thái độ phục vụ;",
  "Phân tích, tổng kết, đánh giá hiệu quả khách quan công tác quản lý, điều hành của đơn vị;",
  "Tham gia nghiên cứu khoa học, hướng dẫn, bồi dưỡng nghiệp vụ chuyên môn cho các viên chức nghiệp vụ cấp dưới trong việc triển khai công việc;",
  "Xây dựng quy hoạch cán bộ, quy hoạch phát triển nguồn nhân lực báo cáo Giám đốc trình cấp cấp thẩm quyền phê duyệt;",
  "Đề xuất việc điều động, bổ nhiệm cán bộ, viên chức.",
  "Báo cáo thống kê định kỳ hoặc đột xuất về số lượng, chất lượng đội ngũ viên chức, lao động trong đơn vị;",
  "Căn cứ kế hoạch công tác của đơn vị, lập kế hoạch công tác của phòng để trình Giám đốc phê duyệt và tổ chức thực hiện;",
];

const administrationDuties = [
  "Đảm bảo công tác tiếp khách, phục vụ các buổi hội nghị toàn bệnh viện.",
  "Tham gia kiểm tra chế độ bảo quản, sử dụng, vận hành các máy, thiết bị thông dụng của các khoa, phòng;",
  "Quản lý tài sản, nhà cửa, kho tàng, vật tư thiết bị thông dụng của bệnh viện;",
  "Quản lý phương tiện vận tải của bệnh viện. Điều động xe ô tô đi công tác và cấp cứu theo quy định;",
  "Tổ chức, thực hiện sửa chữa nhà cửa, duy tu, bảo dưỡng các máy thông dụng theo kế hoạch;",
  "Đảm bảo công tác trật tự trị an chung; Tham gia kiểm tra công tác bảo hộ lao động trong bệnh viện;",
  "Kiểm tra giám sát vệ sinh buồng bệnh, ngoại cảnh. Định kỳ tổ chức kiểm tra vệ sinh chung trong Trung tâm;",
  "Kiểm tra đôn đốc việc sử dụng hợp lý, có hiệu quả; chống lãng phí, tham nhũng.",
  "Tham gia kiểm tra chế độ bảo quản, sử dụng, vận hành các máy, thiết bị thông dụng của các khoa, phòng trong bệnh viện;",
  "Quản lý nhà cửa, kho tàng, vật tư thiết bị thông dụng của bệnh viện;",
];

export default function OrganizationAdministrationPage() {
  return (
    <DepartmentPageLayout title="Phòng TCHC">
      <section className="department-content-section">
        <h2>I. Giới thiệu</h2>
        <p>
          Phòng Tổ chức - Hành chính là phòng chức năng, chịu sự lãnh đạo trực tiếp của Giám đốc bệnh viện và chịu trách nhiệm trước Giám đốc về:
        </p>
        <ul className="department-list">
          <li>Công tác tổ chức cán bộ;</li>
          <li>Công tác bảo vệ chính trị nội bộ của bệnh viện;</li>
          <li>Công tác Hành chính trong bệnh viện.</li>
        </ul>
      </section>

      <section className="department-content-section">
        <h2>II. Chức năng, nhiệm vụ</h2>
        <h3>Công tác Tổ chức</h3>
        <ul className="department-list">
          {organizationDuties.map((duty) => <li key={duty}>{duty}</li>)}
        </ul>

        <h3>Công tác Hành chính - Tổng hợp</h3>
        <ul className="department-list">
          {administrationDuties.map((duty) => <li key={duty}>{duty}</li>)}
        </ul>
      </section>

      <section className="department-content-section">
        <h2>III. Cơ cấu Tổ chức và nhân sự</h2>
        <p>Phòng Tổ chức – Hành chính gồm có 7 thành viên, gồm 01 Trưởng phòng và 06 nhân viên:</p>
        <ul className="department-contacts">
          {staff.map((member) => (
            <li className="department-contact" key={member.tel}>
              <strong>{member.name} — {member.role}</strong>
              <span>Số điện thoại</span>
              <a href={`tel:${member.tel}`}>{member.phone}</a>
            </li>
          ))}
        </ul>
      </section>
    </DepartmentPageLayout>
  );
}
