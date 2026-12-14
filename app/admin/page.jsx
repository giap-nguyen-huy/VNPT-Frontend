"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Add,
  ArticleOutlined,
  ArrowForward,
  CalendarMonthOutlined,
  CategoryOutlined,
  CheckCircleOutlineOutlined as CheckCircleOutline,
  ChevronRight,
  Close,
  DeleteOutlineOutlined as DeleteOutline,
  EditOutlined,
  Favorite,
  FilterList,
  ImageOutlined,
  MenuBookOutlined,
  MoreHoriz,
  NotificationsNoneOutlined,
  Search,
  SettingsOutlined,
  TodayOutlined,
} from "@mui/icons-material";
import {
  Alert,
  Avatar,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Tab,
  Tabs,
  TextField,
} from "@mui/material";
import { articles as initialArticles } from "../../lib/articles";

const initialAppointments = [
  { id: "AT-2401", name: "Nguyễn Thị Mai", phone: "0912 345 678", department: "Tim mạch", date: "2026-12-15", time: "08:30", status: "Chờ xác nhận" },
  { id: "AT-2402", name: "Trần Minh Khang", phone: "0987 654 321", department: "Nhi khoa", date: "2026-12-15", time: "09:30", status: "Đã xác nhận" },
  { id: "AT-2403", name: "Lê Thu Hương", phone: "0903 212 454", department: "Sản phụ khoa", date: "2026-12-16", time: "10:30", status: "Chờ xác nhận" },
  { id: "AT-2404", name: "Phạm Quốc Bảo", phone: "0938 741 220", department: "Khám tổng quát", date: "2026-12-16", time: "14:30", status: "Đã xác nhận" },
  { id: "AT-2405", name: "Đỗ Ngọc Lan", phone: "0964 023 188", department: "Tim mạch", date: "2026-12-17", time: "08:00", status: "Chờ xác nhận" },
];

const departments = ["Tim mạch", "Nhi khoa", "Sản phụ khoa", "Khám tổng quát"];
const initialCategories = ["Sức khỏe", "Dinh dưỡng", "Sống khỏe", "Nhi khoa"];

function formatDate(date) {
  return new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(`${date}T00:00:00`));
}

function statusClass(status) {
  return status === "Đã xác nhận" ? "status-confirmed" : "status-pending";
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("appointments");
  const [role, setRole] = useState("Admin");
  const [appointments, setAppointments] = useState(initialAppointments);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentDepartment, setAppointmentDepartment] = useState("Tất cả khoa");
  const [appointmentStatus, setAppointmentStatus] = useState("Tất cả trạng thái");
  const [news, setNews] = useState(initialArticles);
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [articleDialogOpen, setArticleDialogOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [articleForm, setArticleForm] = useState({ title: "", category: "Sức khỏe", excerpt: "", status: "Nháp", imageEmoji: "📰" });
  const [toast, setToast] = useState("");

  const filteredAppointments = useMemo(() => appointments.filter((item) =>
    (!appointmentDate || item.date === appointmentDate)
    && (appointmentDepartment === "Tất cả khoa" || item.department === appointmentDepartment)
    && (appointmentStatus === "Tất cả trạng thái" || item.status === appointmentStatus)
  ), [appointments, appointmentDate, appointmentDepartment, appointmentStatus]);

  const filteredNews = useMemo(() => news.filter((item) =>
    `${item.title} ${item.category}`.toLocaleLowerCase("vi").includes(search.trim().toLocaleLowerCase("vi"))
  ), [news, search]);

  function startCreateArticle() {
    setEditingArticle(null);
    setArticleForm({ title: "", category: categories[0] ?? "Sức khỏe", excerpt: "", status: "Nháp", imageEmoji: "📰" });
    setArticleDialogOpen(true);
  }

  function startEditArticle(article) {
    setEditingArticle(article);
    setArticleForm({ title: article.title, category: article.category, excerpt: article.excerpt, status: "Đã xuất bản", imageEmoji: article.imageEmoji });
    setArticleDialogOpen(true);
  }

  function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setToast("Vui lòng chọn tệp hình ảnh.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setArticleForm((current) => ({ ...current, imageEmoji: "🖼️" }));
    reader.readAsDataURL(file);
  }

  function saveArticle(event) {
    event.preventDefault();
    const title = articleForm.title.trim();
    if (!title) return;
    if (editingArticle) {
      setNews((items) => items.map((item) => item.slug === editingArticle.slug
        ? { ...item, title, category: articleForm.category, excerpt: articleForm.excerpt, imageEmoji: articleForm.imageEmoji }
        : item));
      setToast("Đã cập nhật bài viết.");
    } else {
      const newArticle = {
        slug: `bai-viet-${Date.now()}`,
        title,
        category: articleForm.category,
        excerpt: articleForm.excerpt || "Thông tin sức khỏe hữu ích từ đội ngũ chuyên gia An Tâm.",
        date: "14 tháng 12, 2026",
        readTime: "4 phút đọc",
        imageClass: "image-food",
        imageEmoji: articleForm.imageEmoji,
        author: "Ban biên tập An Tâm",
        body: [articleForm.excerpt || "Bài viết đang được biên tập."],
      };
      setNews((items) => [newArticle, ...items]);
      setToast(articleForm.status === "Nháp" ? "Đã lưu bài viết ở trạng thái nháp." : "Đã xuất bản bài viết.");
    }
    setArticleDialogOpen(false);
  }

  function deleteArticle(slug) {
    setNews((items) => items.filter((item) => item.slug !== slug));
    setToast("Đã xóa bài viết.");
  }

  function addCategory(event) {
    event.preventDefault();
    const value = newCategory.trim();
    if (!value) return;
    if (categories.some((item) => item.toLocaleLowerCase("vi") === value.toLocaleLowerCase("vi"))) {
      setToast("Chuyên mục này đã tồn tại.");
      return;
    }
    setCategories((items) => [...items, value]);
    setNewCategory("");
    setCategoryDialogOpen(false);
    setToast("Đã thêm chuyên mục.");
  }

  function updateAppointmentStatus(id) {
    if (role !== "Admin") return;
    setAppointments((items) => items.map((item) => item.id === id
      ? { ...item, status: item.status === "Đã xác nhận" ? "Chờ xác nhận" : "Đã xác nhận" }
      : item));
    setToast("Đã cập nhật trạng thái lịch hẹn.");
  }

  const pendingCount = appointments.filter((item) => item.status === "Chờ xác nhận").length;
  const confirmedCount = appointments.filter((item) => item.status === "Đã xác nhận").length;

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="brand admin-brand">
          <span className="brand-symbol"><Favorite /></span>
          <span className="brand-name">an tâm<span>.</span><small>TRUNG TÂM Y KHOA</small></span>
        </Link>
        <div className="sidebar-label">KHÔNG GIAN LÀM VIỆC</div>
        <button className={`side-nav-item${activeTab === "appointments" ? " selected" : ""}`} onClick={() => setActiveTab("appointments")}>
          <CalendarMonthOutlined /><span>Lịch hẹn khám</span><span className="side-nav-count">{pendingCount}</span>
        </button>
        <button className={`side-nav-item${activeTab === "news" ? " selected" : ""}`} onClick={() => setActiveTab("news")}>
          <ArticleOutlined /><span>Quản lý bài viết</span>
        </button>
        <button className={`side-nav-item${activeTab === "categories" ? " selected" : ""}`} onClick={() => setActiveTab("categories")}>
          <CategoryOutlined /><span>Chuyên mục</span>
        </button>
        <div className="sidebar-label sidebar-label-lower">HỆ THỐNG</div>
        <button className="side-nav-item" onClick={() => setToast("Thiết lập tài khoản demo.")}><SettingsOutlined /><span>Cài đặt</span></button>
        <div className="sidebar-bottom">
          <div className="sidebar-help"><span>?</span><strong>Cần hỗ trợ?</strong><small>Liên hệ quản trị hệ thống</small></div>
          <Link className="back-site-link" href="/"><ArrowForward /> Quay lại trang web</Link>
        </div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb"><span>Quản trị</span><ChevronRight /><strong>{activeTab === "appointments" ? "Lịch hẹn khám" : activeTab === "news" ? "Quản lý bài viết" : "Chuyên mục"}</strong></div>
          <div className="admin-account">
            <Button className="admin-icon-button" aria-label="Thông báo"><NotificationsNoneOutlined /><i /></Button>
            <div className="account-divider" />
            <Avatar className="account-avatar">AT</Avatar>
            <div className="account-text"><strong>Nguyễn An</strong><small>Quản trị viên</small></div>
            <FormControl size="small" className="role-select">
              <InputLabel id="role-label">Vai trò</InputLabel>
              <Select labelId="role-label" label="Vai trò" value={role} onChange={(event) => setRole(event.target.value)}>
                <MenuItem value="Admin">Admin</MenuItem><MenuItem value="Biên tập">Biên tập</MenuItem>
              </Select>
            </FormControl>
          </div>
        </header>
        <div className="admin-content">
          <div className="admin-page-heading">
            <div>
              <div className="admin-greeting">THỨ HAI, 14 THÁNG 12, 2026</div>
              <h1>{activeTab === "appointments" ? "Lịch hẹn khám" : activeTab === "news" ? "Quản lý bài viết" : "Chuyên mục"}</h1>
              <p>{activeTab === "appointments" ? "Theo dõi và xử lý yêu cầu đặt lịch khám của khách hàng." : activeTab === "news" ? "Quản lý nội dung tin tức và cập nhật kiến thức sức khỏe." : "Sắp xếp nội dung theo từng chủ đề sức khỏe."}</p>
            </div>
            <div className="admin-heading-actions">
              {activeTab === "news" && <Button onClick={startCreateArticle} variant="contained" startIcon={<Add />} className="button-primary">Tạo bài viết</Button>}
              {activeTab === "categories" && <Button onClick={() => setCategoryDialogOpen(true)} variant="contained" startIcon={<Add />} className="button-primary">Thêm chuyên mục</Button>}
            </div>
          </div>
          <div className="admin-kpis">
            <div className="admin-kpi"><span className="kpi-icon kpi-blue"><TodayOutlined /></span><div><small>Tổng lịch hẹn</small><strong>{appointments.length}</strong><span>Trong danh sách demo</span></div></div>
            <div className="admin-kpi"><span className="kpi-icon kpi-orange"><CalendarMonthOutlined /></span><div><small>Chờ xác nhận</small><strong>{pendingCount}</strong><span>Cần được xử lý</span></div></div>
            <div className="admin-kpi"><span className="kpi-icon kpi-green"><CheckCircleOutline /></span><div><small>Đã xác nhận</small><strong>{confirmedCount}</strong><span>Lịch hẹn sẵn sàng</span></div></div>
            <div className="admin-kpi"><span className="kpi-icon kpi-purple"><MenuBookOutlined /></span><div><small>Bài viết</small><strong>{news.length}</strong><span>{categories.length} chuyên mục</span></div></div>
          </div>

          <div className="admin-tabs-bar">
            <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} aria-label="Phân hệ quản trị">
              <Tab value="appointments" label={<span>Lịch hẹn <em>{appointments.length}</em></span>} />
              <Tab value="news" label="Bài viết" />
              <Tab value="categories" label="Chuyên mục" />
            </Tabs>
            <span className="demo-badge"><span /> Chế độ xem trước</span>
          </div>

          {activeTab === "appointments" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div><h2>Danh sách đăng ký khám</h2><p>Quản lý và cập nhật trạng thái các yêu cầu đặt lịch.</p></div>
                <Button startIcon={<MoreHoriz />} className="panel-more" aria-label="Tùy chọn khác" />
              </div>
              <div className="filter-toolbar">
                <div className="filter-title"><FilterList /> Bộ lọc</div>
                <TextField type="date" size="small" label="Ngày khám" value={appointmentDate} onChange={(event) => setAppointmentDate(event.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
                <FormControl size="small" className="filter-control"><InputLabel id="department-filter-label">Chuyên khoa</InputLabel><Select labelId="department-filter-label" label="Chuyên khoa" value={appointmentDepartment} onChange={(event) => setAppointmentDepartment(event.target.value)}><MenuItem value="Tất cả khoa">Tất cả khoa</MenuItem>{departments.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</Select></FormControl>
                <FormControl size="small" className="filter-control"><InputLabel id="status-filter-label">Trạng thái</InputLabel><Select labelId="status-filter-label" label="Trạng thái" value={appointmentStatus} onChange={(event) => setAppointmentStatus(event.target.value)}><MenuItem value="Tất cả trạng thái">Tất cả trạng thái</MenuItem><MenuItem value="Chờ xác nhận">Chờ xác nhận</MenuItem><MenuItem value="Đã xác nhận">Đã xác nhận</MenuItem></Select></FormControl>
                <Button onClick={() => { setAppointmentDate(""); setAppointmentDepartment("Tất cả khoa"); setAppointmentStatus("Tất cả trạng thái"); }} className="clear-filter">Xóa lọc</Button>
              </div>
              <div className="table-scroll">
                <table className="admin-table">
                  <thead><tr><th>MÃ LỊCH HẸN</th><th>BỆNH NHÂN</th><th>CHUYÊN KHOA</th><th>NGÀY KHÁM</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead>
                  <tbody>
                    {filteredAppointments.map((item) => (
                      <tr key={item.id}>
                        <td><strong className="appointment-id">{item.id}</strong></td>
                        <td><div className="patient-cell"><Avatar>{item.name.split(" ").slice(-1)[0].slice(0, 1)}</Avatar><div><strong>{item.name}</strong><span>{item.phone}</span></div></div></td>
                        <td><span className="department-cell">{item.department}</span></td>
                        <td><strong>{formatDate(item.date)}</strong><span className="table-subline">{item.time}</span></td>
                        <td><Chip className={`status-chip ${statusClass(item.status)}`} label={<><i />{item.status}</>} size="small" /></td>
                        <td><Button disabled={role !== "Admin"} onClick={() => updateAppointmentStatus(item.id)} className={`row-action${item.status === "Chờ xác nhận" ? " confirm-action" : ""}`}>{item.status === "Chờ xác nhận" ? "Xác nhận" : "Đã xác nhận"}</Button></td>
                      </tr>
                    ))}
                    {!filteredAppointments.length && <tr><td colSpan={6}><div className="table-empty"><CalendarMonthOutlined /><strong>Không tìm thấy lịch hẹn</strong><span>Thử thay đổi bộ lọc để xem các đăng ký khác.</span></div></td></tr>}
                  </tbody>
                </table>
              </div>
              <div className="table-footer"><span>Hiển thị <strong>{filteredAppointments.length}</strong> trên tổng số <strong>{appointments.length}</strong> lịch hẹn</span><div><Button disabled>Trước</Button><Button className="page-current">1</Button><Button disabled>Sau</Button></div></div>
              {role !== "Admin" && <Alert severity="info" className="role-note">Vai trò Biên tập có thể xem lịch hẹn nhưng không thể thay đổi trạng thái.</Alert>}
            </section>
          )}

          {activeTab === "news" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div><h2>Tất cả bài viết <span className="panel-count">{news.length}</span></h2><p>Soạn thảo, biên tập và xuất bản nội dung.</p></div>
                <TextField size="small" placeholder="Tìm bài viết..." value={search} onChange={(event) => setSearch(event.target.value)} slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> } }} />
              </div>
              <div className="table-scroll">
                <table className="admin-table">
                  <thead><tr><th>BÀI VIẾT</th><th>CHUYÊN MỤC</th><th>TÁC GIẢ</th><th>NGÀY ĐĂNG</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead>
                  <tbody>
                    {filteredNews.map((item) => (
                      <tr key={item.slug}>
                        <td><div className="news-title-cell"><span>{item.imageEmoji}</span><div><strong>{item.title}</strong><small>{item.excerpt}</small></div></div></td>
                        <td><Chip label={item.category} className="category-chip" size="small" /></td>
                        <td>{item.author}</td>
                        <td>{item.date}</td>
                        <td><Chip label="Đã xuất bản" className="status-chip status-confirmed" size="small" /></td>
                        <td><div className="table-actions"><IconButton aria-label={`Sửa ${item.title}`} onClick={() => startEditArticle(item)}><EditOutlined /></IconButton><IconButton aria-label={`Xóa ${item.title}`} onClick={() => deleteArticle(item.slug)}><DeleteOutline /></IconButton></div></td>
                      </tr>
                    ))}
                    {!filteredNews.length && <tr><td colSpan={6}><div className="table-empty"><ArticleOutlined /><strong>Không tìm thấy bài viết</strong><span>Thử từ khóa tìm kiếm khác.</span></div></td></tr>}
                  </tbody>
                </table>
              </div>
              <div className="table-footer"><span>Hiển thị <strong>{filteredNews.length}</strong> trên tổng số <strong>{news.length}</strong> bài viết</span><Button onClick={startCreateArticle} className="text-button">Tạo bài viết <ArrowForward /></Button></div>
            </section>
          )}

          {activeTab === "categories" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div><h2>Chuyên mục nội dung <span className="panel-count">{categories.length}</span></h2><p>Phân loại bài viết để độc giả dễ dàng tìm kiếm.</p></div>
                {role === "Admin" && <Button onClick={() => setCategoryDialogOpen(true)} variant="outlined" startIcon={<Add />}>Thêm chuyên mục</Button>}
              </div>
              <div className="category-admin-list">
                {categories.map((category, index) => {
                  const count = news.filter((item) => item.category === category).length;
                  return <div className="category-admin-card" key={category}><span className={`category-admin-icon color-${index % 4}`}><CategoryOutlined /></span><div><strong>{category}</strong><small>{count} bài viết</small></div><span className="category-active"><i /> Đang hoạt động</span><IconButton aria-label={`Xóa chuyên mục ${category}`} disabled={role !== "Admin"} onClick={() => { setCategories((items) => items.filter((item) => item !== category)); setToast("Đã xóa chuyên mục."); }}><DeleteOutline /></IconButton></div>;
                })}
              </div>
              {role !== "Admin" && <Alert severity="info" className="role-note">Chỉ Admin mới có quyền thêm hoặc xóa chuyên mục.</Alert>}
            </section>
          )}
          <div className="admin-footer-note">© 2026 An Tâm CMS <span>•</span> Dữ liệu minh họa, chưa kết nối máy chủ.</div>
        </div>
      </section>

      <Dialog open={articleDialogOpen} onClose={() => setArticleDialogOpen(false)} fullWidth maxWidth="sm">
        <form onSubmit={saveArticle}>
          <DialogTitle className="admin-dialog-title">{editingArticle ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}<IconButton onClick={() => setArticleDialogOpen(false)} aria-label="Đóng"><Close /></IconButton></DialogTitle>
          <DialogContent className="admin-dialog-content">
            <TextField autoFocus label="Tiêu đề bài viết" value={articleForm.title} onChange={(event) => setArticleForm((form) => ({ ...form, title: event.target.value }))} required fullWidth />
            <FormControl fullWidth><InputLabel id="article-category-label">Chuyên mục</InputLabel><Select labelId="article-category-label" label="Chuyên mục" value={articleForm.category} onChange={(event) => setArticleForm((form) => ({ ...form, category: event.target.value }))}>{categories.map((item) => <MenuItem value={item} key={item}>{item}</MenuItem>)}</Select></FormControl>
            <TextField label="Mô tả ngắn" value={articleForm.excerpt} onChange={(event) => setArticleForm((form) => ({ ...form, excerpt: event.target.value }))} multiline minRows={3} fullWidth />
            <div className="admin-image-upload"><ImageOutlined /><div><strong>Ảnh đại diện</strong><span>{articleForm.imageEmoji === "🖼️" ? "Đã chọn hình ảnh" : "PNG, JPG hoặc WEBP"}</span></div><Button component="label" variant="outlined">Tải ảnh lên<input hidden type="file" accept="image/*" onChange={handleImageUpload} /></Button></div>
            {!editingArticle && <FormControl fullWidth><InputLabel id="publish-status-label">Trạng thái</InputLabel><Select labelId="publish-status-label" label="Trạng thái" value={articleForm.status} onChange={(event) => setArticleForm((form) => ({ ...form, status: event.target.value }))}><MenuItem value="Nháp">Nháp</MenuItem><MenuItem value="Đã xuất bản">Xuất bản</MenuItem></Select></FormControl>}
          </DialogContent>
          <DialogActions className="admin-dialog-actions"><Button onClick={() => setArticleDialogOpen(false)}>Hủy</Button><Button type="submit" variant="contained" className="button-primary">{editingArticle ? "Lưu thay đổi" : articleForm.status === "Nháp" ? "Lưu bản nháp" : "Xuất bản"}</Button></DialogActions>
        </form>
      </Dialog>
      <Dialog open={categoryDialogOpen} onClose={() => setCategoryDialogOpen(false)} fullWidth maxWidth="xs">
        <form onSubmit={addCategory}>
          <DialogTitle className="admin-dialog-title">Thêm chuyên mục<IconButton onClick={() => setCategoryDialogOpen(false)} aria-label="Đóng"><Close /></IconButton></DialogTitle>
          <DialogContent className="admin-dialog-content"><TextField autoFocus label="Tên chuyên mục" value={newCategory} onChange={(event) => setNewCategory(event.target.value)} required fullWidth placeholder="Ví dụ: Sức khỏe tinh thần" /></DialogContent>
          <DialogActions className="admin-dialog-actions"><Button onClick={() => setCategoryDialogOpen(false)}>Hủy</Button><Button type="submit" variant="contained" className="button-primary">Thêm chuyên mục</Button></DialogActions>
        </form>
      </Dialog>
      <Snackbar open={Boolean(toast)} autoHideDuration={3500} onClose={() => setToast("")} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}><Alert onClose={() => setToast("")} severity="success" variant="filled">{toast}</Alert></Snackbar>
    </main>
  );
}
