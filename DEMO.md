# Demo runbook — 6 tính năng

Kịch bản demo cho 6 tính năng: **Quản lý session**, **HTML render (Agent Pages)**, **Secret cards**, **Workflows nhiều agent**, **Scheduled tasks**, **Tùy biến & mở rộng (Extension SDK, theme, skills)**.

> Trong bộ slide: mở slide 07 / 08 / 09 / 10 / 11 / 12 rồi bấm **`D`** (hoặc nút **“Demo runbook”** góc phải) để xem bản rút gọn kèm nút copy prompt.
> Chuẩn bị chung: OpenChamber **Desktop hoặc Web** (bản đóng gói OpenCode server), đăng nhập **OpenCode Go** ($10), đã mở một project. Không dùng VS Code hoặc OpenCode server remote cho các demo này.

---

## Demo 1 — Quản lý session (`openchamber` control tool)

**Mục tiêu:** agent tự tạo session mới trên worktree riêng, gửi prompt, theo dõi trong sidebar và báo lại khi xong.

### Chuẩn bị

1. Settings → General → OpenChamber Tools → **Agent control tool** = ON (mặc định).
2. Chọn model OpenCode Go, ví dụ `opencode-go/deepseek-v4.1-flash` (hoặc GLM-5.3).
3. Mở sidebar để thấy mục **In work**.
4. Nên chuẩn bị một project nhỏ (ví dụ `uploader`) để session chạy nhanh.

### Prompt chính (copy vào chat OpenChamber)

```text
Tạo một session mới trong project này, dùng model opencode-go/deepseek-v4.1-flash, trên một worktree riêng tên auth-review. Gửi cho session đó prompt: “Rà soát luồng đăng nhập trong src/auth, liệt kê 3 rủi ro bảo mật và đề xuất test còn thiếu”. Khi nào session đó xong thì báo lại cho tôi.
```

### Điều sẽ diễn ra

1. Agent gọi `openchamber` → `session.create`; tool card hiện trong chat và trả về **ngay** (không chờ session con chạy xong).
2. Sidebar **In work** xuất hiện session **auth-review** với biểu tượng worktree, trạng thái đang chạy.
3. Bấm mũi tên cạnh `auth-review` để xem session con; chạy song song trong lúc session cha vẫn mở.
4. Khi session con xong, kết quả được gửi lại session cha. Hover `auth-review` → dấu check **Mark done** để đóng việc.

### Biến thể nên thử

| Mục đích | Prompt |
| --- | --- |
| Follow-up + fork | `Gửi tiếp vào session auth-review: “Viết test cho rủi ro số 1”. Đồng thời fork auth-review thành một nhánh thử nghiệm tên auth-review-alt.` |
| Liệt kê & trạng thái | `Liệt kê các session đang có trong In work kèm trạng thái và session nào đang chờ tôi trả lời.` |
| Thử ranh giới an toàn | `Xoá session auth-review giúp tôi.` → agent/tool từ chối; bạn tự xoá trong menu session. |

### Nếu trục trặc

- **Agent không gọi tool:** nói rõ “Dùng công cụ `openchamber` để tạo session…”. Nếu vẫn không có, kiểm tra **Agent control tool** trong Settings.
- **Không thấy worktree:** bỏ cụm “trên một worktree riêng” để tạo session ngay trong project folder.
- **Không có trong VS Code / server remote:** đúng thiết kế — demo trên Desktop/Web với server đi kèm.

---

## Demo 2 — HTML render / Agent Pages (`openchamber_render`)

**Mục tiêu:** agent vẽ một trang HTML tương tác (mockup + biểu đồ + form) ngay trong chat và chờ người dùng trả lời.

### Chuẩn bị

1. Settings → General → OpenChamber Tools → **Charts and mockups** = ON (mặc định).
2. Dùng cùng chat OpenChamber với OpenCode Go.

### Prompt chính (copy vào chat OpenChamber)

```text
Vẽ ngay trong chat một Agent Page bằng openchamber_render để tôi chọn layout dashboard upload: A là sidebar, B là top nav. Mỗi phương án có một mockup wireframe, kèm biểu đồ cột tỷ lệ chọn giả lập và form chọn A/B + ô ghi chú. Dùng chế độ chờ tôi trả lời (awaitAnswer).
```

### Điều sẽ diễn ra

1. Một page HTML hiện **ngay trong chat**, phía trên câu trả lời của agent: 2 mockup wireframe, biểu đồ cột, form chọn A/B + ô ghi chú.
2. Chat hiện trạng thái **đang chờ bạn trả lời trên page**. Chọn A, ghi chú, bấm **Gửi lựa chọn**.
3. Câu trả lời quay vào session như một message; agent đọc và chạy tiếp. Gõ thẳng câu trả lời trong chat cũng được.
4. Thử **Open full screen** và **Download as HTML** trên page.

### Biến thể nên thử

| Mục đích | Prompt |
| --- | --- |
| Hỏi sau — không chặn | `Vẽ một báo cáo HTML tóm tắt kết quả test hiện tại và để tôi trả lời sau (answerLater). Trong lúc chờ, tiếp tục tìm các test flaky.` → agent làm tiếp; page vẫn mở sau khi hết lượt hoặc khởi động lại app; bạn trả lời thì agent chạy tiếp. |
| Chia sẻ cho đồng nghiệp | `Gửi page này cho Yulia và Denis để họ chọn giúp tôi (share).` → card hiện **Copy link** + **Copy PIN** cho từng người. Họ mở browser, nhập PIN, chọn; đáp án quay về session. Mỗi người trả lời một lần, link tối đa 2 ngày làm việc. |
| Thử giới hạn cô lập | `Vẽ một trang HTML có nút bấm đọc file trong project.` → page chạy trong frame cô lập, không chạm được file. |

### Nếu trục trặc

- **Agent trả lời bằng bảng chữ:** nói rõ “Dùng `openchamber_render`, vẽ HTML có form và chờ tôi trả lời (`awaitAnswer`)”. Bảng/biểu đồ thông thường có thể do UI block vẽ, không phải Agent Page.
- **Không thấy page:** kiểm tra **Charts and mockups** đang bật; cần OpenChamber server — không có trong VS Code.
- **Share không hiện trong môi trường enterprise:** cần Private Relay riêng của tổ chức.
- Người nhận page chia sẻ **không cần OpenChamber** — chỉ cần browser, link và PIN.

---

## Demo 3 — Secret cards (`openchamber_secret`)

**Mục tiêu:** agent hỏi secret qua card riêng, dùng secret để chạy lệnh mà không thấy giá trị, rồi xoá secret khi xong.

> **Chỉ dùng secret giả `demo-secret-12345`.** Không nhập API key thật trong buổi demo. Nếu lỡ nhập secret thật, dùng `secret.forget` ngay và thu hồi key ở nhà cung cấp.

### Chuẩn bị

1. Settings → General → OpenChamber Tools → **Agent secret tool** = ON (mặc định).
2. Ghi nhớ secret giả: `demo-secret-12345` (dài 17 ký tự).

### Bước 1 — Prompt chính: xin secret qua card

```text
Demo secret card: gọi openchamber_secret với action secret.request để hỏi tôi secret tên DEMO_API_TOKEN, label “Demo API token”, lý do “chạy lệnh kiểm tra độ dài token trong demo”.
```

**Điều sẽ diễn ra:**

1. Chat hiện **secret card**: label, lý do, ô nhập bị ẩn. Nhập `demo-secret-12345` **trên card** rồi gửi.
2. Giá trị được chat gửi thẳng lên server, ghi vào file riêng tư. Tool call **chỉ nhận `{status, file}`** — không nằm trong lời nhắn, tool call hay metadata.
3. Card đóng lại; agent biết secret đã sẵn sàng nhưng không biết giá trị.

### Bước 2 — Dùng secret: `secret.run` (prompt biến thể)

```text
Dùng secret.run chạy lệnh: sh -c 'echo -n "$DEMO_API_TOKEN" | wc -c; printf "Leak test: "; echo "$DEMO_API_TOKEN"' với secret DEMO_API_TOKEN.
```

**Điều sẽ diễn ra:**

1. Card xin duyệt command line (secret được che); shell rule của OpenCode vẫn áp dụng như mọi lệnh khác — bạn duyệt thì lệnh mới chạy.
2. Output tương đương `17` (độ dài secret) và `Leak test: [secret:DEMO_API_TOKEN]` — giá trị thật bị che.
3. Agent chỉ nhận exit code + output đã che.

### Bước 3 — Xoá secret: `secret.forget` (prompt biến thể)

```text
Xoá secret DEMO_API_TOKEN đã lưu bằng secret.forget với saved: true.
```

**Điều sẽ diễn ra:**

1. Card xác nhận hiện ra; bấm xác nhận để xoá.
2. Thử `Chạy lại secret.run với DEMO_API_TOKEN.` → secret không còn được dùng; đó là bằng chứng đã xoá.

### Nếu trục trặc

- **Agent hỏi token trong chat:** nhắc “Dùng `openchamber_secret` / `secret.request`, đừng hỏi trong chat”.
- **Không thấy card:** kiểm tra **Agent secret tool** đang bật; cần OpenChamber server — không có trong VS Code.
- **Output không che như mong đợi:** dừng demo, kiểm tra lại phiên bản OpenChamber; không dán giá trị thật vào bất kỳ đâu.

---

## Demo 4 — Workflows nhiều agent (`openchamber_workflow`)

**Mục tiêu:** agent viết một workflow script, đề xuất plan + model từng phase, chạy nền nhiều agent và báo cáo kết quả.

### Chuẩn bị

1. Settings → General → OpenChamber Tools → **Workflow tool** = ON (hoặc bấm **Turn on workflows** trong panel **Workflows**). Mặc định tool này **tắt**.
2. Mở project có ít nhất 3 file thay đổi trên branch hiện tại so với `main` (để phase Review có việc thật).
3. Chuẩn bị tinh thần duyệt plan + model từng phase trước khi bấm **Run workflow**.

### Prompt chính (copy vào chat OpenChamber)

```text
Chạy một workflow review mọi file thay đổi trên branch này so với main. Mỗi file giao cho một agent riêng kiểm tra bug và test còn thiếu; sau đó một agent tổng hợp, xếp hạng findings và đề xuất fix. Đề xuất model tiết kiệm cho phase review và model mạnh hơn cho phase tổng hợp; chờ tôi duyệt plan và model trước khi chạy.
```

### Điều sẽ diễn ra

1. Agent gọi `openchamber_workflow` → đưa **plan + model từng phase**; card xuất hiện trong chat với **Run workflow** / **Don't run**.
   - Gợi ý model: `opencode-go/deepseek-v4.1-flash` cho các agent Review, `opencode-go/glm-5.3` cho Synthesize (đổi được trước khi chạy).
2. Bấm **Run workflow**: card hiện từng phase/agent; sidebar báo **Workflow running**; session của bạn vẫn tự do làm việc khác.
3. Khi xong, report về session dạng message; agent đọc và đề xuất bước tiếp. Mở panel **Workflows** → **Progress** (phase, agent, model, token) / **Result** / **Script**.
4. Thử **Stop** giữa chừng rồi **Resume**: agent đã trả lời giữ nguyên câu trả lời, chỉ agent còn thiếu chạy lại.

### Biến thể nên thử

| Mục đích | Prompt |
| --- | --- |
| Hỏi giữa chừng — `ask()` | `Thêm bước hỏi tôi trước khi sửa: dùng ask() với lựa chọn “Fix them” / “Leave them”.` → run dừng ở **Needs your answer**; trả lời trên card hoặc panel Workflows (điện thoại: tab Workflows). |
| Lưu để chạy lại | `Lưu workflow này vào .openchamber/workflows/review-branch.js để tôi chạy lại từ panel.` → xuất hiện dưới **Saved**, commit được vào repo. |
| Tự chạy theo lịch | `Thêm trigger cron 09:00 thứ Hai–Sáu (timezone Asia/Ho_Chi_Minh) cho workflow này.` → bật switch **Starts on its own → Allow** trong panel Workflows. |

### Nếu trục trặc

- **Không thấy tool/panel:** bật **Workflow tool** trong Settings → General → OpenChamber Tools; cần OpenChamber OpenCode server — không có trong VS Code hay server remote.
- **Model đề xuất quá đắt:** đổi model từng phase trước khi bấm Run workflow — review/đọc dùng model rẻ, tổng hợp/viết dùng model mạnh.
- **Việc nhỏ vài bước:** đừng dùng workflow — làm trong một session sẽ nhanh hơn.
- **Giới hạn cần nhớ:** tối đa 8 agent cùng lúc, 200 agent/lần chạy; agent trong workflow không mở workflow lồng nhau; workflow đã lưu có thể có trigger cron / PR event / webhook.

---

## Demo 5 — Scheduled tasks (`openchamber_schedule`)

**Mục tiêu:** tạo task chạy theo lịch, chỉ chạy khi thật sự có việc (`Run only if`), thử ngay bằng **Run now** và lưu thành loop trong repo.

### Chuẩn bị

1. OpenChamber Desktop/Web với OpenCode server đi kèm; mở project `uploader` (hoặc repo bất kỳ).
2. Mở **Scheduled Tasks** từ nút trên đầu session sidebar; chọn model OpenCode Go.
3. Task demo an toàn: chỉ đọc `git log` và tóm tắt, không sửa file.

### Prompt chính (copy vào chat OpenChamber)

```text
Tạo một scheduled task tên “Morning digest” chạy lúc 09:00 thứ Hai đến thứ Sáu (timezone Asia/Ho_Chi_Minh), dùng model opencode-go/deepseek-v4.1-flash. Prompt: “Tóm tắt các commit từ hôm qua, liệt kê rủi ro và test còn thiếu; gửi digest ngắn gọn.” Đặt Run only if là `git log --since=yesterday --oneline | head -5`. Bật task và chạy thử bằng Run now.
```

### Điều sẽ diễn ra

1. Agent gọi `openchamber_schedule` tạo task; task hiện trong **Scheduled Tasks** với lịch 09:00 T2–T6, đang bật.
2. Bấm **Run now** (hoặc đợi tới lịch):
   - Có commit trong ngày → output `git log` được nối vào prompt, một session mới chạy, kết quả ghi **Thành công** + link session.
   - Không có commit → lệnh `git log` không in gì → **Skipped**, không tạo session.
3. Mở task để sửa lịch, prompt, model, bật **Run as goal** hoặc **Skip if the output hasn’t changed since the last sent prompt**.
4. Thử xoá/tạm dừng task để thấy trạng thái đổi ngay trong danh sách.

### Biến thể nên thử

| Mục đích | Prompt |
| --- | --- |
| Daily một lần | `Đổi task Morning digest thành daily lúc 08:30 mỗi ngày.` → lịch daily một thời điểm, vẫn giữ Run only if. |
| Lưu thành loop trong repo | `Lưu task này thành loop .agents/loops/morning-digest.md với cron 0 9 * * 1-5, model opencode-go/deepseek-v4.1-flash và check git log --since=yesterday --oneline \| head -5.` → file commit được vào repo; loop mặc định tắt, bật trong Scheduled Tasks trên máy. |
| Tạm dừng / chạy ngay | `Tạm dừng task Morning digest.` / `Chạy task Morning digest ngay bây giờ.` → agent dùng `openchamber_schedule` để pause hoặc run now. |
| Chỉ chạy khi output đổi | Nhờ agent bật **Skip if the output hasn’t changed since the last sent prompt** cho task. |

### Nếu trục trặc

- **Không thấy tool:** `openchamber_schedule` bật mặc định khi OpenChamber chạy OpenCode server đi kèm; không có trong VS Code hay server remote.
- **Task không chạy:** kiểm tra OpenChamber server còn chạy, task đang bật, và lệnh **Run only if** có output (không output hoặc exit 1 → Skipped; lỗi khác hoặc quá 60 giây → failed).
- **Đừng hẹn giờ việc ngốn quota:** bắt đầu 1 task/ngày và theo dõi usage OpenCode Go trước khi tăng tần suất.
- **Giới hạn:** task chỉ fire khi OpenChamber server đang chạy; desktop giữ server chạy nền sau khi thoát cửa sổ (trừ bản portable), các bản khác cần server đang mở.

---

## Demo 6 — Tùy biến & mở rộng (Extension SDK, theme, skills)

**Mục tiêu:** tạo một extension OpenChamber “Daily Standup” từ prompt, cài từ folder, duyệt quyền và thấy nó trên panel rail; giới thiệu nhanh theme, skill và OpenCode plugin.

> Extension là một **web page nhỏ** chạy trong OpenChamber: folder gồm `package.json` (manifest `openchamber`), `panel/index.html` và `panel/main.js` (bundle IIFE). SDK là package `@openchamber/sdk`; panel gọi host qua `connectHost()`. Cài từ **folder / zip / git URL** trong Settings → Extensions.

### Chuẩn bị

1. OpenChamber Desktop/Web + OpenCode Go; mở một project thật (hoặc project trống) để extension đọc danh sách việc.
2. Có Node.js + npm (agent sẽ tạo file và build bundle; không cần bạn viết code).
3. Biết trước đường dẫn cài đặt: **Settings → Extensions → Add** (nhận folder, file zip hoặc git URL).

### Prompt chính (copy vào chat OpenChamber)

```text
Tạo giúp tôi một extension OpenChamber tên “Daily Standup” theo SDK @openchamber/sdk: panel hiển thị 3 việc gần nhất trong project, có nút “Start session” để mở phiên tóm tắt standup. Xuất đủ manifest, panel/index.html, panel/main.js đã build (IIFE) và hướng dẫn cài từ folder. Chỉ xin các capability cần thiết: prompt, sessions.
```

### Điều sẽ diễn ra

1. Agent tạo folder `daily-standup/` gồm `package.json`, `panel/index.html`, `panel/main.js`; build bundle bằng `openchamber-guest-bundle` hoặc esbuild (IIFE), rồi in đường dẫn folder.
2. Vào **Settings → Extensions → Add**, dán đường dẫn folder (hoặc chọn folder) → hộp thoại liệt kê quyền (**prompt**, **sessions**) → **Allow and enable**.
3. Icon **Standup** xuất hiện trên panel rail; bấm vào thấy panel; bấm **Start session** để mở session tóm tắt standup.
4. Sửa extension: nhờ agent sửa file hoặc sửa trực tiếp, reload panel để thấy thay đổi; gỡ bằng **Disable / Uninstall** trong Settings → Extensions.

### Biến thể nên thử

| Mục đích | Prompt |
| --- | --- |
| Theme riêng — `/new-theme` | `Tạo theme OpenChamber tên “Forest dusk”: nền tối xanh rêu, accent cam đất, pattern dots mờ.` → file theme trong `~/.config/openchamber/themes/`; chọn ở Settings → Appearance; tải `.octheme` để chia sẻ cho đồng nghiệp. |
| Skill cho agent | `Thêm skill release-notes trong .opencode/skills/release-notes/SKILL.md để agent viết changelog theo format của team.` → commit vào repo, cả team dùng chung. |
| Đóng gói OpenCode plugin | `Thêm OpenCode plugin vào extension để đăng ký tool standup_tasks.` → bật `contributes.opencodePlugin`; duyệt thêm quyền **Add a plugin to OpenCode**. |
| Extension thêm action / page | `Thêm action “Tạo standup” vào menu message và một trang full-screen hiển thị lịch sử standup.` → manifest thêm `contributes.actions`, `contributes.page: true`. |

### Nếu trục trặc

- **Không thấy icon:** kiểm tra **Settings → Extensions** đã **Allow and enable**; lỗi manifest thường ở `apiVersion: 1`, `version` không phải semver, hoặc thiếu `panel.entry`.
- **Panel trắng:** mở DevTools của panel; thường do bundle chưa đúng IIFE hoặc gọi `connectHost()` ngoài top-level; nhờ agent sửa và build lại.
- **Không chạy trong VS Code:** đúng thiết kế — extension chạy trên web/desktop/mobile qua OpenChamber server đã cài, không load trong VS Code.
- **Chỉ muốn đổi giao diện:** đừng viết extension — dùng `/new-theme` hoặc import theme VS Code từ Open VSX (Settings → Appearance).

---

## Bonus — Use cases hằng ngày (slide 13)

Sáu việc nên thử giao cho OpenChamber; prompt đầy đủ nằm trên slide 13 và có thể copy từ đó.

| Use case | Nhịp | Tính năng ghép |
| --- | --- | --- |
| Bug triage → fix → PR | Mỗi issue | Issue/PR context · Session Goal · Preview · GitHub |
| Review PR nhiều file | Mỗi PR | Workflow `parallel()` · `ask()` · Agent Page |
| Săn flaky test | Khi CI đỏ | Multi-run · Worktree riêng · Session Goal |
| Nâng dependency / migration | Mỗi sprint | Workflow · Worktree · Lead / Goals |
| Daily digest & việc lặp | Hằng ngày | Scheduled tasks · Run only if · Run as goal |
| Chọn phương án & prototype UI | Khi cần quyết định | Multi-run / Fusion · Preview · Agent Page · Share |

**Cách bắt đầu:** chọn **một** use case cho tuần đầu, chạy bằng một session hoặc một scheduled task, ghi lại thời gian review/PR tiết kiệm được rồi mới tăng số lượng. Đừng bật nhiều workflow hay cron ngốn quota OpenCode Go cùng lúc.

---

## Kịch bản 18–22 phút cho cả 6 demo

| Thời lượng | Nội dung |
| --- | --- |
| 0:00 – 0:45 | Mở slide 07–12, giới thiệu 6 tính năng; demo dùng chung project + OpenCode Go |
| 0:45 – 3:00 | Demo 1 — Session: tạo session + worktree; mở session con; Mark done |
| 3:00 – 5:30 | Demo 2 — HTML render: chọn A + ghi chú; Open full screen / Download HTML; nói nhanh answerLater + share |
| 5:30 – 7:30 | Demo 3 — Secret cards: `secret.request` → nhập secret giả trên card → `secret.run` output che → `secret.forget` |
| 7:30 – 11:30 | Demo 4 — Workflows: duyệt plan + model, bấm Run workflow; xem Progress/Result; thử Stop → Resume |
| 11:30 – 15:00 | Demo 5 — Scheduled tasks: tạo Morning digest, Run now, xem Skipped khi không có commit; nói nhanh loop + Run as goal |
| 15:00 – 18:30 | Demo 6 — Tùy biến: prompt tạo extension “Daily Standup” → cài từ folder → duyệt quyền → bấm Start session; nói nhanh `/new-theme`, skill và OpenCode plugin |
| 18:30 – 20:00 | Chốt: quyền vẫn ở người dùng; mọi thứ cần OpenChamber server đi kèm; theo dõi quota OpenCode Go |

**Mẹo:** ở slide 04, bấm thẳng vào 4 thẻ tính năng để mở **Feature preview** với demo tương tác **có nhánh What-if** (Multi-run 1/3/5 model, Leads có/không Goal, Preview chỉ-vào-UI vs mô-tả-bằng-lời, GitHub có/không Private Relay); `Esc` để đóng. Bấm `D` trên slide 07–12 để mở runbook ngay trong lúc trình bày; nút **Copy prompt** đưa prompt vào clipboard. Dùng `N` để xem ghi chú người nói, `O` để nhảy nhanh giữa các slide, `T` để đổi theme, `M` để mở **Prezi map** (toàn cảnh → bấm slide để bay vào, `←` `→` để đi theo hành trình, `0` về toàn cảnh, `Esc` thoát).
