"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  Add,
  AddPhotoAlternateOutlined as AddPhotoAlternate,
  ArticleOutlined,
  ArrowForward,
  CalendarMonthOutlined,
  CategoryOutlined,
  CheckCircleOutlineOutlined as CheckCircleOutline,
  ChevronRight,
  Close,
  DeleteOutlineOutlined as DeleteOutline,
  EditOutlined,
  FilterList,
  FormatBold,
  FormatClear,
  FormatItalic,
  FormatListBulleted,
  FormatListNumbered,
  FormatQuote,
  FormatUnderlined,
  ImageOutlined,
  LocalHospitalOutlined,
  MenuBookOutlined,
  MoreHoriz,
  NotificationsNoneOutlined,
  PersonAddAlt1,
  Search,
  SettingsOutlined,
  TodayOutlined,
} from "@mui/icons-material";
import {
  Alert,
  Avatar,
  Button,
  Chip,
  CircularProgress,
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
  Skeleton,
  Tab,
  Tabs,
  TextField,
} from "@mui/material";
import DOMPurify from "dompurify";
import { apiRequest, displayDate, uploadUrl } from "../../lib/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../../lib/query-keys";

const EMPTY_LIST = [];

function subscribeToToken(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener("an-tam-token-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("an-tam-token-change", callback);
  };
}

function getTokenSnapshot() {
  return window.localStorage.getItem("an-tam-token") || "";
}

function getServerTokenSnapshot() {
  return "";
}

function formatDate(date) {
  return displayDate(date);
}

function statusClass(status) {
  return status === "confirmed" ? "status-confirmed" : status === "cancelled" ? "status-cancelled" : "status-pending";
}

function ArticleEditor({ value, onChange, token, label = "Nội dung bài viết", placeholder = "Nhập nội dung bài viết..." }) {
  const editorRef = useRef(null);
  const imageInputRef = useRef(null);
  const savedRangeRef = useRef(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [imageUploadError, setImageUploadError] = useState("");
  const [activeFormats, setActiveFormats] = useState({});

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const content = value || "";
    const hasHtml = /<\/?[a-z][^>]*>/i.test(content);
    const html = hasHtml
      ? content
      : content
        .split(/\r?\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph) => `<p>${paragraph}</p>`)
        .join("");
    const sanitizedHtml = DOMPurify.sanitize(html, {
      USE_PROFILES: { html: true },
    });

    if (editor.innerHTML !== sanitizedHtml) editor.innerHTML = sanitizedHtml;
  }, [value]);

  function runCommand(command, argument) {
    const editor = editorRef.current;
    if (!editor) return;

    editor.focus();
    document.execCommand(command, false, argument);
    onChange(editor.innerHTML);
    updateActiveFormats();
  }

  function isInsideBlock(tagName) {
    const editor = editorRef.current;
    const selection = window.getSelection();
    if (!editor || !selection?.rangeCount || !editor.contains(selection.anchorNode)) return false;
    let node = selection.anchorNode;
    if (node.nodeType !== Node.ELEMENT_NODE) node = node.parentElement;
    return Boolean(node?.closest(tagName));
  }

  function updateActiveFormats() {
    const editor = editorRef.current;
    const selection = window.getSelection();
    if (!editor || !selection?.rangeCount || !editor.contains(selection.anchorNode)) {
      setActiveFormats({});
      return;
    }

    setActiveFormats({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
      unorderedList: document.queryCommandState("insertUnorderedList"),
      orderedList: document.queryCommandState("insertOrderedList"),
      blockquote: isInsideBlock("blockquote"),
      h2: isInsideBlock("h2"),
      h3: isInsideBlock("h3"),
    });
  }

  function formatButtonProps(format) {
    return {
      className: activeFormats[format] ? "article-editor-tool-active" : "",
      "aria-pressed": Boolean(activeFormats[format]),
    };
  }

  function preventEditorBlur(event) {
    event.preventDefault();
  }

  function handlePaste(event) {
    event.preventDefault();
    const clipboardHtml = event.clipboardData.getData("text/html");
    const pastedContent = clipboardHtml
      ? DOMPurify.sanitize(clipboardHtml, { USE_PROFILES: { html: true } })
      : event.clipboardData.getData("text/plain");

    document.execCommand(clipboardHtml ? "insertHTML" : "insertText", false, pastedContent);
    onChange(editorRef.current?.innerHTML || "");
    updateActiveFormats();
  }

  function saveSelection() {
    const selection = window.getSelection();
    if (!selection?.rangeCount) return;
    const range = selection.getRangeAt(0);
    if (editorRef.current?.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  }

  function openImagePicker() {
    saveSelection();
    imageInputRef.current?.click();
  }

  async function handleEditorImageUpload(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setImageUploadError("Vui lòng chọn tệp hình ảnh.");
      return;
    }

    setImageUploadError("");
    setIsUploadingImage(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const result = await apiRequest("/admin/upload", {
        method: "POST",
        token,
        body,
      });

      const editor = editorRef.current;
      if (!editor) return;
      editor.focus();
      if (savedRangeRef.current) {
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(savedRangeRef.current);
      }
      document.execCommand(
        "insertHTML",
        false,
        `<p><img src="${DOMPurify.sanitize(result.url)}" alt="" style="max-width:100%;height:auto;" /></p>`
      );
      onChange(editor.innerHTML);
    } catch (error) {
      setImageUploadError(error.message || "Không thể tải ảnh lên.");
    } finally {
      setIsUploadingImage(false);
    }
  }

  return (
    <div className="article-editor-field">
      <label id="article-content-label">{label}</label>
      <div className="article-editor">
        <div className="article-editor-toolbar" role="toolbar" aria-label="Định dạng nội dung">
          <IconButton {...formatButtonProps("bold")} type="button" size="small" title="In đậm" aria-label="In đậm" onMouseDown={preventEditorBlur} onClick={() => runCommand("bold")}><FormatBold /></IconButton>
          <IconButton {...formatButtonProps("italic")} type="button" size="small" title="In nghiêng" aria-label="In nghiêng" onMouseDown={preventEditorBlur} onClick={() => runCommand("italic")}><FormatItalic /></IconButton>
          <IconButton {...formatButtonProps("underline")} type="button" size="small" title="Gạch chân" aria-label="Gạch chân" onMouseDown={preventEditorBlur} onClick={() => runCommand("underline")}><FormatUnderlined /></IconButton>
          <Button {...formatButtonProps("h2")} type="button" size="small" onMouseDown={preventEditorBlur} onClick={() => runCommand("formatBlock", "h2")}>H2</Button>
          <Button {...formatButtonProps("h3")} type="button" size="small" onMouseDown={preventEditorBlur} onClick={() => runCommand("formatBlock", "h3")}>H3</Button>
          <IconButton {...formatButtonProps("unorderedList")} type="button" size="small" title="Danh sách dấu đầu dòng" aria-label="Danh sách dấu đầu dòng" onMouseDown={preventEditorBlur} onClick={() => runCommand("insertUnorderedList")}><FormatListBulleted /></IconButton>
          <IconButton {...formatButtonProps("orderedList")} type="button" size="small" title="Danh sách đánh số" aria-label="Danh sách đánh số" onMouseDown={preventEditorBlur} onClick={() => runCommand("insertOrderedList")}><FormatListNumbered /></IconButton>
          <IconButton {...formatButtonProps("blockquote")} type="button" size="small" title="Trích dẫn" aria-label="Trích dẫn" onMouseDown={preventEditorBlur} onClick={() => runCommand("formatBlock", "blockquote")}><FormatQuote /></IconButton>
          <IconButton type="button" size="small" title="Xóa định dạng" aria-label="Xóa định dạng" onMouseDown={preventEditorBlur} onClick={() => runCommand("removeFormat")}><FormatClear /></IconButton>
          <IconButton type="button" size="small" title={isUploadingImage ? "Đang tải ảnh..." : "Thêm ảnh"} aria-label="Thêm ảnh" disabled={isUploadingImage} onMouseDown={preventEditorBlur} onClick={openImagePicker}>{isUploadingImage ? <CircularProgress size={16} /> : <AddPhotoAlternate />}</IconButton>
          <input ref={imageInputRef} hidden type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleEditorImageUpload} />
        </div>
        {imageUploadError && <Alert severity="error" variant="outlined" className="article-editor-upload-error" onClose={() => setImageUploadError("")}>{imageUploadError}</Alert>}
        <div
          ref={editorRef}
          className="article-editor-content"
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-labelledby="article-content-label"
          data-placeholder={placeholder}
          onInput={(event) => { onChange(event.currentTarget.innerHTML); updateActiveFormats(); }}
          onMouseUp={() => { saveSelection(); updateActiveFormats(); }}
          onKeyUp={() => { saveSelection(); updateActiveFormats(); }}
          onPaste={handlePaste}
        />
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("appointments");
  const token = useSyncExternalStore(subscribeToToken, getTokenSnapshot, getServerTokenSnapshot);
  const queryClient = useQueryClient();
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registrationName, setRegistrationName] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [registrationMessage, setRegistrationMessage] = useState("");
  const [appointmentPage, setAppointmentPage] = useState(1);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentDepartment, setAppointmentDepartment] = useState("Tất cả khoa");
  const [appointmentStatus, setAppointmentStatus] = useState("Tất cả trạng thái");
  const [search, setSearch] = useState("");
  const [articleDialogOpen, setArticleDialogOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const imagePreviewObjectUrl = useRef("");
  const [departmentDialogOpen, setDepartmentDialogOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [departmentForm, setDepartmentForm] = useState({
    name: "",
    slug: "",
    summary: "",
    description: "",
    phone: "",
    location: "",
    sortOrder: "0",
    isFeatured: "0",
    acceptsBooking: "1",
    isActive: "1",
    file: null,
  });
  const [departmentImagePreview, setDepartmentImagePreview] = useState("");
  const departmentImagePreviewObjectUrl = useRef("");
  const [bannerDialogOpen, setBannerDialogOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [bannerForm, setBannerForm] = useState({ title: "", linkUrl: "", sortOrder: "0", isActive: "1", file: null });
  const [bannerPreview, setBannerPreview] = useState("");
  const bannerPreviewObjectUrl = useRef("");
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [articleForm, setArticleForm] = useState({ title: "", category: "", excerpt: "", content: "", status: "draft", imageEmoji: "📰", file: null });
  const [requestError, setRequestError] = useState("");
  const [toast, setToast] = useState("");
  const userQuery = useQuery({
    queryKey: queryKeys.adminMe,
    queryFn: ({ signal }) => apiRequest("/auth/me", { token, signal }),
    enabled: Boolean(token),
    retry: false,
  });
  const usersQuery = useQuery({
    queryKey: queryKeys.adminUsers,
    queryFn: ({ signal }) => apiRequest("/admin/users", { token, signal }),
    enabled: Boolean(token) && userQuery.data?.role === "admin",
    retry: false,
  });
  const postsQuery = useQuery({
    queryKey: queryKeys.adminPosts,
    queryFn: ({ signal }) => apiRequest("/admin/posts?page=1&limit=100", { token, signal }),
    enabled: Boolean(token),
    retry: false,
  });
  const bannersQuery = useQuery({
    queryKey: queryKeys.adminBanners,
    queryFn: ({ signal }) => apiRequest("/admin/banners", { token, signal }),
    enabled: Boolean(token),
    retry: false,
  });
  const categoriesQuery = useQuery({
    queryKey: queryKeys.adminCategories,
    queryFn: ({ signal }) => apiRequest("/admin/categories", { token, signal }),
    enabled: Boolean(token),
    retry: false,
  });
  const departmentsQuery = useQuery({
    queryKey: queryKeys.adminDepartments,
    queryFn: ({ signal }) => apiRequest("/admin/departments", { token, signal }),
    enabled: Boolean(token),
    retry: false,
  });
  const appointmentFilters = {
    page: appointmentPage,
    limit: 20,
    date: appointmentDate,
    department_id: appointmentDepartment === "Tất cả khoa" ? "" : appointmentDepartment,
    status: appointmentStatus === "Tất cả trạng thái" ? "" : appointmentStatus,
  };
  const appointmentsQuery = useQuery({
    queryKey: queryKeys.adminAppointments(appointmentFilters),
    queryFn: ({ signal }) => {
      const params = new URLSearchParams({ page: String(appointmentPage), limit: "20" });
      if (appointmentDate) params.set("date", appointmentDate);
      if (appointmentFilters.department_id) params.set("department_id", appointmentFilters.department_id);
      if (appointmentFilters.status) params.set("status", appointmentFilters.status);
      return apiRequest(`/admin/appointments?${params}`, { token, signal });
    },
    enabled: Boolean(token),
    placeholderData: (previousData) => previousData,
    retry: false,
  });
  useEffect(() => () => {
    if (imagePreviewObjectUrl.current) URL.revokeObjectURL(imagePreviewObjectUrl.current);
    if (bannerPreviewObjectUrl.current) URL.revokeObjectURL(bannerPreviewObjectUrl.current);
    if (departmentImagePreviewObjectUrl.current) URL.revokeObjectURL(departmentImagePreviewObjectUrl.current);
  }, []);
  const loginMutation = useMutation({
    mutationFn: (credentials) => apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
    onSuccess: (result) => {
      window.localStorage.setItem("an-tam-token", result.token);
      window.dispatchEvent(new Event("an-tam-token-change"));
      queryClient.invalidateQueries({ queryKey: ["admin"] });
    },
  });
  const registrationMutation = useMutation({
    mutationFn: (details) => apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(details),
    }),
    onSuccess: (result) => {
      setRegistrationMessage(result.message);
      setLoginPassword("");
    },
  });
  const approveUserMutation = useMutation({
    mutationFn: (id) => apiRequest(`/admin/users/${id}/approve`, { method: "PATCH", token }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.adminUsers }),
  });
  const postMutation = useMutation({
    mutationFn: ({ id, body }) => apiRequest(id ? `/admin/posts/${id}` : "/admin/posts", {
      method: id ? "PUT" : "POST",
      token,
      body,
    }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.adminPosts }),
  });
  const departmentMutation = useMutation({
    mutationFn: ({ id, body }) => apiRequest(id ? `/admin/departments/${id}` : "/admin/departments", {
      method: id ? "PUT" : "POST",
      token,
      body,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.adminDepartments });
      queryClient.invalidateQueries({ queryKey: queryKeys.departments });
      queryClient.invalidateQueries({ queryKey: queryKeys.home });
    },
  });
  const deletePostMutation = useMutation({
    mutationFn: (id) => apiRequest(`/admin/posts/${id}`, { method: "DELETE", token }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.adminPosts }),
  });
  const bannerMutation = useMutation({
    mutationFn: ({ id, body }) => apiRequest(id ? `/admin/banners/${id}` : "/admin/banners", {
      method: id ? "PUT" : "POST",
      token,
      body,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.adminBanners });
      queryClient.invalidateQueries({ queryKey: queryKeys.home });
    },
  });
  const deleteBannerMutation = useMutation({
    mutationFn: (id) => apiRequest(`/admin/banners/${id}`, { method: "DELETE", token }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.adminBanners });
      queryClient.invalidateQueries({ queryKey: queryKeys.home });
    },
  });
  const addCategoryMutation = useMutation({
    mutationFn: (name) => apiRequest("/admin/categories", {
      method: "POST",
      token,
      body: JSON.stringify({ name }),
    }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.adminCategories }),
  });
  const deleteCategoryMutation = useMutation({
    mutationFn: (id) => apiRequest(`/admin/categories/${id}`, { method: "DELETE", token }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.adminCategories }),
  });
  const appointmentStatusMutation = useMutation({
    mutationFn: ({ id, status }) => apiRequest(`/admin/appointments/${id}/status`, {
      method: "PATCH",
      token,
      body: JSON.stringify({ status }),
    }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "appointments"] }),
  });
  const user = userQuery.data ? { ...userQuery.data, fullName: userQuery.data.full_name } : null;
  const appointments = appointmentsQuery.data?.items ?? EMPTY_LIST;
  const appointmentTotal = appointmentsQuery.data?.pagination.total || 0;
  const appointmentTotalPages = Math.max(1, appointmentsQuery.data?.pagination.totalPages || 1);
  const departments = departmentsQuery.data ?? EMPTY_LIST;
  const news = postsQuery.data?.items ?? EMPTY_LIST;
  const banners = bannersQuery.data ?? EMPTY_LIST;
  const categories = categoriesQuery.data ?? EMPTY_LIST;
  const registeredUsers = usersQuery.data ?? EMPTY_LIST;
  const pendingUserCount = registeredUsers.filter((item) => item.role === "editor" && !item.is_active).length;
  const role = user?.role;
  const dataError = [
    postsQuery.error,
    bannersQuery.error,
    categoriesQuery.error,
    departmentsQuery.error,
    appointmentsQuery.error,
    usersQuery.error,
  ].find(Boolean)?.message;

  const filteredAppointments = appointments;

  const filteredNews = useMemo(() => news.filter((item) =>
    `${item.title} ${item.category_name || ""}`.toLocaleLowerCase("vi").includes(search.trim().toLocaleLowerCase("vi"))
  ), [news, search]);

  function startCreateArticle() {
    setEditingArticle(null);
    clearImagePreview();
    setArticleForm({ title: "", category: categories[0]?.id || "", excerpt: "", content: "", status: "draft", imageEmoji: "📰", file: null });
    setArticleDialogOpen(true);
  }

  function startEditArticle(article) {
    setEditingArticle(article);
    clearImagePreview();
    setImagePreview(article.thumbnail_url ? uploadUrl(article.thumbnail_url) : "");
    setArticleForm({ title: article.title, category: article.category_id, excerpt: article.summary || "", content: article.content || "", status: article.status, imageEmoji: "📰", file: null });
    setArticleDialogOpen(true);
  }

  function clearImagePreview() {
    if (imagePreviewObjectUrl.current) {
      URL.revokeObjectURL(imagePreviewObjectUrl.current);
      imagePreviewObjectUrl.current = "";
    }
    setImagePreview("");
  }

  function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setToast("Vui lòng chọn tệp hình ảnh.");
      return;
    }
    if (imagePreviewObjectUrl.current) URL.revokeObjectURL(imagePreviewObjectUrl.current);
    imagePreviewObjectUrl.current = URL.createObjectURL(file);
    setImagePreview(imagePreviewObjectUrl.current);
    setArticleForm((current) => ({ ...current, file, imageEmoji: "🖼️" }));
  }

  function closeArticleDialog() {
    clearImagePreview();
    setArticleDialogOpen(false);
  }

  async function saveArticle(event) {
    event.preventDefault();
    const title = articleForm.title.trim();
    setRequestError("");
    const contentText = new DOMParser()
      .parseFromString(articleForm.content, "text/html")
      .body.textContent.trim();
    if (!contentText) {
      setRequestError("Vui lòng nhập nội dung bài viết.");
      return;
    }

    try {
      const body = articleForm.file ? new FormData() : {
        title,
        category_id: articleForm.category,
        summary: articleForm.excerpt,
        content: articleForm.content,
        status: articleForm.status,
      };
      if (articleForm.file) {
        body.append("title", title);
        body.append("category_id", articleForm.category);
        body.append("summary", articleForm.excerpt);
        body.append("content", articleForm.content);
        body.append("status", articleForm.status);
        body.append("thumbnail", articleForm.file);
      }
      await postMutation.mutateAsync({
        id: editingArticle?.id,
        body: articleForm.file ? body : JSON.stringify(body),
      });
      setToast(editingArticle ? "Đã cập nhật bài viết." : "Đã lưu bài viết.");
      closeArticleDialog();
    } catch (error) {
      setRequestError(error.message);
    }
  }

  async function deleteArticle(id) {
    setRequestError("");
    try {
      await deletePostMutation.mutateAsync(id);
      setToast("Đã xóa bài viết.");
    } catch (error) {
      setRequestError(error.message);
    }
  }

  function clearDepartmentImagePreview() {
    if (departmentImagePreviewObjectUrl.current) {
      URL.revokeObjectURL(departmentImagePreviewObjectUrl.current);
      departmentImagePreviewObjectUrl.current = "";
    }
    setDepartmentImagePreview("");
  }

  function startCreateDepartment() {
    setEditingDepartment(null);
    clearDepartmentImagePreview();
    setRequestError("");
    setDepartmentForm({
      name: "",
      slug: "",
      summary: "",
      description: "",
      phone: "",
      location: "",
      sortOrder: String(departments.length),
      isFeatured: "0",
      acceptsBooking: "1",
      isActive: "1",
      file: null,
    });
    setDepartmentDialogOpen(true);
  }

  function startEditDepartment(department) {
    setEditingDepartment(department);
    clearDepartmentImagePreview();
    setRequestError("");
    setDepartmentImagePreview(department.image_url ? uploadUrl(department.image_url) : "");
    setDepartmentForm({
      name: department.name,
      slug: department.slug,
      summary: department.summary || "",
      description: department.description || "",
      phone: department.phone || "",
      location: department.location || "",
      sortOrder: String(department.sort_order),
      isFeatured: department.is_featured ? "1" : "0",
      acceptsBooking: department.accepts_booking ? "1" : "0",
      isActive: department.is_active ? "1" : "0",
      file: null,
    });
    setDepartmentDialogOpen(true);
  }

  function handleDepartmentImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setToast("Vui lòng chọn tệp hình ảnh.");
      return;
    }
    clearDepartmentImagePreview();
    departmentImagePreviewObjectUrl.current = URL.createObjectURL(file);
    setDepartmentImagePreview(departmentImagePreviewObjectUrl.current);
    setDepartmentForm((form) => ({ ...form, file }));
  }

  function closeDepartmentDialog() {
    clearDepartmentImagePreview();
    setDepartmentDialogOpen(false);
  }

  async function saveDepartment(event) {
    event.preventDefault();
    const name = departmentForm.name.trim();
    setRequestError("");
    if (!name) {
      setRequestError("Vui lòng nhập tên chuyên khoa.");
      return;
    }

    const body = new FormData();
    body.append("name", name);
    body.append("slug", departmentForm.slug.trim());
    body.append("summary", departmentForm.summary.trim());
    body.append("description", departmentForm.description);
    body.append("phone", departmentForm.phone.trim());
    body.append("location", departmentForm.location.trim());
    body.append("sort_order", departmentForm.sortOrder);
    body.append("is_featured", departmentForm.isFeatured);
    body.append("accepts_booking", departmentForm.acceptsBooking);
    body.append("is_active", departmentForm.isActive);
    if (departmentForm.file) body.append("image", departmentForm.file);

    try {
      await departmentMutation.mutateAsync({ id: editingDepartment?.id, body });
      setToast(editingDepartment ? "Đã cập nhật chuyên khoa." : "Đã thêm chuyên khoa.");
      closeDepartmentDialog();
    } catch (error) {
      setRequestError(error.message);
    }
  }

  function clearBannerPreview() {
    if (bannerPreviewObjectUrl.current) {
      URL.revokeObjectURL(bannerPreviewObjectUrl.current);
      bannerPreviewObjectUrl.current = "";
    }
    setBannerPreview("");
  }

  function startCreateBanner() {
    setEditingBanner(null);
    clearBannerPreview();
    setRequestError("");
    setBannerForm({ title: "", linkUrl: "", sortOrder: String(banners.length), isActive: "1", file: null });
    setBannerDialogOpen(true);
  }

  function startEditBanner(banner) {
    setEditingBanner(banner);
    clearBannerPreview();
    setRequestError("");
    setBannerPreview(banner.image_url ? uploadUrl(banner.image_url) : "");
    setBannerForm({
      title: banner.title,
      linkUrl: banner.link_url || "",
      sortOrder: String(banner.sort_order),
      isActive: banner.is_active ? "1" : "0",
      file: null,
    });
    setBannerDialogOpen(true);
  }

  function handleBannerImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setToast("Vui lòng chọn tệp hình ảnh.");
      return;
    }
    clearBannerPreview();
    bannerPreviewObjectUrl.current = URL.createObjectURL(file);
    setBannerPreview(bannerPreviewObjectUrl.current);
    setBannerForm((form) => ({ ...form, file }));
  }

  function closeBannerDialog() {
    clearBannerPreview();
    setBannerDialogOpen(false);
  }

  async function saveBanner(event) {
    event.preventDefault();
    setRequestError("");
    if (!editingBanner && !bannerForm.file) {
      setRequestError("Vui lòng chọn ảnh cho slide.");
      return;
    }

    const body = new FormData();
    body.append("title", bannerForm.title.trim());
    body.append("link_url", bannerForm.linkUrl.trim());
    body.append("sort_order", bannerForm.sortOrder);
    body.append("is_active", bannerForm.isActive);
    if (bannerForm.file) body.append("image", bannerForm.file);

    try {
      await bannerMutation.mutateAsync({ id: editingBanner?.id, body });
      setToast(editingBanner ? "Đã cập nhật slide." : "Đã thêm slide.");
      closeBannerDialog();
    } catch (error) {
      setRequestError(error.message);
    }
  }

  async function deleteBanner(id) {
    setRequestError("");
    try {
      await deleteBannerMutation.mutateAsync(id);
      setToast("Đã xóa slide.");
    } catch (error) {
      setRequestError(error.message);
    }
  }

  async function addCategory(event) {
    event.preventDefault();
    const value = newCategory.trim();
    if (!value) return;
    if (categories.some((item) => item.name.toLocaleLowerCase("vi") === value.toLocaleLowerCase("vi"))) {
      setToast("Chuyên mục này đã tồn tại.");
      return;
    }
    try {
      await addCategoryMutation.mutateAsync(value);
      setNewCategory("");
      setCategoryDialogOpen(false);
      setToast("Đã thêm chuyên mục.");
    } catch (error) {
      setRequestError(error.message);
    }
  }

  async function deleteCategory(id) {
    try {
      await deleteCategoryMutation.mutateAsync(id);
      setToast("Đã xóa chuyên mục.");
    } catch (error) {
      setRequestError(error.message);
    }
  }

  async function updateAppointmentStatus(item) {
    try {
      const status = item.status === "confirmed" ? "pending" : "confirmed";
      await appointmentStatusMutation.mutateAsync({ id: item.id, status });
      setToast("Đã cập nhật trạng thái lịch hẹn.");
    } catch (error) {
      setRequestError(error.message);
    }
  }

  async function login(event) {
    event.preventDefault();
    setRequestError("");
    try {
      await loginMutation.mutateAsync({ email: loginEmail, password: loginPassword });
    } catch (error) {
      setRequestError(error.message);
    }
  }

  async function register(event) {
    event.preventDefault();
    setRequestError("");
    setRegistrationMessage("");
    try {
      await registrationMutation.mutateAsync({
        full_name: registrationName.trim(),
        email: loginEmail.trim(),
        password: loginPassword,
      });
      setIsRegistering(false);
    } catch (error) {
      setRequestError(error.message);
    }
  }

  async function approveUser(id) {
    setRequestError("");
    try {
      await approveUserMutation.mutateAsync(id);
      setToast("Đã duyệt tài khoản biên tập viên.");
    } catch (error) {
      setRequestError(error.message);
    }
  }

  function toggleRegistration() {
    setIsRegistering((current) => !current);
    setRegistrationMessage("");
    setRequestError("");
    registrationMutation.reset();
    loginMutation.reset();
  }

  function logout() {
    window.localStorage.removeItem("an-tam-token");
    window.dispatchEvent(new Event("an-tam-token-change"));
    queryClient.removeQueries({ queryKey: ["admin"] });
  }

  const pendingCount = appointments.filter((item) => item.status === "pending").length;
  const confirmedCount = appointments.filter((item) => item.status === "confirmed").length;
  const activeTabTitle = {
    appointments: "Lịch hẹn khám",
    news: "Quản lý bài viết",
    departments: "Quản lý chuyên khoa",
    categories: "Chuyên mục",
    banners: "Quản lý slide",
    users: "Quản lý người dùng",
  }[activeTab];

  if (token && userQuery.isPending) {
    return (
      <main className="container section" aria-label="Đang tải phiên đăng nhập" aria-busy="true">
        <Skeleton variant="rounded" width="100%" height={180} />
      </main>
    );
  }

  if (token && userQuery.isError) {
    return (
      <main className="container section" style={{ maxWidth: 480 }}>
        <Alert severity="error">{userQuery.error.message}</Alert>
        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          <Button variant="contained" onClick={() => userQuery.refetch()}>Thử lại</Button>
          <Button onClick={logout}>Đăng xuất</Button>
        </div>
      </main>
    );
  }

  if (!token || !user) {
    return (
      <main className="container section" style={{ maxWidth: 480 }}>
        <form className="booking-form-card booking-form" onSubmit={isRegistering ? register : login}>
          <div className="booking-form-heading">
            <h1>{isRegistering ? "Đăng ký tài khoản biên tập" : "Đăng nhập quản trị"}</h1>
            <p>{isRegistering ? "Yêu cầu đăng ký cần được Admin duyệt trước khi sử dụng." : "Sử dụng tài khoản admin hoặc editor đã được cấp."}</p>
          </div>
          {registrationMessage && <Alert severity="success">{registrationMessage}</Alert>}
          {(requestError || (isRegistering ? registrationMutation.error : loginMutation.error)) && (
            <Alert severity="error">{requestError || (isRegistering ? registrationMutation.error.message : loginMutation.error.message)}</Alert>
          )}
          {isRegistering && (
            <TextField
              label="Họ và tên"
              value={registrationName}
              onChange={(event) => setRegistrationName(event.target.value)}
              required
              fullWidth
              slotProps={{ htmlInput: { maxLength: 100 } }}
            />
          )}
          <TextField label="Email" type="email" value={loginEmail} onChange={(event) => setLoginEmail(event.target.value)} required fullWidth slotProps={{ htmlInput: { maxLength: 150, autoComplete: "email" } }} />
          <TextField
            label="Mật khẩu"
            type="password"
            value={loginPassword}
            onChange={(event) => setLoginPassword(event.target.value)}
            required
            fullWidth
            slotProps={{ htmlInput: { minLength: isRegistering ? 8 : undefined, maxLength: 72, autoComplete: isRegistering ? "new-password" : "current-password" } }}
            helperText={isRegistering ? "Từ 8 đến 72 ký tự" : ""}
          />
          <Button
            type="submit"
            variant="contained"
            className="button-primary"
            disabled={loginMutation.isPending || registrationMutation.isPending}
          >
            {loginMutation.isPending || registrationMutation.isPending
              ? <><CircularProgress size={16} color="inherit" />{isRegistering ? "Đang gửi..." : "Đang đăng nhập..."}</>
              : isRegistering ? "Gửi yêu cầu đăng ký" : "Đăng nhập"}
          </Button>
          <Button type="button" onClick={toggleRegistration}>
            {isRegistering ? "Đã có tài khoản? Đăng nhập" : "Đăng ký tài khoản biên tập"}
          </Button>
          <Button component={Link} href="/">Quay lại trang chủ</Button>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="brand admin-brand">
          <Image className="brand-logo" src="/logo.png" alt="" width={40} height={40} />
          <span className="brand-name">TRUNG TÂM Y TẾ<small>HUYỆN HƯƠNG SƠN</small></span>
        </Link>
        <div className="sidebar-label">KHÔNG GIAN LÀM VIỆC</div>
        <button className={`side-nav-item${activeTab === "appointments" ? " selected" : ""}`} onClick={() => setActiveTab("appointments")}>
          <CalendarMonthOutlined /><span>Lịch hẹn khám</span><span className="side-nav-count">{pendingCount}</span>
        </button>
        <button className={`side-nav-item${activeTab === "news" ? " selected" : ""}`} onClick={() => setActiveTab("news")}>
          <ArticleOutlined /><span>Quản lý bài viết</span>
        </button>
        <button className={`side-nav-item${activeTab === "departments" ? " selected" : ""}`} onClick={() => setActiveTab("departments")}>
          <LocalHospitalOutlined /><span>Quản lý chuyên khoa</span>
        </button>
        <button className={`side-nav-item${activeTab === "categories" ? " selected" : ""}`} onClick={() => setActiveTab("categories")}>
          <CategoryOutlined /><span>Chuyên mục</span>
        </button>
        <button className={`side-nav-item${activeTab === "banners" ? " selected" : ""}`} onClick={() => setActiveTab("banners")}>
          <ImageOutlined /><span>Quản lý slide</span>
        </button>
        {role === "admin" && (
          <button className={`side-nav-item${activeTab === "users" ? " selected" : ""}`} onClick={() => setActiveTab("users")}>
            <PersonAddAlt1 /><span>Quản lý người dùng</span><span className="side-nav-count">{pendingUserCount}</span>
          </button>
        )}
        <div className="sidebar-label sidebar-label-lower">HỆ THỐNG</div>
        <button className="side-nav-item" onClick={() => setToast("Thiết lập tài khoản demo.")}><SettingsOutlined /><span>Cài đặt</span></button>
        <div className="sidebar-bottom">
          <div className="sidebar-help"><span>?</span><strong>Cần hỗ trợ?</strong><small>Liên hệ quản trị hệ thống</small></div>
          <Link className="back-site-link" href="/"><ArrowForward /> Quay lại trang web</Link>
        </div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb"><span>Quản trị</span><ChevronRight /><strong>{activeTabTitle}</strong></div>
          <div className="admin-account">
            <Button className="admin-icon-button" aria-label="Thông báo"><NotificationsNoneOutlined /><i /></Button>
            <div className="account-divider" />
            <Avatar className="account-avatar">AT</Avatar>
            <div className="account-text"><strong>{user.fullName || user.full_name}</strong><small>{role === "admin" ? "Quản trị viên" : "Biên tập viên"}</small></div>
            <Button onClick={logout}>Đăng xuất</Button>
          </div>
        </header>
        <div className="admin-content">
          <div className="admin-page-heading">
            <div>
              <div className="admin-greeting">{displayDate(new Date())}</div>
              <h1>{activeTabTitle}</h1>
              <p>{activeTab === "appointments" ? "Theo dõi và xử lý yêu cầu đặt lịch khám của khách hàng." : activeTab === "news" ? "Quản lý nội dung tin tức và cập nhật kiến thức sức khỏe." : activeTab === "departments" ? "Quản lý nội dung và hình ảnh hiển thị trên các trang chuyên khoa." : activeTab === "categories" ? "Sắp xếp nội dung theo từng chủ đề sức khỏe." : activeTab === "banners" ? "Quản lý hình ảnh hiển thị trên slide trang chủ." : "Quản lý tài khoản và duyệt yêu cầu đăng ký Biên tập."}</p>
            </div>
            <div className="admin-heading-actions">
              {activeTab === "news" && <Button onClick={startCreateArticle} variant="contained" startIcon={<Add />} className="button-primary">Tạo bài viết</Button>}
              {activeTab === "departments" && role === "admin" && <Button onClick={startCreateDepartment} variant="contained" startIcon={<Add />} className="button-primary">Thêm chuyên khoa</Button>}
              {activeTab === "categories" && <Button onClick={() => setCategoryDialogOpen(true)} variant="contained" startIcon={<Add />} className="button-primary">Thêm chuyên mục</Button>}
              {activeTab === "banners" && <Button onClick={startCreateBanner} variant="contained" startIcon={<Add />} className="button-primary">Thêm slide</Button>}
            </div>
          </div>
          <div className="admin-kpis">
            <div className="admin-kpi"><span className="kpi-icon kpi-blue"><TodayOutlined /></span><div><small>Tổng lịch hẹn</small><strong>{appointmentsQuery.isPending ? <Skeleton width={42} /> : appointmentTotal}</strong><span>Đang được quản lý</span></div></div>
            <div className="admin-kpi"><span className="kpi-icon kpi-orange"><CalendarMonthOutlined /></span><div><small>Chờ xác nhận</small><strong>{appointmentsQuery.isPending ? <Skeleton width={42} /> : pendingCount}</strong><span>Cần được xử lý</span></div></div>
            <div className="admin-kpi"><span className="kpi-icon kpi-green"><CheckCircleOutline /></span><div><small>Đã xác nhận</small><strong>{appointmentsQuery.isPending ? <Skeleton width={42} /> : confirmedCount}</strong><span>Lịch hẹn sẵn sàng</span></div></div>
            <div className="admin-kpi"><span className="kpi-icon kpi-purple"><MenuBookOutlined /></span><div><small>Bài viết</small><strong>{postsQuery.isPending ? <Skeleton width={42} /> : news.length}</strong><span>{categoriesQuery.isPending ? <Skeleton width={65} /> : `${categories.length} chuyên mục`}</span></div></div>
          </div>

          <div className="admin-tabs-bar">
            <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} aria-label="Phân hệ quản trị">
              <Tab value="appointments" label={<span>Lịch hẹn <em>{appointmentsQuery.isPending ? "..." : appointmentTotal}</em></span>} />
              <Tab value="news" label="Bài viết" />
              <Tab value="departments" label="Chuyên khoa" />
              <Tab value="categories" label="Chuyên mục" />
              <Tab value="banners" label="Slide" />
              {role === "admin" && <Tab value="users" label={<span>Người dùng <em>{pendingUserCount}</em></span>} />}
            </Tabs>
            <span className="demo-badge"><span /> Đã kết nối</span>
          </div>
          {(requestError || dataError) && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setRequestError("")}>{requestError || dataError}</Alert>}

          {activeTab === "appointments" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div><h2>Danh sách đăng ký khám</h2><p>Quản lý và cập nhật trạng thái các yêu cầu đặt lịch.</p></div>
                <Button startIcon={<MoreHoriz />} className="panel-more" aria-label="Tùy chọn khác" />
              </div>
              <div className="filter-toolbar">
                <div className="filter-title"><FilterList /> Bộ lọc</div>
                <TextField type="date" size="small" label="Ngày khám" value={appointmentDate} onChange={(event) => { setAppointmentDate(event.target.value); setAppointmentPage(1); }} slotProps={{ inputLabel: { shrink: true } }} />
                {departmentsQuery.isPending
                  ? <Skeleton variant="rounded" width={180} height={40} aria-label="Đang tải chuyên khoa" />
                  : <FormControl size="small" className="filter-control"><InputLabel id="department-filter-label">Chuyên khoa</InputLabel><Select labelId="department-filter-label" label="Chuyên khoa" value={appointmentDepartment} onChange={(event) => { setAppointmentDepartment(event.target.value); setAppointmentPage(1); }}><MenuItem value="Tất cả khoa">Tất cả khoa</MenuItem>{departments.map((item) => <MenuItem key={item.id} value={String(item.id)}>{item.name}</MenuItem>)}</Select></FormControl>}
                <FormControl size="small" className="filter-control"><InputLabel id="status-filter-label">Trạng thái</InputLabel><Select labelId="status-filter-label" label="Trạng thái" value={appointmentStatus} onChange={(event) => { setAppointmentStatus(event.target.value); setAppointmentPage(1); }}><MenuItem value="Tất cả trạng thái">Tất cả trạng thái</MenuItem><MenuItem value="pending">Chờ xác nhận</MenuItem><MenuItem value="confirmed">Đã xác nhận</MenuItem><MenuItem value="cancelled">Đã hủy</MenuItem></Select></FormControl>
                <Button onClick={() => { setAppointmentDate(""); setAppointmentDepartment("Tất cả khoa"); setAppointmentStatus("Tất cả trạng thái"); setAppointmentPage(1); }} className="clear-filter">Xóa lọc</Button>
              </div>
              <div className="table-scroll">
                <table className="admin-table">
                  <thead><tr><th>MÃ LỊCH HẸN</th><th>BỆNH NHÂN</th><th>CHUYÊN KHOA</th><th>NGÀY KHÁM</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead>
                  <tbody>
                    {appointmentsQuery.isPending
                      ? Array.from({ length: 5 }, (_, index) => <tr key={index}><td colSpan={6}><Skeleton variant="text" /></td></tr>)
                      : filteredAppointments.map((item) => (
                        <tr key={item.id}>
                          <td><strong className="appointment-id">{item.booking_code}</strong></td>
                          <td><div className="patient-cell"><Avatar>{item.full_name.split(" ").slice(-1)[0].slice(0, 1)}</Avatar><div><strong>{item.full_name}</strong><span>{item.phone}</span></div></div></td>
                          <td><span className="department-cell">{item.department_name}</span></td>
                          <td><strong>{formatDate(item.appointment_date)}</strong><span className="table-subline">{item.session === "morning" ? "Buổi sáng" : "Buổi chiều"}</span></td>
                          <td><Chip className={`status-chip ${statusClass(item.status)}`} label={<><i />{item.status === "pending" ? "Chờ xác nhận" : item.status === "confirmed" ? "Đã xác nhận" : "Đã hủy"}</>} size="small" /></td>
                          <td>
                            <Button
                              onClick={() => updateAppointmentStatus(item)}
                              className={`row-action${item.status === "pending" ? " confirm-action" : ""}`}
                              disabled={appointmentStatusMutation.isPending}
                              startIcon={appointmentStatusMutation.isPending && appointmentStatusMutation.variables?.id === item.id
                                ? <CircularProgress size={13} color="inherit" />
                                : null}
                            >
                              {appointmentStatusMutation.isPending && appointmentStatusMutation.variables?.id === item.id
                                ? "Đang cập nhật..."
                                : item.status === "pending" ? "Xác nhận" : "Đặt chờ"}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    {!appointmentsQuery.isPending && appointmentsQuery.data && !filteredAppointments.length && <tr><td colSpan={6}><div className="table-empty"><CalendarMonthOutlined /><strong>Không tìm thấy lịch hẹn</strong><span>Thử thay đổi bộ lọc để xem các đăng ký khác.</span></div></td></tr>}
                  </tbody>
                </table>
              </div>
              <div className="table-footer"><span>{appointmentsQuery.isPending ? <Skeleton width={220} /> : <>Hiển thị <strong>{filteredAppointments.length}</strong> trên tổng số <strong>{appointmentTotal}</strong> lịch hẹn</>}</span><div><Button disabled={appointmentsQuery.isPending || appointmentPage <= 1} onClick={() => setAppointmentPage((current) => current - 1)}>Trước</Button><Button className="page-current">{appointmentsQuery.isPending ? "..." : `${appointmentPage}/${appointmentTotalPages}`}</Button><Button disabled={appointmentsQuery.isPending || appointmentPage >= appointmentTotalPages} onClick={() => setAppointmentPage((current) => current + 1)}>Sau</Button></div></div>
              {role === "editor" && <Alert severity="info" className="role-note">Vai trò Biên tập có thể xem và cập nhật trạng thái lịch hẹn.</Alert>}
            </section>
          )}

          {activeTab === "news" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div><h2>Tất cả bài viết <span className="panel-count">{postsQuery.isPending ? <Skeleton width={24} /> : news.length}</span></h2><p>Soạn thảo, biên tập và xuất bản nội dung.</p></div>
                <TextField size="small" placeholder="Tìm bài viết..." value={search} onChange={(event) => setSearch(event.target.value)} slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> } }} />
              </div>
              <div className="table-scroll">
                <table className="admin-table">
                  <thead><tr><th>BÀI VIẾT</th><th>CHUYÊN MỤC</th><th>TÁC GIẢ</th><th>NGÀY ĐĂNG</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead>
                  <tbody>
                    {postsQuery.isPending
                      ? Array.from({ length: 5 }, (_, index) => <tr key={index}><td colSpan={6}><Skeleton variant="text" /></td></tr>)
                      : filteredNews.map((item) => (
                        <tr key={item.id}>
                          <td><div className="news-title-cell"><span>📰</span><div><strong>{item.title}</strong><small>{item.summary}</small></div></div></td>
                          <td><Chip label={item.category_name} className="category-chip" size="small" /></td>
                          <td>{item.author_name}</td>
                          <td>{displayDate(item.published_at)}</td>
                          <td><Chip label={item.status === "published" ? "Đã xuất bản" : "Nháp"} className={`status-chip ${item.status === "published" ? "status-confirmed" : "status-pending"}`} size="small" /></td>
                          <td><div className="table-actions"><IconButton aria-label={`Sửa ${item.title}`} onClick={() => startEditArticle(item)}><EditOutlined /></IconButton><IconButton aria-label={`Xóa ${item.title}`} disabled={deletePostMutation.isPending} onClick={() => deleteArticle(item.id)}>{deletePostMutation.isPending && deletePostMutation.variables === item.id ? <CircularProgress size={16} /> : <DeleteOutline />}</IconButton></div></td>
                        </tr>
                      ))}
                    {!postsQuery.isPending && postsQuery.data && !filteredNews.length && <tr><td colSpan={6}><div className="table-empty"><ArticleOutlined /><strong>Không tìm thấy bài viết</strong><span>Thử từ khóa tìm kiếm khác.</span></div></td></tr>}
                  </tbody>
                </table>
              </div>
              <div className="table-footer"><span>{postsQuery.isPending ? <Skeleton width={220} /> : <>Hiển thị <strong>{filteredNews.length}</strong> trên tổng số <strong>{news.length}</strong> bài viết</>}</span><Button onClick={startCreateArticle} className="text-button">Tạo bài viết <ArrowForward /></Button></div>
            </section>
          )}

          {activeTab === "departments" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div><h2>Danh sách chuyên khoa <span className="panel-count">{departmentsQuery.isPending ? <Skeleton width={24} /> : departments.length}</span></h2><p>Nội dung, hình ảnh và trạng thái được hiển thị trên trang chuyên khoa tương ứng.</p></div>
                {role === "admin" && <Button onClick={startCreateDepartment} variant="outlined" startIcon={<Add />}>Thêm chuyên khoa</Button>}
              </div>
              <div className="table-scroll">
                <table className="admin-table">
                  <thead><tr><th>CHUYÊN KHOA</th><th>ĐƯỜNG DẪN</th><th>THỨ TỰ</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead>
                  <tbody>
                    {departmentsQuery.isPending
                      ? Array.from({ length: 4 }, (_, index) => <tr key={index}><td colSpan={5}><Skeleton variant="text" /></td></tr>)
                      : departments.map((department) => (
                        <tr key={department.id}>
                          <td>
                            <div className="news-title-cell">
                              {department.image_url
                                ? <Image src={uploadUrl(department.image_url)} alt="" width={48} height={48} unoptimized />
                                : <LocalHospitalOutlined />}
                              <div><strong>{department.name}</strong><small>{department.summary || "Chưa có mô tả ngắn"}</small></div>
                            </div>
                          </td>
                          <td>/chuyen-khoa/{department.slug}</td>
                          <td>{department.sort_order}</td>
                          <td><Chip label={department.is_active ? "Đang hiển thị" : "Đã ẩn"} className={`status-chip ${department.is_active ? "status-confirmed" : "status-pending"}`} size="small" /></td>
                          <td>{role === "admin"
                            ? <div className="table-actions"><IconButton aria-label={`Sửa ${department.name}`} onClick={() => startEditDepartment(department)}><EditOutlined /></IconButton></div>
                            : "—"}</td>
                        </tr>
                      ))}
                    {!departmentsQuery.isPending && departmentsQuery.data && !departments.length && <tr><td colSpan={5}><div className="table-empty"><LocalHospitalOutlined /><strong>Chưa có chuyên khoa</strong><span>Thêm chuyên khoa để cập nhật nội dung hiển thị trên trang.</span></div></td></tr>}
                  </tbody>
                </table>
              </div>
              {role !== "admin" && <Alert severity="info" className="role-note">Chỉ Admin mới có quyền tạo và chỉnh sửa chuyên khoa.</Alert>}
            </section>
          )}

          {activeTab === "categories" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div><h2>Chuyên mục nội dung <span className="panel-count">{categoriesQuery.isPending ? <Skeleton width={24} /> : categories.length}</span></h2><p>Phân loại bài viết để độc giả dễ dàng tìm kiếm.</p></div>
                <Button onClick={() => setCategoryDialogOpen(true)} variant="outlined" startIcon={<Add />}>Thêm chuyên mục</Button>
              </div>
              <div className="category-admin-list">
                {categoriesQuery.isPending
                  ? Array.from({ length: 4 }, (_, index) => <div className="category-admin-card" key={index}><Skeleton variant="circular" width={38} height={38} /><Skeleton variant="text" width="55%" /></div>)
                  : categories.map((category, index) => {
                    const count = news.filter((item) => item.category_id === category.id).length;
                    return <div className="category-admin-card" key={category.id}><span className={`category-admin-icon color-${index % 4}`}><CategoryOutlined /></span><div><strong>{category.name}</strong><small>{count} bài viết</small></div><span className="category-active"><i /> {category.is_active ? "Đang hoạt động" : "Đã ẩn"}</span><IconButton aria-label={`Xóa chuyên mục ${category.name}`} disabled={role !== "admin" || deleteCategoryMutation.isPending} onClick={() => deleteCategory(category.id)}>{deleteCategoryMutation.isPending && deleteCategoryMutation.variables === category.id ? <CircularProgress size={16} /> : <DeleteOutline />}</IconButton></div>;
                  })}
              </div>
              {role !== "admin" && <Alert severity="info" className="role-note">Chỉ Admin mới có quyền xóa chuyên mục.</Alert>}
            </section>
          )}

          {activeTab === "banners" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div><h2>Slide trang chủ <span className="panel-count">{bannersQuery.isPending ? <Skeleton width={24} /> : banners.length}</span></h2><p>Thêm ảnh và liên kết cho các banner chạy trên trang chủ.</p></div>
                <Button onClick={startCreateBanner} variant="outlined" startIcon={<Add />}>Thêm slide</Button>
              </div>
              <div className="table-scroll">
                <table className="admin-table">
                  <thead><tr><th>ẢNH</th><th>TIÊU ĐỀ</th><th>LIÊN KẾT</th><th>THỨ TỰ</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead>
                  <tbody>
                    {bannersQuery.isPending
                      ? Array.from({ length: 3 }, (_, index) => <tr key={index}><td colSpan={6}><Skeleton variant="text" /></td></tr>)
                      : banners.map((banner) => (
                        <tr key={banner.id}>
                          <td>{banner.image_url && <Image className="banner-thumbnail" src={uploadUrl(banner.image_url)} alt={banner.title} width={80} height={48} unoptimized />}</td>
                          <td><strong>{banner.title}</strong></td>
                          <td>{banner.link_url || "—"}</td>
                          <td>{banner.sort_order}</td>
                          <td><Chip label={banner.is_active ? "Đang hiển thị" : "Đã ẩn"} className={`status-chip ${banner.is_active ? "status-confirmed" : "status-pending"}`} size="small" /></td>
                          <td><div className="table-actions"><IconButton aria-label={`Sửa slide ${banner.title}`} onClick={() => startEditBanner(banner)}><EditOutlined /></IconButton><IconButton aria-label={`Xóa slide ${banner.title}`} disabled={deleteBannerMutation.isPending} onClick={() => deleteBanner(banner.id)}>{deleteBannerMutation.isPending && deleteBannerMutation.variables === banner.id ? <CircularProgress size={16} /> : <DeleteOutline />}</IconButton></div></td>
                        </tr>
                      ))}
                    {!bannersQuery.isPending && bannersQuery.data && !banners.length && <tr><td colSpan={6}><div className="table-empty"><ImageOutlined /><strong>Chưa có slide nào</strong><span>Thêm slide để hiển thị ảnh trên trang chủ.</span></div></td></tr>}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {activeTab === "users" && role === "admin" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div><h2>Tài khoản người dùng <span className="panel-count">{usersQuery.isPending ? <Skeleton width={24} /> : registeredUsers.length}</span></h2><p>Tài khoản đăng ký mới cần được duyệt trước khi hoạt động.</p></div>
              </div>
              <div className="table-scroll">
                <table className="admin-table">
                  <thead><tr><th>HỌ VÀ TÊN</th><th>EMAIL</th><th>VAI TRÒ</th><th>TRẠNG THÁI</th><th>NGÀY TẠO</th><th>THAO TÁC</th></tr></thead>
                  <tbody>
                    {usersQuery.isPending
                      ? Array.from({ length: 3 }, (_, index) => <tr key={index}><td colSpan={6}><Skeleton variant="text" /></td></tr>)
                      : registeredUsers.map((registeredUser) => (
                        <tr key={registeredUser.id}>
                          <td><strong>{registeredUser.full_name}</strong></td>
                          <td>{registeredUser.email}</td>
                          <td>{registeredUser.role === "admin" ? "Quản trị viên" : "Biên tập viên"}</td>
                          <td><Chip
                            label={registeredUser.is_active ? "Đang hoạt động" : "Chờ duyệt"}
                            className={`status-chip ${registeredUser.is_active ? "status-confirmed" : "status-pending"}`}
                            size="small"
                          /></td>
                          <td>{displayDate(registeredUser.created_at)}</td>
                          <td>{registeredUser.role === "editor" && !registeredUser.is_active
                            ? <Button
                              onClick={() => approveUser(registeredUser.id)}
                              variant="contained"
                              size="small"
                              className="button-primary"
                              disabled={approveUserMutation.isPending}
                            >
                              {approveUserMutation.isPending && approveUserMutation.variables === registeredUser.id
                                ? <><CircularProgress size={14} color="inherit" /> Đang duyệt...</>
                                : "Duyệt"}
                            </Button>
                            : "—"}</td>
                        </tr>
                      ))}
                    {!usersQuery.isPending && !registeredUsers.length && (
                      <tr><td colSpan={6}><div className="table-empty"><PersonAddAlt1 /><strong>Chưa có tài khoản</strong><span>Tài khoản đăng ký mới sẽ hiển thị tại đây.</span></div></td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          <div className="admin-footer-note">© 2020 Trung tâm Y tế huyện Hương Sơn CMS <span>•</span> Dữ liệu được đồng bộ từ hệ thống.</div>
        </div>
      </section>

      <Dialog open={articleDialogOpen} onClose={closeArticleDialog} fullWidth maxWidth="sm">
        <form onSubmit={saveArticle}>
          <DialogTitle className="admin-dialog-title">{editingArticle ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}<IconButton onClick={closeArticleDialog} aria-label="Đóng"><Close /></IconButton></DialogTitle>
          <DialogContent className="admin-dialog-content">
            <TextField autoFocus label="Tiêu đề bài viết" value={articleForm.title} onChange={(event) => setArticleForm((form) => ({ ...form, title: event.target.value }))} required fullWidth />
            {categoriesQuery.isPending
              ? <Skeleton variant="rounded" height={56} aria-label="Đang tải chuyên mục" />
              : <FormControl fullWidth><InputLabel id="article-category-label">Chuyên mục</InputLabel><Select labelId="article-category-label" label="Chuyên mục" value={articleForm.category} onChange={(event) => setArticleForm((form) => ({ ...form, category: event.target.value }))}>{categories.map((item) => <MenuItem value={item.id} key={item.id}>{item.name}</MenuItem>)}</Select></FormControl>}
            <TextField label="Mô tả ngắn" value={articleForm.excerpt} onChange={(event) => setArticleForm((form) => ({ ...form, excerpt: event.target.value }))} multiline minRows={3} fullWidth />
            <ArticleEditor
              value={articleForm.content}
              onChange={(content) => setArticleForm((form) => ({ ...form, content }))}
              token={token}
            />
            <div className="admin-image-upload">
              <div className="admin-image-upload-controls"><ImageOutlined /><div><strong>Ảnh đại diện</strong><span>{articleForm.imageEmoji === "🖼️" || editingArticle?.thumbnail_url ? "Đã chọn hình ảnh" : "PNG, JPG hoặc WEBP"}</span></div><Button component="label" variant="outlined">Tải ảnh lên<input hidden type="file" accept="image/*" onChange={handleImageUpload} /></Button></div>
              {imagePreview && <Image className="admin-image-preview" src={imagePreview} alt="Xem trước ảnh đại diện" width={240} height={150} unoptimized />}
            </div>
            <FormControl fullWidth><InputLabel id="publish-status-label">Trạng thái</InputLabel><Select labelId="publish-status-label" label="Trạng thái" value={articleForm.status} onChange={(event) => setArticleForm((form) => ({ ...form, status: event.target.value }))}><MenuItem value="draft">Nháp</MenuItem><MenuItem value="published">Xuất bản</MenuItem></Select></FormControl>
          </DialogContent>
          <DialogActions className="admin-dialog-actions"><Button onClick={closeArticleDialog} disabled={postMutation.isPending}>Hủy</Button><Button type="submit" variant="contained" className="button-primary" disabled={postMutation.isPending}>{postMutation.isPending && <CircularProgress size={16} color="inherit" />}{postMutation.isPending ? "Đang lưu..." : editingArticle ? "Lưu thay đổi" : articleForm.status === "draft" ? "Lưu bản nháp" : "Xuất bản"}</Button></DialogActions>
        </form>
      </Dialog>
      <Dialog open={departmentDialogOpen} onClose={closeDepartmentDialog} fullWidth maxWidth="md">
        <form onSubmit={saveDepartment}>
          <DialogTitle className="admin-dialog-title">{editingDepartment ? "Chỉnh sửa chuyên khoa" : "Thêm chuyên khoa"}<IconButton onClick={closeDepartmentDialog} aria-label="Đóng"><Close /></IconButton></DialogTitle>
          <DialogContent className="admin-dialog-content">
            {requestError && <Alert severity="error">{requestError}</Alert>}
            <TextField autoFocus label="Tên chuyên khoa" value={departmentForm.name} onChange={(event) => setDepartmentForm((form) => ({ ...form, name: event.target.value }))} required fullWidth slotProps={{ htmlInput: { maxLength: 150 } }} />
            <TextField label="Slug đường dẫn" value={departmentForm.slug} onChange={(event) => setDepartmentForm((form) => ({ ...form, slug: event.target.value }))} helperText="Để trống khi tạo mới để tự sinh từ tên chuyên khoa." fullWidth slotProps={{ htmlInput: { maxLength: 180 } }} />
            <TextField label="Mô tả ngắn" value={departmentForm.summary} onChange={(event) => setDepartmentForm((form) => ({ ...form, summary: event.target.value }))} multiline minRows={2} fullWidth slotProps={{ htmlInput: { maxLength: 500 } }} />
            <ArticleEditor
              label="Nội dung chuyên khoa"
              placeholder="Nhập nội dung giới thiệu chuyên khoa..."
              value={departmentForm.description}
              onChange={(description) => setDepartmentForm((form) => ({ ...form, description }))}
              token={token}
            />
            <div className="admin-image-upload">
              <div className="admin-image-upload-controls"><ImageOutlined /><div><strong>Ảnh chuyên khoa</strong><span>{departmentForm.file || editingDepartment?.image_url ? "Đã chọn hình ảnh" : "PNG, JPG hoặc WEBP"}</span></div><Button component="label" variant="outlined">Tải ảnh lên<input hidden type="file" accept="image/jpeg,image/png,image/webp" onChange={handleDepartmentImageUpload} /></Button></div>
              {departmentImagePreview && <Image className="admin-image-preview" src={departmentImagePreview} alt="Xem trước ảnh chuyên khoa" width={240} height={150} unoptimized />}
            </div>
            <TextField label="Số điện thoại" value={departmentForm.phone} onChange={(event) => setDepartmentForm((form) => ({ ...form, phone: event.target.value }))} fullWidth />
            <TextField label="Vị trí" value={departmentForm.location} onChange={(event) => setDepartmentForm((form) => ({ ...form, location: event.target.value }))} fullWidth />
            <TextField label="Thứ tự hiển thị" type="number" value={departmentForm.sortOrder} onChange={(event) => setDepartmentForm((form) => ({ ...form, sortOrder: event.target.value }))} slotProps={{ htmlInput: { min: 0 } }} required fullWidth />
            <FormControl fullWidth>
              <InputLabel id="department-featured-label">Hiển thị nổi bật</InputLabel>
              <Select labelId="department-featured-label" label="Hiển thị nổi bật" value={departmentForm.isFeatured} onChange={(event) => setDepartmentForm((form) => ({ ...form, isFeatured: event.target.value }))}>
                <MenuItem value="1">Có</MenuItem>
                <MenuItem value="0">Không</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel id="department-booking-label">Nhận đặt lịch</InputLabel>
              <Select labelId="department-booking-label" label="Nhận đặt lịch" value={departmentForm.acceptsBooking} onChange={(event) => setDepartmentForm((form) => ({ ...form, acceptsBooking: event.target.value }))}>
                <MenuItem value="1">Có</MenuItem>
                <MenuItem value="0">Không</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel id="department-active-label">Trạng thái</InputLabel>
              <Select labelId="department-active-label" label="Trạng thái" value={departmentForm.isActive} onChange={(event) => setDepartmentForm((form) => ({ ...form, isActive: event.target.value }))}>
                <MenuItem value="1">Đang hiển thị</MenuItem>
                <MenuItem value="0">Đã ẩn</MenuItem>
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions className="admin-dialog-actions"><Button onClick={closeDepartmentDialog} disabled={departmentMutation.isPending}>Hủy</Button><Button type="submit" variant="contained" className="button-primary" disabled={departmentMutation.isPending}>{departmentMutation.isPending && <CircularProgress size={16} color="inherit" />}{departmentMutation.isPending ? "Đang lưu..." : editingDepartment ? "Lưu thay đổi" : "Thêm chuyên khoa"}</Button></DialogActions>
        </form>
      </Dialog>
      <Dialog open={bannerDialogOpen} onClose={closeBannerDialog} fullWidth maxWidth="sm">
        <form onSubmit={saveBanner}>
          <DialogTitle className="admin-dialog-title">{editingBanner ? "Chỉnh sửa slide" : "Thêm slide"}<IconButton onClick={closeBannerDialog} aria-label="Đóng"><Close /></IconButton></DialogTitle>
          <DialogContent className="admin-dialog-content">
            {requestError && <Alert severity="error">{requestError}</Alert>}
            <TextField autoFocus label="Tiêu đề slide" value={bannerForm.title} onChange={(event) => setBannerForm((form) => ({ ...form, title: event.target.value }))} required fullWidth />
            <TextField label="Đường dẫn khi nhấn (không bắt buộc)" value={bannerForm.linkUrl} onChange={(event) => setBannerForm((form) => ({ ...form, linkUrl: event.target.value }))} fullWidth />
            <TextField label="Thứ tự hiển thị" type="number" value={bannerForm.sortOrder} onChange={(event) => setBannerForm((form) => ({ ...form, sortOrder: event.target.value }))} inputProps={{ min: 0 }} required fullWidth />
            <FormControl fullWidth>
              <InputLabel id="banner-status-label">Trạng thái</InputLabel>
              <Select labelId="banner-status-label" label="Trạng thái" value={bannerForm.isActive} onChange={(event) => setBannerForm((form) => ({ ...form, isActive: event.target.value }))}>
                <MenuItem value="1">Đang hiển thị</MenuItem>
                <MenuItem value="0">Đã ẩn</MenuItem>
              </Select>
            </FormControl>
            <div className="admin-image-upload">
              <div className="admin-image-upload-controls"><ImageOutlined /><div><strong>Ảnh slide</strong><span>{bannerForm.file || editingBanner?.image_url ? "Đã chọn hình ảnh" : "PNG, JPG, WEBP hoặc GIF"}</span></div><Button component="label" variant="outlined">Tải ảnh lên<input hidden type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleBannerImageUpload} /></Button></div>
              {bannerPreview && <Image className="admin-image-preview" src={bannerPreview} alt="Xem trước ảnh slide" width={240} height={150} unoptimized />}
            </div>
            {!editingBanner && <p className="admin-image-required">Cần chọn ảnh trước khi thêm slide.</p>}
          </DialogContent>
          <DialogActions className="admin-dialog-actions"><Button onClick={closeBannerDialog} disabled={bannerMutation.isPending}>Hủy</Button><Button type="submit" variant="contained" className="button-primary" disabled={bannerMutation.isPending}>{bannerMutation.isPending && <CircularProgress size={16} color="inherit" />}{bannerMutation.isPending ? "Đang lưu..." : editingBanner ? "Lưu thay đổi" : "Thêm slide"}</Button></DialogActions>
        </form>
      </Dialog>
      <Dialog open={categoryDialogOpen} onClose={() => setCategoryDialogOpen(false)} fullWidth maxWidth="xs">
        <form onSubmit={addCategory}>
          <DialogTitle className="admin-dialog-title">Thêm chuyên mục<IconButton onClick={() => setCategoryDialogOpen(false)} aria-label="Đóng"><Close /></IconButton></DialogTitle>
          <DialogContent className="admin-dialog-content"><TextField autoFocus label="Tên chuyên mục" value={newCategory} onChange={(event) => setNewCategory(event.target.value)} required fullWidth placeholder="Ví dụ: Sức khỏe tinh thần" /></DialogContent>
          <DialogActions className="admin-dialog-actions"><Button onClick={() => setCategoryDialogOpen(false)} disabled={addCategoryMutation.isPending}>Hủy</Button><Button type="submit" variant="contained" className="button-primary" disabled={addCategoryMutation.isPending}>{addCategoryMutation.isPending && <CircularProgress size={16} color="inherit" />}{addCategoryMutation.isPending ? "Đang thêm..." : "Thêm chuyên mục"}</Button></DialogActions>
        </form>
      </Dialog>
      <Snackbar open={Boolean(toast)} autoHideDuration={3500} onClose={() => setToast("")} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}><Alert onClose={() => setToast("")} severity="success" variant="filled">{toast}</Alert></Snackbar>
    </main>
  );
}
