export type ConsultRequest = { service: string; note?: string };

const EVENT = "may:consult";

export function requestConsult(detail: ConsultRequest) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail }));
}

/** Form đặt lịch nghe sự kiện này để điền sẵn. Trả về hàm hủy. */
export function onConsult(handler: (detail: ConsultRequest) => void) {
  const listener = (event: Event) =>
    handler((event as CustomEvent<ConsultRequest>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
