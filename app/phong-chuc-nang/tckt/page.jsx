import DepartmentPageLayout from "../../../components/department-page-layout";

export const metadata = {
  title: "Phòng TCKT",
};

export default function AccountingDepartmentPage() {
  return (
    <DepartmentPageLayout title="Phòng TCKT">
      <section className="department-content-section">
        <h2>Giới thiệu phòng TCKT</h2>
      </section>
    </DepartmentPageLayout>
  );
}
