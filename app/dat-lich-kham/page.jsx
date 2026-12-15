import SiteFooter from "../../components/site-footer";
import SiteHeader from "../../components/site-header";
import AppointmentForm from "./appointment-form";
import BookingIntro from "./booking-intro";

export const metadata = {
  title: "Đặt lịch khám trực tuyến",
  description:
    "Đặt lịch khám tại Trung tâm Y tế huyện Hương Sơn. Chọn chuyên khoa, thời gian thuận tiện và để đội ngũ hỗ trợ liên hệ xác nhận.",
};

export default function AppointmentPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page booking-page">
        <div className="container booking-layout">
          <BookingIntro />
          <AppointmentForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
