"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  ArrowForward,
  Close as CloseIcon,
  KeyboardArrowDown,
  Menu as MenuIcon,
} from "@mui/icons-material";
import { Button, IconButton, Skeleton } from "@mui/material";
import { apiRequest } from "../lib/api";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../lib/query-keys";

export default function SiteHeader() {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const homeQuery = useQuery({
    queryKey: queryKeys.home,
    queryFn: ({ signal }) => apiRequest("/home", { signal }),
  });
  const menus = homeQuery.data?.menus || [];
  const menusByParentId = new Map();
  menus.forEach((item) => {
    if (item.parent_id != null) {
      const children = menusByParentId.get(item.parent_id) || [];
      children.push(item);
      menusByParentId.set(item.parent_id, children);
    }
  });
  const parentMenus = menus.filter((item) => item.parent_id == null);

  return (
    <header className="site-header">
      <div className="topline">
        <div className="container topline-inner">
          <Link href="/" className="topline-brand" aria-label="Trang chủ Trung tâm Y tế huyện Hương Sơn">
            <Image
              src="/logo.png"
              alt="Logo Trung tâm Y tế huyện Hương Sơn"
              className="topline-logo"
              width={86}
              height={86}
              priority
            />
            <strong>TRUNG TÂM Y TẾ<br />HUYỆN HƯƠNG SƠN</strong>
          </Link>
          <div className="topline-slogan">
            <strong>ĐỔI MỚI TOÀN DIỆN - PHÁT TRIỂN BỀN VỮNG</strong>
            <strong>HÀI LÒNG NGƯỜI BỆNH</strong>
          </div>
          <div className="topline-contacts">
            <strong>ĐƯỜNG DÂY NÓNG</strong>
            <a href="tel:19009095">BỘ Y TẾ: 19009095</a>
            <a href="tel:0965341616">SỞ Y TẾ HÀ TĨNH: 0965.341.616</a>
            <a href="tel:02393875446">TTYT HƯƠNG SƠN: 02393 875 446</a>
            <a href="tel:0948758789">GIÁM ĐỐC TRUNG TÂM: 0948.758.789</a>
          </div>
        </div>
      </div>
      <div className={`container nav-row${mobileMenuOpen ? " mobile-menu-open" : ""}`}>
        <nav className={`main-nav${mobileMenuOpen ? " mobile-menu-open" : ""}`} id="primary-navigation" aria-label="Điều hướng chính" aria-busy={homeQuery.isPending}>
          {homeQuery.isPending ? (
            <div className="nav-loading" aria-label="Đang tải menu">
              {[92, 82, 98, 76].map((width, index) => (
                <Skeleton key={index} variant="text" width={width} height={28} />
              ))}
            </div>
          ) : parentMenus.map((item) => {
            const children = menusByParentId.get(item.id) || [];
            return (
              <div
                className={`main-nav-item${openMenuId === item.id ? " submenu-open" : ""}`}
                key={item.id}
                onMouseEnter={() => {
                  if (children.length && window.matchMedia("(min-width: 901px)").matches) setOpenMenuId(item.id);
                }}
                onMouseLeave={() => {
                  if (window.matchMedia("(min-width: 901px)").matches && openMenuId === item.id) setOpenMenuId(null);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenuId(null);
                }}
              >
                {children.length > 0 ? (
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={openMenuId === item.id}
                    aria-controls={`submenu-${item.id}`}
                    onClick={() => setOpenMenuId((current) => current === item.id ? null : item.id)}
                  >
                    {item.title}
                    <KeyboardArrowDown className="submenu-indicator" aria-hidden="true" />
                  </button>
                ) : (
                  <Link className={item.url === "/" ? "active" : ""} href={item.url || "/"} onClick={() => setMobileMenuOpen(false)}>
                    {item.title}
                  </Link>
                )}
                {children.length > 0 && (
                  <ul className="submenu" id={`submenu-${item.id}`}>
                    {children.map((child) => (
                      <li key={child.id}>
                        <Link href={child.url || "/"} onClick={() => setMobileMenuOpen(false)}>{child.title}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
          {homeQuery.isError && <span role="alert" className="nav-api-error">Không tải được menu: {homeQuery.error.message}</span>}
        </nav>
        <div className="nav-actions">
          <Button component={Link} href="/admin" className="admin-link">Quản trị</Button>
          <Button component={Link} href="/dat-lich-kham" variant="contained" endIcon={<ArrowForward />} className="button-primary nav-book">
            Đặt lịch khám
          </Button>
          <IconButton
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => {
              setMobileMenuOpen((isOpen) => !isOpen);
              setOpenMenuId(null);
            }}
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </div>
      </div>
    </header>
  );
}
