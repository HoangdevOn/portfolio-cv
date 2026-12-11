// Gmail được lưu dạng Base64, giải mã phía client khi cần.
// Không log email ra console.

// Base64 của Gmail website — tính bằng: echo -n '<gmail>' | base64
export const GMAIL_B64 = 'dnVkaW5oaG9hbmdmLndvcmtAZ21haWwuY29t';

export function decodeGmail(): string {
  return atob(GMAIL_B64);
}

/** Tên: tối thiểu 2 ký tự, chỉ chữ và khoảng trắng. Trả về lỗi hoặc null. */
export function validateName(name: string): string | null {
  const value = name.trim();
  if (value.length < 2) {
    return 'Vui lòng nhập họ tên tối thiểu 2 ký tự.';
  }
  if (!/^[A-Za-zÀ-ỹ\s]+$/u.test(value)) {
    return 'Họ tên chỉ gồm chữ và khoảng trắng.';
  }
  return null;
}

/** SĐT: 10 số, đầu 03/05/07/08/09, chỉ số. Trả về lỗi hoặc null. */
export function validatePhone(phone: string): string | null {
  const value = phone.trim();
  if (!/^[0-9]+$/.test(value)) {
    return 'Số điện thoại chỉ gồm chữ số.';
  }
  if (!/^(03|05|07|08|09)[0-9]{8}$/.test(value)) {
    return 'Số điện thoại phải có 10 số và bắt đầu bằng 03, 05, 07, 08 hoặc 09.';
  }
  return null;
}

/** Công ty không bắt buộc — luôn hợp lệ. */
export function validateCompany(_company: string): string | null {
  return null;
}
