import Link from "next/link";
import { Download, GridOn, PictureAsPdf } from "@mui/icons-material";
import { Button } from "@mui/material";
import SiteFooter from "../../components/site-footer";
import SiteHeader from "../../components/site-header";

export const metadata = {
  title: "Bảng giá dịch vụ",
};

const priceFiles = {
  pdf: "/1762746215188-qd-gia-dv-ngay-giuong0001.pdf",
  excel: "/1762745663filedichvubv.xlsx",
};

export default function PriceListPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page price-list-page">
        <section className="page-banner news-banner price-list-banner">
          <div className="container">
            <span className="section-kicker">Thông tin dịch vụ</span>
            <h1>Bảng giá <span>dịch vụ</span></h1>
            <div className="breadcrumb">
              <Link href="/">Trang chủ</Link>
              <span>/</span>
              <strong>Bảng giá dịch vụ</strong>
            </div>
          </div>
        </section>

        <section className="container price-list-content" aria-labelledby="price-list-title">
          <h2 id="price-list-title">Tải bảng giá</h2>
          <p>Chọn định dạng tệp bạn muốn tải xuống.</p>
          <div className="price-list-downloads">
            <div className="price-download-card">
              <PictureAsPdf aria-hidden="true" />
              <div>
                <h3>Bảng giá định dạng PDF</h3>
                <span>{priceFiles.pdf ? "Sẵn sàng tải xuống" : "Tệp chưa được cung cấp"}</span>
              </div>
              <Button
                component={priceFiles.pdf ? "a" : "button"}
                href={priceFiles.pdf || undefined}
                download={priceFiles.pdf ? true : undefined}
                disabled={!priceFiles.pdf}
                variant="contained"
                startIcon={<Download />}
              >
                Tải PDF
              </Button>
            </div>
            <div className="price-download-card">
              <GridOn aria-hidden="true" />
              <div>
                <h3>Bảng giá định dạng Excel</h3>
                <span>{priceFiles.excel ? "Sẵn sàng tải xuống" : "Tệp chưa được cung cấp"}</span>
              </div>
              <Button
                component={priceFiles.excel ? "a" : "button"}
                href={priceFiles.excel || undefined}
                download={priceFiles.excel ? true : undefined}
                disabled={!priceFiles.excel}
                variant="contained"
                startIcon={<Download />}
              >
                Tải Excel
              </Button>
            </div>
          </div>
          {!priceFiles.pdf && !priceFiles.excel && (
            <p className="price-list-note" role="status">
              Hai tệp tải xuống sẽ khả dụng sau khi được cung cấp.
            </p>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
