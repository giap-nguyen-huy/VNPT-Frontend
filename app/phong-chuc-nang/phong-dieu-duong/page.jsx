import DepartmentPageLayout from "../../../components/department-page-layout";

export const metadata = {
  title: "Phòng Điều dưỡng",
};

export default function NursingDepartmentPage() {
  return (
    <DepartmentPageLayout title="Phòng Điều dưỡng">
      <section className="department-content-section">
        <h2>Giới thiệu phòng điều dưỡng</h2>
      </section>
    </DepartmentPageLayout>
  );
}
