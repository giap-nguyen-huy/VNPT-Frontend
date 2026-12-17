"use client";

import { useState } from "react";
import {
  Alert,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Skeleton,
  TextField,
} from "@mui/material";
import { ArrowForward, CheckCircle, ScheduleOutlined } from "@mui/icons-material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "../../lib/api";
import { queryKeys } from "../../lib/query-keys";

function normalizePhone(phone) {
  return String(phone || "").replace(/\D/g, "");
}

const appointmentStatusLabels = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  cancelled: "Đã hủy",
};

function formatAppointmentDate(value) {
  const match = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return "Chưa có thông tin";
  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

const appointmentSessionLabels = {
  morning: "Buổi sáng",
  afternoon: "Buổi chiều",
};

export default function AppointmentForm() {
  const departmentsQuery = useQuery({
    queryKey: queryKeys.departments,
    queryFn: ({ signal }) => apiRequest("/departments", { signal }),
  });
  const departments = departmentsQuery.data?.filter((item) => item.accepts_booking) || [];
  const [department, setDepartment] = useState("");
  const [session, setSession] = useState("");
  const [error, setError] = useState("");
  const [bookingCode, setBookingCode] = useState("");
  const [lookupPhone, setLookupPhone] = useState("");
  const [lookupCode, setLookupCode] = useState("");
  const [lookupCredentials, setLookupCredentials] = useState(null);
  const createAppointment = useMutation({
    mutationFn: (body) => apiRequest("/appointments", {
      method: "POST",
      body: JSON.stringify(body),
    }),
    onSuccess: (result) => setBookingCode(result.booking_code),
  });
  const lookupQuery = useQuery({
    queryKey: queryKeys.appointmentLookup(lookupCredentials),
    queryFn: () => {
      const query = new URLSearchParams(lookupCredentials);
      return apiRequest(`/appointments/lookup?${query}`);
    },
    enabled: Boolean(lookupCredentials),
    retry: false,
  });

  async function submitAppointment(event) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const dateOfBirth = formData.get("date_of_birth")?.toString();
    const nationalId = formData.get("national_id")?.toString().trim();

    if (!dateOfBirth && !nationalId) {
      setError("Vui lòng nhập ngày sinh hoặc số CCCD/CMND.");
      return;
    }

    try {
      await createAppointment.mutateAsync({
        full_name: formData.get("full_name"),
        phone: normalizePhone(formData.get("phone")),
        date_of_birth: dateOfBirth || undefined,
        national_id: nationalId || undefined,
        department_id: department,
        appointment_date: formData.get("appointment_date"),
        session,
        symptoms: formData.get("symptoms"),
      });
      form.reset();
      setDepartment("");
      setSession("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function lookupAppointment(event) {
    event.preventDefault();
    setLookupCredentials({
      phone: normalizePhone(lookupPhone),
      booking_code: lookupCode.trim(),
    });
  }

  return (
    <section className="booking-form-card">
      <div className="booking-form-heading">
        <span className="form-step">01 <span>/ 01</span></span>
        <h2>Thông tin đặt lịch</h2>
        <p>Vui lòng điền thông tin để chúng tôi hỗ trợ bạn tốt hơn.</p>
      </div>
      {(error || createAppointment.error || departmentsQuery.error) && (
        <Alert severity="error" className="booking-success">
          {error || createAppointment.error?.message || departmentsQuery.error?.message}
        </Alert>
      )}
      {bookingCode && (
        <Alert icon={<CheckCircle />} severity="success" className="booking-success">
          Đặt lịch thành công. Mã lịch hẹn của bạn: <strong>{bookingCode}</strong>. Vui lòng lưu mã này để tra cứu.
        </Alert>
      )}
      <form className="booking-form" onSubmit={submitAppointment}>
        <TextField name="full_name" label="Họ và tên" placeholder="Nguyễn Văn An" required fullWidth />
        <div className="form-two-col">
          <TextField name="phone" label="Số điện thoại" placeholder="090 123 4567" type="tel" required fullWidth slotProps={{ htmlInput: { pattern: "[0-9+() .-]{8,20}" } }} />
          <TextField name="date_of_birth" label="Ngày sinh" type="date" fullWidth slotProps={{ inputLabel: { shrink: true } }} />
        </div>
        <TextField name="national_id" label="Số CCCD/CMND (nếu không nhập ngày sinh)" fullWidth />
        {departmentsQuery.isPending ? (
          <Skeleton variant="rounded" height={56} aria-label="Đang tải chuyên khoa" />
        ) : (
          <FormControl fullWidth required>
            <InputLabel id="department-label">Chuyên khoa</InputLabel>
            <Select labelId="department-label" label="Chuyên khoa" value={department} onChange={(event) => setDepartment(event.target.value)}>
              {departments.map((item) => <MenuItem value={String(item.id)} key={item.id}>{item.name}</MenuItem>)}
            </Select>
            {!departmentsQuery.isError && departments.length === 0 && <span className="form-privacy">Hiện chưa có chuyên khoa nhận đặt lịch.</span>}
          </FormControl>
        )}
        <div className="form-two-col">
          <TextField name="appointment_date" label="Ngày khám mong muốn" type="date" required fullWidth slotProps={{ inputLabel: { shrink: true } }} />
          <FormControl fullWidth required>
            <InputLabel id="session-label">Buổi khám</InputLabel>
            <Select labelId="session-label" label="Buổi khám" value={session} onChange={(event) => setSession(event.target.value)}>
              <MenuItem value="morning">Buổi sáng</MenuItem>
              <MenuItem value="afternoon">Buổi chiều</MenuItem>
            </Select>
          </FormControl>
        </div>
        <TextField name="symptoms" label="Triệu chứng (không bắt buộc)" placeholder="Mô tả ngắn tình trạng của bạn..." multiline minRows={3} fullWidth />
        <div className="booking-form-foot">
          <p><ScheduleOutlined /> Chúng tôi sẽ gọi xác nhận trong giờ làm việc.</p>
          <Button type="submit" disabled={createAppointment.isPending || departmentsQuery.isLoading || departments.length === 0} variant="contained" endIcon={<ArrowForward />} className="button-primary">
            {createAppointment.isPending ? "Đang gửi..." : "Gửi yêu cầu"}
          </Button>
        </div>
        <p className="form-privacy">Thông tin đặt lịch sẽ được gửi an toàn đến hệ thống của Trung tâm Y tế huyện Hương Sơn để nhân viên xác nhận.</p>
      </form>

      <form className="booking-form appointment-lookup-form" onSubmit={lookupAppointment}>
        <div className="booking-form-heading">
          <h2>Tra cứu lịch hẹn</h2>
          <p>Nhập số điện thoại và mã lịch hẹn đã nhận.</p>
        </div>
        <TextField label="Số điện thoại" type="tel" value={lookupPhone} onChange={(event) => setLookupPhone(event.target.value)} required fullWidth />
        <TextField label="Mã lịch hẹn" value={lookupCode} onChange={(event) => setLookupCode(event.target.value)} required fullWidth />
        {lookupQuery.isError && <Alert severity="error">{lookupQuery.error.message}</Alert>}
        {lookupQuery.data && (
          <div className="appointment-lookup-result" role="status" aria-live="polite">
            <div className="appointment-lookup-result-heading">
              <div>
                <span className="appointment-lookup-label">Mã lịch hẹn</span>
                <strong className="appointment-lookup-code">{lookupQuery.data.booking_code}</strong>
              </div>
              <span className={`appointment-lookup-status ${lookupQuery.data.status}`}>
                <i />
                {appointmentStatusLabels[lookupQuery.data.status] || "Không xác định"}
              </span>
            </div>
            <div className="appointment-lookup-details">
              <div>
                <span className="appointment-lookup-label">Chuyên khoa</span>
                <strong>{lookupQuery.data.department_name}</strong>
              </div>
              <div>
                <span className="appointment-lookup-label">Ngày khám</span>
                <strong>{formatAppointmentDate(lookupQuery.data.appointment_date)}</strong>
              </div>
              <div>
                <span className="appointment-lookup-label">Buổi khám</span>
                <strong>{appointmentSessionLabels[lookupQuery.data.session] || "Chưa có thông tin"}</strong>
              </div>
            </div>
            {lookupQuery.data.admin_note && (
              <p className="appointment-lookup-note"><strong>Ghi chú:</strong> {lookupQuery.data.admin_note}</p>
            )}
          </div>
        )}
        {lookupQuery.isFetching && <Skeleton variant="rounded" height={56} aria-label="Đang tải thông tin lịch hẹn" />}
        <Button type="submit" variant="contained" className="button-primary" disabled={lookupQuery.isFetching}>
          {lookupQuery.isFetching ? "Đang tra cứu..." : "Tra cứu lịch hẹn"}
        </Button>
      </form>
    </section>
  );
}
