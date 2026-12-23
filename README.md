# OpenChamber × OpenCode Go — bộ slide HTML

Bộ slide 16:9 (1600 × 900), 20 slide, tiếng Việt, tự chứa trong thư mục này. Chạy hoàn toàn offline trong trình duyệt, không cần cài đặt gì thêm. Có **3 theme**: Obsidian (mặc định), Paper (nền sáng) và Cobalt (xanh navy). Font: **Bricolage Grotesque** (tiêu đề) · **Manrope** (nội dung) · **JetBrains Mono** (label / code), hỗ trợ tiếng Việt đầy đủ.

**Chủ đề:** giới thiệu OpenChamber qua gói OpenCode Go $10/tháng, so sánh trực tiếp với Claude Code — kèm kiến trúc, tính năng (Multi-run, workflow issue → PR, 3 slide riêng cho quản lý session / HTML render / secret cards, Workflows nhiều agent, Scheduled tasks, tùy biến & mở rộng (Extension SDK, theme, agent), 6 use case hằng ngày, permissions), kinh tế học của gói $10, cơ chế quota, bảng so sánh, khuyến nghị chọn/combo, hướng dẫn bắt đầu và các giới hạn cần biết.

> **🔗 Live demo:** [https://manhngodh.github.io/openchamber-opencode-go-slides/](https://manhngodh.github.io/openchamber-opencode-go-slides/)

> Số liệu được chốt ngày **22/12/2026** từ tài liệu công bố của OpenCode, OpenChamber, Anthropic và OpenCode Go models API (riêng phần tùy biến & mở rộng: **23/12/2026**). Giá, danh sách model và hạn mức thay đổi thường xuyên — kiểm tra lại trước khi trình bày.

---

## Xem ngay

Mở trực tiếp `index.html` bằng Chrome / Edge / Firefox / Safari (double-click là chạy), hoặc chạy một server tĩnh:

```bash
cd openchamber-slides
python3 -m http.server 8080
# mở http://localhost:8080
```

Nhấn **F** để vào toàn màn hình. Bấm **→** để bắt đầu.

## Điều khiển

| Phím / thao tác | Chức năng |
| --- | --- |
| `→` `←` `Space` `PageUp` `PageDown` | Slide sau / trước |
| `Home` `End` | Slide đầu / cuối |
| `O` | Tổng quan 20 slide (bấm thumbnail để nhảy) |
| `M` | **Prezi map**: bay ra toàn cảnh, bấm slide để zoom vào; bên trong: `←` `→` bay theo hành trình, `0` toàn cảnh, `Enter`/`Space` focus slide hiện tại, `Esc` thoát |
| `N` | Ghi chú người nói (talking points + thời lượng gợi ý) |
| `D` | Demo runbook của slide 07–12 (prompt mẫu, các bước diễn ra, phương án dự phòng) |
| `T` | Đổi theme: Obsidian → Paper → Cobalt (hoặc bấm nút theme trên thanh điều khiển) |
| `F` | Bật / tắt toàn màn hình |
| `?` | Bảng phím tắt |
| `Esc` | Đóng lớp phủ đang mở |
| Vuốt ngang trên màn hình cảm ứng | Slide sau / trước |

Thanh điều khiển nổi ở dưới tự ẩn sau ~3 giây; di chuyển chuột để hiện lại. Có thể mở thẳng một slide bằng hash: `index.html#7`.

### Theme

- **Obsidian** — nền tối olive, accent lime/coral (mặc định ban đầu).
- **Paper** — nền giấy sáng, tiêu đề mực đậm, card "ink" tối, accent xanh rêu / cam đất. Hợp in ấn, máy chiếu sáng và slide gửi email.
- **Cobalt** — nền xanh navy, accent lime / xanh dương.

Bấm nút theme trên thanh điều khiển hoặc nhấn `T` để xoay vòng. Lựa chọn được lưu trong `localStorage` nên lần mở sau vẫn giữ nguyên. Có thể ép theme bằng URL:

```text
index.html?theme=paper
index.html?theme=cobalt&clean=1#10
```

Ảnh chụp/PDF xuất ra sẽ dùng đúng theme đang chọn.

### Feature preview — bấm vào tính năng để xem demo

Ở **slide 04**, 4 thẻ tính năng (Multi-run & Fusion, Leads & Session Goals, Preview & Walkthrough, GitHub & Remote) là nút bấm được: hover thấy pill **▶ Demo**, bấm vào (hoặc focus + `Enter`) sẽ mở **Feature preview**:

- **Demo tương tác thật, có nhánh What-if** trong iframe cô lập (`sandbox="allow-scripts"`, không mạng, không chạm file):
  - **Multi-run:** What-if **1 / 3 / 5 model** → 1 model thì Fusion bị khoá; 3–5 model có bản để so sánh/Fusion.
  - **Leads & Session Goals:** What-if **Không có Goal** (dừng ở 2/3, còn test fail) vs **Có Session Goal** (tự giao lại, đạt ở lượt 2).
  - **Preview & Walkthrough:** What-if **Mô tả bằng lời** (agent hỏi lại 2 lượt, walkthrough khoá) vs **Chỉ vào UI** (đủ context trong 1 lượt, có walkthrough 3 bước).
  - **GitHub & Remote:** What-if **Có Private Relay** (duyệt PR trên điện thoại) vs **Không pair · desktop** (phải quay lại máy tính để duyệt).
- **Tab** hoặc `←` `→` (khi focus trong khung modal), phím `1`–`4` để đổi nhanh giữa 4 tính năng.
- **Mở slide chi tiết →** nhảy tới slide tương ứng (05 hoặc 06); `Esc`, nút ✕ hoặc bấm nền để đóng. Demo được reset mỗi lần mở.
- Các lớp khác (Prezi map, ghi chú, demo runbook, tổng quan) tự đóng khi mở Feature preview; `T` vẫn đổi theme được.
- Muốn thêm preview cho thẻ khác: thêm `data-preview="<id>"`, `role="button"`, `tabindex="0"` cho thẻ, thêm mục vào `FX` và `<template id="fx-tpl-<id>">` trong `index.html` / `app.js`.

### Prezi map (chế độ bay/zoom)

Bấm nút **kính lúp** trên thanh điều khiển hoặc nhấn **`M`**. Deck sẽ thu nhỏ về **toàn cảnh 20 slide** trên một bản đồ 9000 × 5200, chia thành 5 cụm có nhãn:

1. Mở đầu
2. Làm việc với OpenChamber
3. Tự động hoá, tùy biến & use cases
4. Kinh tế & so sánh
5. Bắt đầu & chốt

- **Bấm một slide** (hoặc `←` `→` / `Space`) để máy quay bay vào slide đó; tiếp tục `←` `→` để bay sang slide kế bên theo hành trình, thay vì chuyển ngang thông thường.
- **`0`** hoặc nút **Toàn cảnh** để thu về bản đồ; **`Esc`** hoặc nút **Thoát** để trở lại chế độ slide.
- Trong map, nút chuyển slide trên thanh điều khiển, phím tắt, số trang, hash URL, theme (`T`) vẫn đồng bộ với deck gốc. Map cũng chạy đủ 3 theme Obsidian / Paper / Cobalt.
- Mẹo trình bày: mở `M` ở đầu phần để khán giả thấy toàn bộ hành trình, rồi bấm slide đầu tiên và dùng `→` để bay theo mạch; quay lại `0` khi muốn nhấn mạnh “chúng ta đang ở đâu”.

### HTML inline

- `inline-demo.html` là bản **inline rút gọn** (Prezi mini-map 6 thẻ, ~16 KB, tự chứa, không cần mạng, dùng biến màu của chat) để nhúng trực tiếp trong OpenChamber qua `openchamber_render` / `Html()` hoặc iframe.
- Deck đầy đủ 20 slide không nhét vừa giới hạn HTML inline của chat (giới hạn ~200.000 ký tự, cộng thêm font và ảnh), nên bản inline chỉ tóm tắt 6 cụm chính; bản đầy đủ vẫn là `index.html`.
- Có thể nhúng deck đầy đủ vào trang web/iframe bằng thẻ `<iframe src="openchamber-slides/index.html">` khi cả hai file được serve cùng domain.

### Demo từng tính năng

Sáu slide 07–12 (Session, HTML render, Secret cards, Workflows, Scheduled tasks, Tùy biến & mở rộng) có nút **“Demo runbook”** ở góc phải (hoặc bấm `D`): hiện chuẩn bị, prompt mẫu kèm nút **Copy prompt**, các bước diễn ra, biến thể và phương án dự phòng. Bản đầy đủ để in/đọc trước khi demo nằm ở [`DEMO.md`](DEMO.md).

### Chế độ sạch để chụp hình / nhúng

```text
index.html?clean=1#1
```

Ẩn thanh điều khiển, thanh tiến độ và các lớp phủ. Dùng khi chụp screenshot, ghi hình hoặc nhúng vào iframe.

## Xuất PDF

Thiết kế đã có sẵn print stylesheet (mỗi slide một trang, giữ nền tối):

1. Mở `index.html` trong Chrome/Edge.
2. `Ctrl/Cmd + P` → **Save as PDF**.
3. Bật **Background graphics**, margins **None**, bỏ header/footer.
4. Nếu cần đúng 16:9, đặt kích thước giấy tùy chỉnh 16 × 9 in (hoặc tỷ lệ tương đương).

Kết quả kiểm tra với Playwright/Chromium: **20 trang**.

## Cấu trúc thư mục

```text
openchamber-slides/
├── index.html              # Nội dung 20 slide + icon sprite + lớp phủ
├── styles.css              # Toàn bộ giao diện, animation, responsive, print
├── app.js                  # Điều hướng, overview, speaker notes, phím tắt, swipe
├── DEMO.md                 # Kịch bản demo chi tiết cho 6 tính năng (copy-paste prompt)
├── inline-demo.html        # Bản HTML inline rút gọn (Prezi mini-map 6 thẻ) để nhúng chat / openchamber_render
├── README.md
└── assets/
    ├── desktop_light.png   # Screenshot OpenChamber Desktop (từ GitHub README)
    ├── chamber-orbits.webp # Artwork OpenChamber (nền cover / closing)
    ├── chamber-layers.webp
    ├── logo-dark.svg
    ├── BricolageGrotesque-latin-var.woff2
    ├── BricolageGrotesque-vietnamese-var.woff2
    ├── Manrope-latin-var.woff2
    ├── Manrope-vietnamese-var.woff2
    ├── JetBrainsMono-latin-var.woff2
    └── JetBrainsMono-vietnamese-var.woff2
```

## Sửa nội dung

- **Slide:** mỗi slide là một `<section class="slide" id="sN" data-title="...">` trong `index.html`. Tiêu đề `data-title` dùng cho overview, tiêu đề tab và thumbnail. Demo của Feature preview nằm trong các `<template id="fx-tpl-...">` ở cuối `index.html` (HTML/CSS/JS tự chứa).
- **Ghi chú người nói:** sửa mảng `NOTES` trong `app.js` (mỗi phần tử gồm `time`, `title`, `points`). Hỗ trợ HTML inline như `<b>`, `<br>`.
- **Theme / màu sắc / font:** theme mặc định (Obsidian) nằm ở `:root` đầu `styles.css`; Paper và Cobalt là các khối `:root[data-theme="paper"]` / `:root[data-theme="cobalt"]` về cuối file. Có thể thêm theme mới bằng cách thêm tên vào mảng `THEMES` trong `app.js` và viết khối CSS tương ứng.
  - `--lime` — OpenCode Go
  - `--coral` — Claude Code / điểm nhấn
  - `--blue` — OpenCode / kiến trúc
  - `--fg`, `--bg`, `--muted` — nền và chữ
- **Tỷ lệ:** canvas cố định 1600 × 900, tự scale vừa mọi màn hình. Nếu đổi kích thước canvas, cập nhật `W`, `H` trong `app.js`.

## Nguồn số liệu

- OpenCode Go docs — kế hoạch, hạn mức 5 giờ / tuần / tháng, Use balance, privacy: <https://opencode.ai/docs/console/go/>
- OpenCode Go models API (đọc 22/12/2026): <https://opencode.ai/inference/go/v1/models> — 29 model trả phí + 3 model free; phân bố hạn mức tháng $15–$200.
- OpenChamber — trang chủ, README, docs: <https://openchamber.dev> · <https://github.com/openchamber/openchamber> · <https://docs.openchamber.dev>
- Agent tools — Agent Control Tool, Agent Pages, Permissions & Safety Net: <https://docs.openchamber.dev/agent-control-tool/> · <https://docs.openchamber.dev/agent-pages/> · <https://docs.openchamber.dev/permissions/>
- Quản lý session — Sessions in Work, Sidebar: <https://docs.openchamber.dev/sessions-in-work/> · <https://docs.openchamber.dev/sidebar/>
- Workflows & Scheduled tasks: <https://docs.openchamber.dev/workflows/> · <https://docs.openchamber.dev/scheduled-tasks/>
- Tùy biến & mở rộng: <https://docs.openchamber.dev/extensions/> · <https://docs.openchamber.dev/sdk/> · <https://docs.openchamber.dev/themes/> · <https://docs.openchamber.dev/sdk/ui/>
- OpenChamber blog — “OpenCode vs Claude Code” (18/12/2026) và “OpenCode Go explained” (17/11/2026): <https://openchamber.dev/blog/opencode-vs-claude-code/>
- Claude pricing (đọc 22/12/2026): <https://claude.com/pricing>

### Ghi chú về độ chính xác

- Hạn mức Go trong slide 14 lấy trực tiếp từ `go.monthly_usage.go` của models API ngày 22/12/2026: 13 model $15, 4 model $20, 1 model $30, 8 model $60, 2 model $100, 1 model $200 (tổng 29 model trả phí).
- Go Plus $40 có hạn mức 2×–4× gói Go tuỳ model (tính từ cùng API).
- Claude Code: các đặc điểm hooks 35 event, LSP plugin, Bash sandbox, auto mode, cloud sessions, Remote Control được lấy từ bài so sánh của OpenChamber (18/12/2026) và tài liệu Anthropic.
- Phần “Multi-run” ở slide 5 là **ví dụ minh hoạ cách hiển thị**, không phải benchmark; diff và kết quả model là số liệu giả lập.
- Ba slide Agent tools (slide 7 Session, slide 8 HTML render, slide 9 Secret cards) dựa trên OpenChamber docs và `packages/web/server/lib/agent-tool/DOCUMENTATION.md`: các tool `openchamber*` mặc định bật khi OpenChamber chạy OpenCode server đi kèm; không có trong VS Code; secret value không đi qua model, chỉ ghi vào file riêng tư và call nhận `{status, file}`; `secret.run` trả output đã che bằng `[secret:NAME]`. Agent Pages gửi link + PIN qua sharing service hoặc Private Relay, hết hạn tối đa 2 ngày làm việc. Ví dụ giao diện trong 3 slide là mockup minh hoạ, không phải screenshot.
- Slide 10 (Workflows) và slide 11 (Scheduled tasks) dựa trên docs OpenChamber: Workflows (tool mặc định tắt, tối đa 8 agent cùng lúc, 200 agent/lần chạy, panel Progress/Result/Script, lưu ở `.openchamber/workflows/`) và Scheduled Tasks (`Run only if`, `Run as goal`, loops `.agents/loops/*.md`, `openchamber_schedule`). Mockup giao diện và kết quả trong slide là ví dụ minh hoạ; tên model OpenCode Go trong demo có thể đổi theo model đang có trong Console.
- Slide 12 (Tùy biến & mở rộng) dựa trên docs OpenChamber: Extensions, Build an extension (SDK), Themes. Extension là folder 3 file (`package.json` manifest + `panel/index.html` + `panel/main.js` IIFE), cài qua Settings → Extensions từ folder/zip/git URL, quyền được duyệt một lần; VS Code không load extension. Đoạn manifest trong slide là ví dụ rút gọn, không phải extension hoàn chỉnh.
- Slide 13 (Use cases) là các kịch bản gợi ý ghép những tính năng ở slide 04–12; prompt chỉ là mẫu, kết quả thực tế phụ thuộc repo, model và cấu hình quyền. Không có số liệu tiết kiệm thời gian nào được cam kết — hãy đo trên workflow của bạn.
- Đây là tài liệu giới thiệu độc lập, không phải tài liệu chính thức của OpenCode hay Anthropic. OpenChamber là dự án độc lập, không liên kết với OpenCode.

## Ghi công

- Font **Bricolage Grotesque** (tiêu đề), **Manrope** (nội dung) và **JetBrains Mono** (label / code) — Google Fonts, giấy phép SIL Open Font License; đã tải bộ subset Latin + Vietnamese vào `assets/` để chạy offline.
- Artwork particle, logo và screenshot được tải từ website / repository OpenChamber.
- OpenChamber và OpenCode phát hành theo giấy phép MIT.
- Claude Code và các nhãn liên quan là thương hiệu của Anthropic.
