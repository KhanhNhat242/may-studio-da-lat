export type Review = {
  author: string;
  text: string;
  /** Link tới đánh giá gốc, bắt buộc để xác thực (F11) */
  sourceUrl: string;
  sourceName: string;
};

// Chỉ thêm đánh giá có nguồn xác thực. Danh sách trống thì cả phần review không hiển thị.
export const reviews: Review[] = [];
