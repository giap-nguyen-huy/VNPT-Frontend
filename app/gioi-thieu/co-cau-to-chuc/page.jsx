import Link from "next/link";
import Image from "next/image";
import SiteFooter from "../../../components/site-footer";
import SiteHeader from "../../../components/site-header";

const organizationChart =
  "https://benhvienhuongson.vn/readfile/640px/autopx/uploads/858So%20do%20to%20chuc%20TTYT.png";

export const metadata = {
  title: "Cơ cấu tổ chức",
  description: "Sơ đồ tổ chức, chức năng, nhiệm vụ và cơ cấu các khoa phòng của Trung tâm Y tế huyện Hương Sơn.",
};

const duties = [
  "Thực hiện các hoạt động phòng chống dịch bệnh truyền nhiễm, HIV/AIDS, bệnh không lây nhiễm, bệnh chưa rõ nguyên nhân; tiêm chủng phòng bệnh; y tế trường học; phòng, chống các yếu tố nguy cơ tác động lên sức khỏe, phát sinh, lây lan dịch, bệnh; quản lý và nâng cao sức khỏe cho người dân.",
  "Thực hiện các hoạt động bảo vệ môi trường đối với các cơ sở y tế; vệ sinh và sức khỏe lao động, phòng chống bệnh nghề nghiệp, tai nạn thương tích; vệ sinh trong hoạt động mai táng, hỏa táng; giám sát chất lượng nước dùng cho ăn uống, sinh hoạt và dinh dưỡng cộng đồng.",
  "Thực hiện các hoạt động phòng chống ngộ độc thực phẩm trên địa bàn; tham gia thẩm định cơ sở đủ điều kiện sản xuất, kinh doanh thực phẩm trên địa bàn theo phân cấp; tham gia thanh tra, kiểm tra, giám sát công tác phòng chống ngộ độc thực phẩm, phòng chống bệnh truyền qua thực phẩm; hướng dẫn, giám sát cơ sở sản xuất, kinh doanh thực phẩm, ăn uống trong việc bảo đảm an toàn thực phẩm theo quy định của pháp luật và thực hiện các nhiệm vụ khác về an toàn thực phẩm theo quy định của pháp luật và theo phân công, phân cấp.",
  "Thực hiện khám bệnh, chữa bệnh và chăm sóc sức khỏe cho người bệnh: tiếp nhận mọi người bệnh đến cấp cứu, khám bệnh, chữa bệnh nội trú và ngoại trú theo các chế độ chính sách Nhà nước quy định; tổ chức khám sức khỏe và chứng nhận sức khỏe theo quy định của Nhà nước.",
  "Thực hiện các hoạt động chăm sóc sức khỏe sinh sản và cải thiện tình trạng dinh dưỡng bà mẹ, trẻ em; thực hiện công tác dân số, kế hoạch hóa gia đình theo quy định của pháp luật.",
  "Thực hiện các xét nghiệm, chẩn đoán hình ảnh phục vụ cho hoạt động chuyên môn, kỹ thuật theo chức năng, nhiệm vụ của Trung tâm và nhu cầu của người dân; tổ chức thực hiện các biện pháp bảo đảm an toàn sinh học tại phòng xét nghiệm và an toàn bức xạ theo quy định.",
  "Thực hiện tuyên truyền, cung cấp thông tin về chủ trương, chính sách pháp luật của Đảng, Nhà nước về y tế; tổ chức các hoạt động truyền thông, giáo dục sức khỏe về y tế, chăm sóc sức khỏe trên địa bàn.",
  "Chỉ đạo tuyến, hướng dẫn về chuyên môn kỹ thuật đối với các phòng khám đa khoa khu vực, nhà hộ sinh, trạm y tế xã, thị trấn, y tế thôn bản, cô đỡ thôn, bản và các cơ sở y tế thuộc cơ quan, trường học, công nông trường, xí nghiệp trên địa bàn huyện.",
  "Thực hiện đào tạo liên tục cho đội ngũ viên chức thuộc thẩm quyền quản lý theo quy định; tập huấn, bồi dưỡng cập nhật kiến thức chuyên môn, nghiệp vụ thuộc lĩnh vực phụ trách cho đội ngũ nhân viên y tế thôn, bản và các đối tượng khác theo phân công, phân cấp của Sở Y tế; là cơ sở thực hành trong đào tạo khối ngành sức khỏe và hướng dẫn thực hành để cấp chứng chỉ hành nghề khám bệnh, chữa bệnh theo quy định của pháp luật.",
  "Thực hiện việc cung ứng, bảo quản, cấp phát, sử dụng và tiếp nhận thuốc, vắc xin, sinh phẩm y tế, hóa chất, trang thiết bị phục vụ cho hoạt động chuyên môn theo phân cấp của UBND tỉnh và quy định của pháp luật.",
  "Triển khai thực hiện các dự án, chương trình y tế ở địa phương theo phân công, phân cấp của UBND tỉnh; tổ chức điều trị nghiện chất bằng thuốc thay thế theo quy định của pháp luật; thực hiện kết hợp quân - dân y theo tình hình thực tế ở địa phương.",
  "Thực hiện ký hợp đồng với cơ quan bảo hiểm xã hội để tổ chức khám bệnh, chữa bệnh bảo hiểm y tế tại Trung tâm Y tế và các đơn vị y tế thuộc Trung tâm Y tế theo quy định của pháp luật.",
  "Nghiên cứu và tham gia nghiên cứu khoa học, ứng dụng các tiến bộ khoa học, kỹ thuật về lĩnh vực liên quan.",
  "Công tác Dân số - Kế hoạch hóa gia đình (có 07 nhiệm vụ theo Hướng dẫn liên ngành số 2480/HDLN-SYT-SNV ngày 29/11/2018 của Sở Y tế, Sở Nội vụ Hà Tĩnh).",
  "Thực hiện chế độ thống kê, báo cáo theo quy định của pháp luật.",
  "Thực hiện quản lý nhân lực, tài chính, tài sản theo phân cấp và theo quy định của pháp luật.",
  "Hợp tác quốc tế về các lĩnh vực y tế theo quy định của Nhà nước.",
  "Thực hiện các nhiệm vụ, quyền hạn khác do UBND huyện giao.",
];

const functionalDepartments = [
  "Phòng Tổ chức - Hành chính",
  "Phòng Kế hoạch - Nghiệp vụ",
  "Phòng Tài chính - Kế toán",
  "Phòng Điều dưỡng",
  "Phòng Dân số - Truyền thông",
];

const clinicalDepartments = [
  "Khoa Ngoại tổng hợp",
  "Khoa Nội tổng hợp",
  "Khoa Nhi",
  "Khoa Phụ sản",
  "Khoa Y học cổ truyền",
  "Khoa Phục hồi chức năng",
  "Khoa Truyền nhiễm",
  "Khoa Khám bệnh - Hồi sức cấp cứu",
  "Khoa Xét nghiệm",
  "Khoa Liên chuyên khoa (Răng hàm mặt - Mắt - Tai mũi họng)",
  "Khoa Dược - Trang thiết bị - Vật tư y tế",
  "Khoa Kiểm soát nhiễm khuẩn",
  "Khoa Kiểm soát bệnh tật, HIV/AIDS và Y tế công cộng",
  "Khoa Dinh dưỡng",
  "Khoa An toàn thực phẩm",
  "Khoa Chẩn đoán hình ảnh",
  "Khoa Hồi sức tích cực - Chống độc",
  "Khoa Phẩu thuật - Gây mê hồi sức",
];

export default function OrganizationPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page organization-page">
        <section className="page-banner news-banner organization-banner">
          <div className="container">
            <span className="section-kicker">Trung tâm Y tế huyện Hương Sơn</span>
            <h1>Cơ cấu <span>tổ chức</span></h1>
            <div className="breadcrumb">
              <Link href="/">Trang chủ</Link>
              <span>/</span>
              <Link href="/gioi-thieu/gioi-thieu-chung">Giới thiệu</Link>
              <span>/</span>
              <strong>Cơ cấu tổ chức</strong>
            </div>
          </div>
        </section>

        <div className="container organization-content">
          <section className="organization-section">
            <h2>I. Sơ đồ tổ chức bộ máy Trung tâm Y tế huyện Hương Sơn</h2>
            <figure className="organization-chart">
              <a href={organizationChart} target="_blank" rel="noreferrer">
                <Image
                  src={organizationChart}
                  alt="Sơ đồ tổ chức bộ máy Trung tâm Y tế huyện Hương Sơn"
                  width={640}
                  height={480}
                  unoptimized
                />
                <figcaption>Mở sơ đồ gốc nếu ảnh không hiển thị.</figcaption>
              </a>
            </figure>
          </section>

          <section className="organization-section">
            <h2>II. Chức năng nhiệm vụ TTYT huyện Hương Sơn</h2>
            <h3>1. Vị trí</h3>
            <p>
              Trung tâm Y tế huyện Hương Sơn (sau đây gọi tắt là Trung tâm) là đơn vị sự nghiệp công lập trực thuộc Ủy ban nhân dân huyện, có tư cách pháp nhân, có trụ sở, con dấu, tài khoản riêng được mở tài khoản tại Kho bạc Nhà nước và Ngân hàng theo quy định của pháp luật.
            </p>
            <p>
              Trung tâm chịu sự chỉ đạo, quản lý trực tiếp và toàn diện về tổ chức, nhân lực, hoạt động, tài chính và cơ sở vật chất của Ủy ban nhân dân huyện; chịu sự lãnh đạo, chỉ đạo, quản lý trực tiếp về chuyên môn, nghiệp vụ của Sở Y tế Hà Tĩnh và các đơn vị tuyến trên.
            </p>

            <h3>2. Chức năng</h3>
            <p>
              Cung cấp dịch vụ chuyên môn, kỹ thuật về y tế dự phòng; dân số - kế hoạch hóa gia đình; khám bệnh, chữa bệnh, phục hồi chức năng và các dịch vụ y tế khác theo quy định của pháp luật.
            </p>

            <h3>Điều 4. Nhiệm vụ, quyền hạn</h3>
            <ol className="organization-duties">
              {duties.map((duty) => <li key={duty}>{duty}</li>)}
            </ol>
          </section>

          <section className="organization-section">
            <h2>Điều 5. Tổ chức bộ máy của Trung tâm</h2>
            <h3>1. Lãnh đạo Trung tâm</h3>
            <p>01 Giám đốc và 04 Phó Giám đốc.</p>

            <h3>2. Các phòng chức năng trực thuộc Trung tâm Y tế (05 phòng)</h3>
            <ul className="organization-units">
              {functionalDepartments.map((department) => <li key={department}>{department}</li>)}
            </ul>

            <h3>3. Các Khoa chuyên môn thuộc Trung tâm Y tế (18 khoa)</h3>
            <ul className="organization-units organization-clinical-units">
              {clinicalDepartments.map((department) => <li key={department}>{department}</li>)}
            </ul>

            <h3>4. Các đơn vị trực thuộc</h3>
            <p>25 Trạm Y tế cấp xã.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
