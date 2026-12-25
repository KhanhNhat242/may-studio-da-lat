import type { ThemeConfig } from "antd";

// antd cần mã màu thật để tính sắc độ. Giữ khớp với @theme trong app/globals.css.
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: "#1e1e1e",
    colorText: "#1e1e1e",
    colorTextPlaceholder: "#5a5752",
    colorBorder: "#928c83",
    colorError: "#a23a2e",
    colorBgContainer: "#ffffff",
    borderRadius: 0,
    fontFamily: "var(--font-be-vietnam), sans-serif",
    fontSize: 16,
    controlHeight: 52,
    colorLink: "#1e1e1e",
    colorLinkHover: "#8a6a3c",
  },
  components: {
    // Mặc định lịch phình theo controlHeight và tràn khỏi màn hình điện thoại
    DatePicker: {
      controlHeightSM: 32,
      cellWidth: 36,
      cellHeight: 32,
      textHeight: 44,
      withoutTimeCellHeight: 48,
    },
  },
};
