"use client";

import { useState } from "react";
import {
  Alert,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { ArrowForward, CheckCircle, ScheduleOutlined } from "@mui/icons-material";

const departments = ["Khám tổng quát", "Tim mạch", "Nhi khoa", "Sản phụ khoa", "Tai mũi họng", "Da liễu"];
const timeSlots = ["07:30", "08:30", "09:30", "10:30", "13:30", "14:30", "15:30"];

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState("");
  const [department, setDepartment] = useState("");
  const [time, setTime] = useState("");

  function submitAppointment(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const patientName = formData.get("fullName")?.toString().trim();
    if (!patientName || !department || !time) return;
    setReference(`AT-${Date.now().toString().slice(-6)}`);
    setSubmitted(true);
    event.currentTarget.reset();
    setDepartment("");
    setTime("");
  }

  return (
    <section className="booking-form-card">
      <div className="booking-form-heading">
        <span className="form-step">01 <span>/ 01</span></span>
        <h2>Thông tin đặt lịch</h2>
        <p>Vui lòng điền thông tin để chúng tôi hỗ trợ bạn tốt hơn.</p>
      </div>
      {submitted && (
        <Alert icon={<CheckCircle />} severity="success" className="booking-success">
          Đã ghi nhận yêu cầu <strong>{reference}</strong>. Nhân viên An Tâm sẽ liên hệ xác nhận lịch hẹn.
        </Alert>
      )}
      <form className="booking-form" onSubmit={submitAppointment}>
        <TextField name="fullName" label="Họ và tên" placeholder="Nguyễn Văn An" required fullWidth />
        <div className="form-two-col">
          <TextField name="phone" label="Số điện thoại" placeholder="090 123 4567" type="tel" required fullWidth slotProps={{ htmlInput: { pattern: "[0-9+() .-]{8,20}" } }} />
          <TextField name="email" label="Email (không bắt buộc)" placeholder="ban@email.com" type="email" fullWidth />
        </div>
        <FormControl fullWidth required>
          <InputLabel id="department-label">Chuyên khoa</InputLabel>
          <Select labelId="department-label" label="Chuyên khoa" value={department} onChange={(event) => setDepartment(event.target.value)}>
            {departments.map((item) => <MenuItem value={item} key={item}>{item}</MenuItem>)}
          </Select>
        </FormControl>
        <div className="form-two-col">
          <TextField name="appointmentDate" label="Ngày khám mong muốn" type="date" required fullWidth slotProps={{ inputLabel: { shrink: true } }} />
          <FormControl fullWidth required>
            <InputLabel id="time-label">Giờ khám</InputLabel>
            <Select labelId="time-label" label="Giờ khám" value={time} onChange={(event) => setTime(event.target.value)}>
              {timeSlots.map((item) => <MenuItem value={item} key={item}>{item}</MenuItem>)}
            </Select>
          </FormControl>
        </div>
        <TextField name="note" label="Ghi chú cho bác sĩ (không bắt buộc)" placeholder="Mô tả ngắn tình trạng hoặc yêu cầu của bạn..." multiline minRows={3} fullWidth />
        <div className="booking-form-foot">
          <p><ScheduleOutlined /> Chúng tôi sẽ gọi xác nhận trong giờ làm việc.</p>
          <Button type="submit" variant="contained" endIcon={<ArrowForward />} className="button-primary">Gửi yêu cầu</Button>
        </div>
        <p className="form-privacy">Bằng việc gửi thông tin, bạn đồng ý để An Tâm liên hệ hỗ trợ đặt lịch. Đây là bản demo giao diện, thông tin không được lưu lên máy chủ.</p>
      </form>
    </section>
  );
}
