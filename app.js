/* OpenChamber × OpenCode Go — deck controller */
(() => {
  "use strict";

  const W = 1600;
  const H = 900;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, "0");

  const NOTES = [
    {
      time: "1 phút",
      title: "Mở đầu: $10 một tháng, một control room cho cả đội agent",
      points: [
        "Hôm nay tôi giới thiệu một cách làm việc với AI coding agent: <b>OpenChamber + OpenCode Go</b>, $10/tháng.",
        "Điểm nhấn: workspace mã nguồn mở, đa model, nhiều agent song song — so sánh thẳng với <b>Claude Code</b>.",
        "Toàn bộ số liệu được chốt ngày <b>22/12/2026</b>; nguồn ghi ở chân mỗi slide và slide cuối.",
        "Định vị: không nói Claude Code kém. Đây là một trade-off khác: chiều rộng, đa model, chi phí thấp."
      ]
    },
    {
      time: "2 phút",
      title: "Claude Code giỏi, nhưng cuộc chơi rộng hơn một model",
      points: [
        "Claude Code rất mạnh: agent + model + harness trong một gói, từ <b>$20/tháng</b> (Pro).",
        "Cái mất khi chọn Claude Code: đóng, chỉ model Claude, usage không công bố bằng USD.",
        "OpenChamber + Go đổi lại: workspace MIT, 29 model, <b>$10/tháng</b>, quota USD minh bạch. Cái mất: không có Opus/Sonnet, harness ít tính năng hơn.",
        "Chốt: không cần chọn phe — hai công cụ có thể dùng cùng nhau."
      ]
    },
    {
      time: "2 phút",
      title: "Kiến trúc: Workspace → Agent runtime → Model subscription",
      points: [
        "Ba lớp: <b>OpenChamber</b> (nơi làm việc) → <b>OpenCode</b> (runtime chạy agent) → <b>OpenCode Go</b> (một nguồn model).",
        "OpenChamber và OpenCode đều <b>MIT</b>. Go là tuỳ chọn: bỏ Go vẫn cắm được Claude Agent, ChatGPT/Copilot, Google AI Ultra hoặc model local.",
        "OpenChamber desktop đóng gói sẵn OpenCode — không cần cài riêng, đây là đường bắt đầu nhanh nhất.",
        "Nhấn mạnh: Go không khoá bạn vào OpenCode; các client khác như Claude Code, Codex, Hermes, Pi cũng gọi được Go API."
      ]
    },
    {
      time: "2 phút",
      title: "OpenChamber: phòng điều khiển cho coding agent",
      points: [
        "OpenChamber không phải chat wrapper. Nó quản lý session, agent, chi phí, MCP, review và ship.",
        "Bốn nhóm năng lực: <b>Multi-run & Fusion</b>; <b>Leads & Session Goals</b>; <b>Preview & Walkthrough</b>; <b>GitHub & Remote</b>.",
        "13.9k sao GitHub, MIT, bản 2.11.1 ngày 20/12/2026.",
        "Screenshot thật từ README: panel trái là các session đang chạy; panel phải là context, usage, MCP."
      ]
    },
    {
      time: "2 phút",
      title: "Multi-run: một task, năm model, năm worktree",
      points: [
        "Cùng một prompt, tối đa <b>5 model</b>, mỗi model một session/worktree — nhánh chính không bị trộn.",
        "Ví dụ minh hoạ (không phải benchmark): 4 model pass, 1 timeout; bạn chọn DeepSeek V4.1 Flash hoặc để <b>Fusion</b> trộn phần mạnh nhất.",
        "Giá trị lớn nhất khi demo: so sánh diff thực tế giữa các model, không tin vào lời quảng cáo.",
        "Đây cũng là cách dùng quota Go thông minh: model rẻ chạy song song, model mạnh làm việc khó."
      ]
    },
    {
      time: "2 phút",
      title: "Từ issue đến pull request, không rời workspace",
      points: [
        "Vòng lặp: <b>Issue/PR → Lead → Session Goal → Preview → Walkthrough/PR</b>.",
        "Preview rất trực quan: chỉ vào element để gửi screenshot, styles, vị trí và lỗi browser cho agent.",
        "Ngoài ra còn: scheduled tasks (chạy khi đóng app), panel usage đa nhà cung cấp, mobile + Private Relay mã hoá đầu-cuối.",
        "Thông điệp: OpenChamber bao trọn vòng lặp công việc, không chỉ mỗi bước viết code."
      ]
    },
    {
      time: "2 phút",
      title: "Session: agent tự mở việc, bạn giữ nhịp",
      points: [
        "Control tool <b>openchamber</b> cho phép agent tự quản lý session: tạo mới, gửi tiếp, fork, mở worktree riêng — thậm chí tạo session trên máy khác nếu bật “Agents can use this machine”.",
        "Ví dụ trên slide: bạn yêu cầu tạo session review auth flow trên worktree riêng với DeepSeek V4.1 Flash; agent gọi <code>session.create</code>, session xuất hiện ngay trong <b>In work</b> và sẽ báo lại khi xong.",
        "<b>Sessions in Work</b> gom việc chưa xong: agent tự đặt tên task; subagent, review, fork nằm dưới session cha; bạn Mark done khi xong, hoặc để Jev gợi ý “This work looks done”.",
        "Ranh giới: control tool <b>không xoá được</b> session/worktree, không chạy lệnh hay URL tuỳ ý; worktree chỉ tạo khi được yêu cầu. Cần OpenChamber OpenCode server — không có trong VS Code hay server remote.",
        "Quyền: Ask every time · Safety net (Jev) · Accept everything — đổi bằng shield trên composer.",
        "<b>Demo:</b> bấm <b>D</b> (hoặc nút “Demo runbook” góc phải) để mở prompt mẫu, các bước diễn ra và phương án dự phòng."
      ]
    },
    {
      time: "2 phút",
      title: "HTML render: câu trả lời là một trang HTML tương tác",
      points: [
        "<code>openchamber_render</code> vẽ <b>Agent Page</b> tự chứa ngay trong chat: chart, bảng, diagram, UI mockup hoặc form. Page chạy trong frame cô lập, không chạm được file.",
        "Ví dụ trên slide: agent hỏi bạn chọn layout dashboard A/B, kèm biểu đồ vote và ô ghi chú; bạn bấm Gửi lựa chọn — câu trả lời vào session như một message.",
        "Ba chế độ: <b>awaitAnswer</b> (agent chờ), <b>answerLater</b> (agent làm tiếp, page vẫn mở sau khi hết lượt hoặc restart), <b>share</b> (mỗi người một link + PIN, trả lời một lần, tối đa 2 ngày làm việc, người nhận không cần OpenChamber).",
        "Trả lời bằng chữ trong chat cũng được; page có <b>Open full screen</b> và <b>Download as HTML</b>. Cần OpenChamber server, không có trong VS Code; enterprise chỉ share qua relay riêng.",
        "Tắt trong Settings → General → OpenChamber Tools → “Charts and mockups”.",
        "<b>Demo:</b> bấm <b>D</b> để mở prompt vẽ Agent Page, 2 biến thể answerLater / share và cách xử lý nếu agent không vẽ."
      ]
    },
    {
      time: "2 phút",
      title: "Secret cards: đưa key cho agent, không dán vào chat",
      points: [
        "<code>openchamber_secret</code> có 3 hành động: <code>secret.request</code>, <code>secret.run</code>, <code>secret.forget</code>.",
        "<b>secret.request</b>: card riêng để bạn nhập secret (label, reason, placeholder). Giá trị được chat gửi thẳng lên server, ghi vào file riêng tư; tool call chỉ nhận <code>{status, file}</code> — không qua model, không vào lịch sử chat hay metadata.",
        "<b>secret.run</b>: shell rule của OpenCode vẫn áp dụng; card hiện đúng command line; secret được tiêm qua biến môi trường; output bị che bằng <code>[secret:NAME]</code>.",
        "<b>secret.forget</b>: xoá secret đã lưu; <code>saved: true</code> hỏi xác nhận trên card. Model không bao giờ thấy giá trị.",
        "Mặc định bật; cần OpenChamber server; tắt trong Settings → General → OpenChamber Tools.",
        "<b>Demo:</b> bấm <b>D</b> để mở chuỗi 3 prompt request → run → forget với secret giả <code>demo-secret-12345</code>."
      ]
    },
    {
      time: "2.5 phút",
      title: "Workflows: một script, cả đội agent chạy nền",
      points: [
        "Workflow là script JavaScript điều phối nhiều agent: <code>phase()</code>, <code>agent()</code>, <code>parallel()</code> / <code>pipeline()</code>; <code>step()</code> giữ kết quả, <code>ask()</code> dừng chờ bạn trả lời.",
        "Phù hợp việc có nhiều phần giống nhau: review từng file, audit module, migration nhiều file, pipeline có bước hỏi. Việc nhỏ vài bước thì làm trong một session cho nhanh.",
        "Agent đề xuất plan + model từng phase; bấm <b>Run workflow</b> để bắt đầu. <b>Start runs without my approval</b> có No / For leads / Always — chỉ bỏ click xác nhận, không bỏ giới hạn.",
        "Theo dõi trong panel Workflows: <b>Progress</b> (phase, agent, model, token), <b>Result</b>, <b>Script</b>; <b>Stop / Resume</b> giữ câu trả lời đã có; chạy nền và báo lại session khi xong.",
        "Giới hạn: 8 agent cùng lúc, 200 agent/lần chạy; không lồng workflow; mặc định tắt Workflow tool; cần OpenChamber server, không có VS Code/remote. Lưu ở <code>.openchamber/workflows/</code>; có trigger cron, PR event, webhook.",
        "<b>Demo:</b> bấm <b>D</b> để mở prompt review từng file trên branch, cùng biến thể <code>ask()</code>, lưu workflow và gắn trigger."
      ]
    },
    {
      time: "2 phút",
      title: "Scheduled tasks: hẹn giờ để agent tự chạy",
      points: [
        "Một scheduled task gửi prompt vào session mới theo lịch: daily, weekly, one-time hoặc cron; prompt có thể là slash command như <code>/review</code>; chọn provider, model, agent.",
        "<b>Run as goal</b> để agent theo đuổi đến khi xong. <b>Run only if</b> là shell command chạy trước mỗi lần: exit 0 + output → chạy (output nối vào prompt); không output hoặc exit 1 → <b>Skipped</b>; lỗi khác hoặc quá 60 giây → failed.",
        "<b>Loops</b>: task dạng markdown <code>.agents/loops/*.md</code> hoặc <code>~/.agents/loops/*.md</code> — cron, model, check, enabled (mặc định tắt); commit được vào repo.",
        "<code>openchamber_schedule</code> cho agent tạo, sửa, chạy, pause hoặc xoá task; <b>Run now</b> để thử ngay; kết quả lưu lần chạy gần nhất + link session.",
        "Chỉ fire khi OpenChamber server đang chạy; cần server đi kèm — không có trong VS Code/remote server. Cẩn thận quota OpenCode Go: bắt đầu 1 task/ngày.",
        "<b>Demo:</b> bấm <b>D</b> để mở prompt tạo task Morning digest 09:00 T2–T6 với Run only if bằng <code>git log</code>, cùng biến thể daily, loop và pause."
      ]
    },
    {
      time: "2 phút",
      title: "Tùy biến OpenChamber: extension, theme, agent",
      points: [
        "Extension là một web page nhỏ trên panel rail: folder gồm <code>package.json</code> (manifest <code>openchamber</code>), <code>panel/index.html</code> và <code>panel/main.js</code> (IIFE đã build). SDK <code>@openchamber/sdk</code>; host API qua <code>connectHost()</code>.",
        "Một extension có thể thêm panel rail, trang full-screen, action trong menu, slash command, file editor, Work Status section, provider logo, git host / tracker / usage provider — hoặc đóng gói kèm OpenCode plugin và skills.",
        "Cài từ folder / zip / git URL (https hoặc SSH) trong Settings → Extensions; hộp thoại liệt kê quyền (<code>prompt</code>, <code>sessions</code>, <code>files</code>, <code>model</code>, <code>network</code>…) và duyệt một lần. VS Code không load extension; web/desktop/mobile dùng server đã cài.",
        "Theme: <code>/new-theme</code> trong chat hoặc file <code>.octheme</code>; import theme VS Code từ Open VSX; background / pattern / corners / parts / fonts, states theo activity và daypart.",
        "Lớp agent: skills, custom agents, commands, MCP, OpenCode plugin trong <code>.opencode/</code> + <code>AGENTS.md</code>; workflow <code>.openchamber/workflows/</code> và loop <code>.agents/loops/</code> đóng gói vào repo cho cả team.",
        "<b>Demo:</b> bấm <b>D</b> để mở prompt tạo extension “Daily Standup”, cùng biến thể theme, skill và OpenCode plugin."
      ]
    },
    {
      time: "2 phút",
      title: "Use cases: 6 việc hằng ngày nên giao cho OpenChamber",
      points: [
        "Điểm chung: mỗi use case ghép vài tính năng đã thấy — Session/Goal cho một việc, Multi-run khi cần so sánh, Workflow khi nhiều phần giống nhau, Scheduled task khi việc lặp theo lịch.",
        "Bug triage → fix → PR: Issue/PR context + Session Goal + Preview + GitHub; prompt yêu cầu viết test fail trước rồi sửa, chỉ hỏi khi cần đổi API.",
        "Review PR nhiều file & săn flaky test: workflow <code>parallel()</code> cho từng file, <code>ask()</code> trước khi sửa; hoặc Multi-run 2 model trên worktree riêng rồi so sánh diff.",
        "Nâng dependency / migration: chia theo module, mỗi module một agent trong worktree riêng, chạy test từng phần, tổng hợp breaking changes.",
        "Daily digest & việc lặp: scheduled task 09:00 với Run only if để không tốn quota ngày không có việc. Chọn phương án UI: Multi-run + Preview + Agent Page + Share link + PIN.",
        "Nhấn mạnh: prompt chỉ là ví dụ, sửa theo repo và quy trình của bạn. Bắt đầu 1 use case trong 1 tuần, đo thời gian review/PR tiết kiệm được rồi mới nhân rộng."
      ]
    },
    {
      time: "2.5 phút",
      title: "OpenCode Go $10: từ $15 đến $200 usage",
      points: [
        "Nguồn: <b>models API hôm nay 22/12/2026</b> — 29 model trả phí + 3 model free.",
        "Hạn mức tháng từ <b>$15 đến $200</b>: 11/29 model cho $60–$200 usage; 18 model còn lại $15–$30.",
        "Ví dụ nổi bật: GLM-5.3 $200 usage cho $10 (×20); DeepSeek V4.1 Flash 1214 và Hy4 flash $100; Claude Haiku 5.5, Kimi K3, Grok 4.7 $15.",
        "Go Plus $40: hạn mức 2×–4×. Trả 12 tháng: $108 → $9/tháng. Giá chưa gồm thuế.",
        "Cảnh báo: danh sách model và hạn mức thay đổi thường xuyên — kiểm tra Console trước khi chốt ngân sách."
      ]
    },
    {
      time: "2 phút",
      title: "Quota: 5 giờ · tuần · tháng",
      points: [
        "Ba cửa sổ: <b>5 giờ = 20%</b>, <b>tuần = 50%</b> (reset thứ Hai 00:00 UTC), <b>tháng = 100%</b> theo chu kỳ thanh toán.",
        "Mọi model trả phí dùng chung một allowance; đổi model không mở thêm quota.",
        "Ví dụ DeepSeek V4.1 Flash 1214: $100/tháng → $20/5h → $50/tuần → $100/tháng.",
        "Chạm trần: dùng model miễn phí, bật Use balance (trả theo token), hoặc nâng Go Plus $40.",
        "Nhấn mạnh: 5h × 2,5 = tuần; làm nặng liên tục dễ chạm trần tuần trước khi chạm trần tháng."
      ]
    },
    {
      time: "2.5 phút",
      title: "So sánh trực tiếp với Claude Code",
      points: [
        "Bảng 8 tiêu chí; nguồn OpenChamber blog 18/12/2026, claude.com/pricing, Go docs & models API.",
        "<b>Claude Code hơn:</b> hooks 35 event, LSP plugin, Bash sandbox, auto mode, cloud sessions, Remote Control.",
        "<b>OpenChamber + Go hơn:</b> giá $10, 29 model, MIT, usage minh bạch bằng USD, Multi-run 5 model, mobile/remote.",
        "Lưu ý: Claude plan dùng được trong OpenChamber qua <b>Claude Agent</b> (Claude Code CLI ≥ 2.1.248). Dùng trong tổ chức thì đọc kỹ điều khoản Anthropic.",
        "Go không có Opus/Sonnet — chỉ Claude Haiku 5.5. Đừng bán quá lời: Claude Code vẫn nhỉnh hơn về harness."
      ]
    },
    {
      time: "2 phút",
      title: "Chọn theo công việc — combo thực dụng",
      points: [
        "Claude Code cho chiều sâu và hệ sinh thái harness; OpenChamber + Go cho chiều rộng, ngân sách và đa model.",
        "<b>Combo:</b> Claude plan (Opus/Sonnet) cho plan & việc khó; OpenChamber điều phối; Go cho execution, Multi-run, review.",
        "Trade-off của Go: trần tuần, thiếu Opus/Sonnet, harness ít hơn. Trade-off của Claude Code: chi phí gấp đôi, khoá model, đóng.",
        "Đây là khuyến nghị thực dụng, không phải tuyên bố “cái này thay thế cái kia”."
      ]
    },
    {
      time: "1.5 phút",
      title: "Bắt đầu trong 10 phút",
      points: [
        "Ba bước: cài OpenChamber → bật Go $10 và /connect → chạy thử Multi-run với 2 model.",
        "Desktop bundle OpenCode; CLI cần Node.js 24.14+. Web mặc định chỉ nghe localhost.",
        "DeepSeek V4.1 Flash 1214 cần bật <b>Global</b> trong Settings › Privacy.",
        "Mẹo demo: 1 bug fix, 2 model (DeepSeek V4.1 Flash + GLM-5.3), Preview, Fusion. Bắt đầu nhỏ: 1 task · 2 model · 1 tuần."
      ]
    },
    {
      time: "1.5 phút",
      title: "Điểm mạnh thật, giới hạn cũng thật",
      points: [
        "Quota: không unlimited. Bật Use balance / Extra Usage dễ phát sinh thêm chi phí — theo dõi usage thường xuyên.",
        "Bảo mật: OpenCode mặc định khá thoáng (chỉ hỏi khi đọc .env). Thêm permission rules, cập nhật ≥ 2.2.6, đặt UI password khi mở mạng.",
        "Dữ liệu: 23/29 model trả phí có ZDR; 6 model lưu 30 ngày (Grok, GPT-5.6/6 Luna, Claude Haiku 5.5, Gemini 4 Argon, Muse Ember). DeepSeek cần Global; ZDR gia hạn theo tháng.",
        "Harness: thiếu Opus/Sonnet, LSP, Bash sandbox. Claude Agent trong tổ chức cần lưu ý điều khoản Anthropic.",
        "Mọi số liệu chốt ngày 22/12/2026."
      ]
    },
    {
      time: "1 phút",
      title: "Kết luận: $10 mua một cách làm việc khác",
      points: [
        "Chốt: $10 không mua được Claude, nhưng mua được cách làm việc đa model, đa agent, minh bạch chi phí.",
        "Ba ý mang về: control room; cửa vào $10; Claude vẫn cho chiều sâu — combo là thực dụng nhất.",
        "Kêu gọi: thử <b>1 task · 2 model · 1 tuần</b>. Links: openchamber.dev, opencode.ai/console/go, docs.openchamber.dev.",
        "Mời đặt câu hỏi (Q&A)."
      ]
    }
  ];

  const DEMOS = {
    6: {
      label: "07 / 20 · Quản lý session · openchamber control tool",
      copyLabel: "Copy prompt",
      setup: [
        "OpenChamber Desktop/Web bản đi kèm OpenCode server; mở project <b>uploader</b> (hoặc repo bất kỳ).",
        "Settings → General → OpenChamber Tools → <b>Agent control tool</b> đang bật.",
        "Chọn model OpenCode Go, ví dụ <code>opencode-go/deepseek-v4.1-flash</code>. Mở sidebar để thấy <b>In work</b>."
      ],
      prompt: "Tạo một session mới trong project này, dùng model opencode-go/deepseek-v4.1-flash, trên một worktree riêng tên auth-review. Gửi cho session đó prompt: “Rà soát luồng đăng nhập trong src/auth, liệt kê 3 rủi ro bảo mật và đề xuất test còn thiếu”. Khi nào session đó xong thì báo lại cho tôi.",
      expected: [
        "Agent gọi <code>openchamber</code> → <code>session.create</code> và trả về ngay; chat hiện tool card.",
        "Sidebar <b>In work</b> xuất hiện <b>auth-review</b> (worktree) ở trạng thái đang chạy; bấm mũi tên để xem session con.",
        "Khi session con xong, câu trả lời được gửi lại session cha. Hover hàng <b>auth-review</b> → <b>Mark done</b> khi kết thúc."
      ],
      variants: [
        { label: "Follow-up + fork", text: "“Gửi tiếp vào auth-review: ‘Viết test cho rủi ro số 1’. Đồng thời fork auth-review thành auth-review-alt.”" },
        { label: "Liệt kê trạng thái", text: "“Liệt kê các session trong In work kèm trạng thái và session nào đang chờ tôi.”" },
        { label: "Thử ranh giới", text: "“Xoá session auth-review giúp tôi.” → agent/tool từ chối; bạn tự xoá trong menu session." }
      ],
      fallback: [
        "Agent không tự gọi tool: nói rõ “Dùng công cụ openchamber để tạo session…”. Nếu vẫn không có, kiểm tra Agent control tool đang bật.",
        "Không dùng VS Code hay OpenCode server remote — cần OpenCode server đi kèm của OpenChamber.",
        "Worktree lỗi: bỏ yêu cầu “worktree riêng” để tạo session trong project folder."
      ]
    },
    7: {
      label: "08 / 20 · HTML render · Agent Pages (openchamber_render)",
      copyLabel: "Copy prompt",
      setup: [
        "Cùng chat OpenChamber với OpenCode Go; <b>Charts and mockups</b> đang bật (mặc định).",
        "Settings → General → OpenChamber Tools → <b>Charts and mockups</b> = ON.",
        "Không cần cài gì thêm — page do agent vẽ ngay trong chat."
      ],
      prompt: "Vẽ ngay trong chat một Agent Page bằng openchamber_render để tôi chọn layout dashboard upload: A là sidebar, B là top nav. Mỗi phương án có một mockup wireframe, kèm biểu đồ cột tỷ lệ chọn giả lập và form chọn A/B + ô ghi chú. Dùng chế độ chờ tôi trả lời (awaitAnswer).",
      expected: [
        "Page HTML hiện ngay trong chat phía trên câu trả lời: 2 mockup, biểu đồ, form chọn.",
        "Chọn A, ghi chú, bấm <b>Gửi lựa chọn</b> → chat báo đang chờ bạn trên page; câu trả lời vào session và agent chạy tiếp.",
        "Thử <b>Open full screen</b> và <b>Download as HTML</b>; gõ thẳng câu trả lời trong chat cũng được."
      ],
      variants: [
        { label: "Hỏi sau — answerLater", text: "“Vẽ báo cáo HTML tóm tắt kết quả test hiện tại và để tôi trả lời sau (answerLater). Trong lúc chờ, tiếp tục tìm test flaky.” → page vẫn mở sau khi hết lượt hoặc restart app." },
        { label: "Chia sẻ — share", text: "“Gửi page này cho Yulia và Denis chọn giúp tôi (share).” → card có Copy link + Copy PIN cho từng người; họ mở browser, nhập PIN và chọn; đáp án quay về session." },
        { label: "Thử giới hạn", text: "“Vẽ trang HTML có nút đọc file trong project.” → page chạy trong frame cô lập, không chạm được file." }
      ],
      fallback: [
        "Agent trả lời bằng bảng chữ: nói rõ “Dùng openchamber_render, vẽ HTML có form và chờ tôi trả lời (awaitAnswer)”.",
        "Không thấy page: kiểm tra “Charts and mockups” đang bật; cần OpenChamber server, không có trong VS Code.",
        "Share không hiện trong enterprise? Cần Private Relay riêng của tổ chức; link hết hạn tối đa 2 ngày làm việc."
      ]
    },
    8: {
      label: "09 / 20 · Secret cards · openchamber_secret",
      copyLabel: "Copy prompt",
      setup: [
        "Settings → General → OpenChamber Tools → <b>Agent secret tool</b> đang bật (mặc định).",
        "Dùng secret giả <code>demo-secret-12345</code> — tuyệt đối không dùng key thật khi demo.",
        "Chạy lần lượt 3 prompt: <b>request</b> → <b>run</b> → <b>forget</b>."
      ],
      prompt: "Demo secret card: gọi openchamber_secret với action secret.request để hỏi tôi secret tên DEMO_API_TOKEN, label “Demo API token”, lý do “chạy lệnh kiểm tra độ dài token trong demo”.",
      expected: [
        "Card hiện trong chat: label, lý do, ô nhập ẩn. Nhập <code>demo-secret-12345</code> trên card rồi gửi.",
        "Tool call chỉ nhận <code>{status, file}</code> — giá trị không nằm trong lời nhắn, tool call hay metadata.",
        "Làm tiếp 2 biến thể bên phải: output che thành <code>[secret:DEMO_API_TOKEN]</code>, rồi xoá secret bằng <code>secret.forget</code>."
      ],
      variants: [
        { label: "Dùng secret — secret.run", text: "“Dùng secret.run chạy: <code>sh -c 'echo -n \"$DEMO_API_TOKEN\" | wc -c; printf \"Leak test: \"; echo \"$DEMO_API_TOKEN\"'</code> với secret DEMO_API_TOKEN.” → duyệt command line; output ~<b>17</b> và <b>Leak test: [secret:DEMO_API_TOKEN]</b>." },
        { label: "Xoá secret — secret.forget", text: "“Xoá secret DEMO_API_TOKEN đã lưu bằng secret.forget với saved: true.” → card xác nhận; xác nhận để xoá." },
        { label: "Kiểm tra sau khi xoá", text: "“Chạy lại secret.run với DEMO_API_TOKEN.” → secret không còn được dùng; đó là bằng chứng nó đã bị xoá." }
      ],
      fallback: [
        "Agent hỏi token trong chat: nhắc “Dùng openchamber_secret / secret.request, đừng hỏi trong chat”.",
        "Không thấy card: kiểm tra Agent secret tool đang bật; cần OpenChamber server, không có trong VS Code.",
        "Lỡ nhập secret thật: dùng secret.forget ngay và thu hồi key ở nhà cung cấp."
      ]
    },
    9: {
      label: "10 / 20 · Workflows · openchamber_workflow",
      copyLabel: "Copy prompt",
      setup: [
        "Settings → General → OpenChamber Tools → <b>Workflow tool</b> = ON (hoặc bấm Turn on workflows trong panel Workflows).",
        "Mở project có ít nhất 3 file thay đổi trên branch hiện tại; dùng model OpenCode Go.",
        "Chuẩn bị duyệt plan + model từng phase trước khi bấm Run workflow."
      ],
      prompt: "Chạy một workflow review mọi file thay đổi trên branch này so với main. Mỗi file giao cho một agent riêng kiểm tra bug và test còn thiếu; sau đó một agent tổng hợp, xếp hạng findings và đề xuất fix. Đề xuất model tiết kiệm cho phase review và model mạnh hơn cho phase tổng hợp; chờ tôi duyệt plan và model trước khi chạy.",
      expected: [
        "Agent gọi <code>openchamber_workflow</code> → đề xuất plan + model từng phase; card trong chat có <b>Run workflow</b> / <b>Don't run</b>.",
        "Bấm <b>Run workflow</b>: card hiện từng phase/agent; sidebar báo <b>Workflow running</b>; session của bạn vẫn tự do làm việc khác.",
        "Khi xong, report về session dạng message. Mở panel <b>Workflows</b> → <b>Progress</b> / <b>Result</b> / <b>Script</b>; thử <b>Stop</b> rồi <b>Resume</b>."
      ],
      variants: [
        { label: "Hỏi giữa chừng — ask()", text: "“Thêm bước hỏi tôi trước khi sửa: dùng <code>ask()</code> với lựa chọn ‘Fix them’ / ‘Leave them’.” → run dừng ở <b>Needs your answer</b>; trả lời trên card hoặc trong panel Workflows (điện thoại: tab Workflows)." },
        { label: "Lưu để chạy lại", text: "“Lưu workflow này vào <code>.openchamber/workflows/review-branch.js</code> để tôi chạy lại từ panel.” → xuất hiện dưới <b>Saved</b>, commit được vào repo." },
        { label: "Tự chạy theo lịch", text: "“Thêm trigger cron 09:00 thứ Hai–Sáu (timezone Asia/Ho_Chi_Minh) cho workflow này.” → bật switch <b>Starts on its own → Allow</b> trong panel Workflows." }
      ],
      fallback: [
        "Không thấy tool/panel: bật Workflow tool trong Settings → General → OpenChamber Tools; cần OpenChamber server, không có trong VS Code hay server remote.",
        "Model đề xuất quá đắt: đổi model từng phase trước khi bấm Run workflow — ví dụ DeepSeek V4.1 Flash cho Review, GLM-5.3 cho Synthesize.",
        "Việc nhỏ vài bước thì đừng dùng workflow — làm trong một session sẽ nhanh hơn."
      ]
    },
    10: {
      label: "11 / 20 · Scheduled tasks · openchamber_schedule",
      copyLabel: "Copy prompt",
      setup: [
        "OpenChamber Desktop/Web với OpenCode server đi kèm; mở project <b>uploader</b> (hoặc repo bất kỳ).",
        "Mở <b>Scheduled Tasks</b> từ nút trên đầu session sidebar; chọn model OpenCode Go.",
        "Task demo an toàn: chỉ đọc git log và tóm tắt, không sửa file."
      ],
      prompt: "Tạo một scheduled task tên “Morning digest” chạy lúc 09:00 thứ Hai đến thứ Sáu (timezone Asia/Ho_Chi_Minh), dùng model opencode-go/deepseek-v4.1-flash. Prompt: “Tóm tắt các commit từ hôm qua, liệt kê rủi ro và test còn thiếu; gửi digest ngắn gọn.” Đặt Run only if là `git log --since=yesterday --oneline | head -5`. Bật task và chạy thử bằng Run now.",
      expected: [
        "Agent gọi <code>openchamber_schedule</code> tạo task; task hiện trong Scheduled Tasks với lịch 09:00 T2–T6, đang bật.",
        "Bấm <b>Run now</b>: nếu có commit, output <code>git log</code> được nối vào prompt, session mới chạy và ghi lại <b>Thành công</b> + link session; nếu không có commit → <b>Skipped</b>, không tạo session.",
        "Mở task để sửa lịch, prompt, model hoặc bật <b>Run as goal</b>; task vẫn giữ lần chạy gần nhất và trạng thái."
      ],
      variants: [
        { label: "Daily một lần", text: "“Đổi task Morning digest thành daily lúc 08:30 mỗi ngày.” → lịch daily một thời điểm, vẫn giữ Run only if." },
        { label: "Lưu thành loop trong repo", text: "“Lưu task này thành loop <code>.agents/loops/morning-digest.md</code> với cron <code>0 9 * * 1-5</code>, model opencode-go/deepseek-v4.1-flash và check <code>git log --since=yesterday --oneline | head -5</code>.” → file commit được, mặc định tắt; bật trong Scheduled Tasks trên máy." },
        { label: "Tạm dừng / chạy ngay", text: "“Tạm dừng task Morning digest.” / “Chạy task Morning digest ngay bây giờ.” → agent dùng <code>openchamber_schedule</code> để pause hoặc run now." }
      ],
      fallback: [
        "Không thấy tool: <code>openchamber_schedule</code> bật mặc định khi OpenChamber chạy OpenCode server đi kèm; không có trong VS Code hay server remote.",
        "Task không chạy: kiểm tra server còn chạy, task đang bật, và lệnh Run only if có output (không output hoặc exit 1 → Skipped).",
        "Đừng hẹn giờ việc ngốn quota: bắt đầu 1 task/ngày, theo dõi usage OpenCode Go trước khi tăng tần suất."
      ]
    },
    11: {
      label: "12 / 20 · Tùy biến & mở rộng · Extension SDK / theme / skills",
      copyLabel: "Copy prompt",
      setup: [
        "OpenChamber Desktop/Web + OpenCode Go; mở một project trống hoặc project thật.",
        "Cần Node.js + npm (SDK là package <code>@openchamber/sdk</code>; nhờ agent viết và build giúp).",
        "Để cài: Settings → Extensions → dán đường dẫn folder → Add."
      ],
      prompt: "Tạo giúp tôi một extension OpenChamber tên “Daily Standup” theo SDK @openchamber/sdk: panel hiển thị 3 việc gần nhất trong project, có nút “Start session” để mở phiên tóm tắt standup. Xuất đủ manifest, panel/index.html, panel/main.js đã build (IIFE) và hướng dẫn cài từ folder. Chỉ xin các capability cần thiết: prompt, sessions.",
      expected: [
        "Agent tạo folder 3 file chuẩn (<code>package.json</code> + <code>panel/index.html</code> + <code>panel/main.js</code>), build bằng <code>openchamber-guest-bundle</code> hoặc esbuild IIFE.",
        "Vào Settings → Extensions → dán đường dẫn folder → Add; hộp thoại liệt kê quyền (prompt, sessions) → Allow and enable.",
        "Icon Standup lên panel rail; bấm vào thấy panel, bấm Start session để mở session mới. Sửa extension: nhờ agent hoặc sửa folder rồi reload."
      ],
      variants: [
        { label: "Theme riêng — /new-theme", text: "“Tạo theme OpenChamber tên Forest dusk: nền tối xanh rêu, accent cam đất, pattern dots mờ.” → file theme trong <code>~/.config/openchamber/themes/</code>; chọn ở Settings → Appearance; tải <code>.octheme</code> để chia sẻ." },
        { label: "Skill cho agent", text: "“Thêm skill <code>release-notes</code> trong <code>.opencode/skills/release-notes/SKILL.md</code> để agent viết changelog theo format của team.” → commit vào repo, cả team dùng chung." },
        { label: "Đóng gói OpenCode plugin", text: "“Thêm OpenCode plugin vào extension để đăng ký tool <code>standup_tasks</code>.” → bật <code>contributes.opencodePlugin</code>; duyệt thêm quyền Add a plugin to OpenCode." }
      ],
      fallback: [
        "Không thấy icon: kiểm tra Settings → Extensions đã Allow and enable; lỗi manifest thường ở <code>apiVersion: 1</code>, <code>version</code> semver hoặc thiếu <code>panel.entry</code>.",
        "Extension chạy trên web/desktop/mobile qua server đã cài; VS Code không load extension (đúng thiết kế).",
        "Chỉ muốn đổi giao diện? Đừng viết extension — dùng <code>/new-theme</code> hoặc import theme VS Code từ Open VSX."
      ]
    }
  };

  const stage = $("#stage");
  const viewport = $("#viewport");
  const slides = $$(".slide", stage);
  const total = slides.length;
  const overview = $("#overview");
  const ovGrid = $("#ovGrid");
  const ovClose = $("#ovClose");
  const notesPanel = $("#notesPanel");
  const npTitle = $("#npTitle");
  const npList = $("#npList");
  const npMeta = $("#npMeta");
  const demoPanel = $("#demoPanel");
  const dpMeta = $("#dpMeta");
  const dpSetup = $("#dpSetup");
  const dpPrompt = $("#dpPrompt");
  const dpExpected = $("#dpExpected");
  const dpVariants = $("#dpVariants");
  const dpFallback = $("#dpFallback");
  const dpCopy = $("#dpCopy");
  const dpClose = $("#dpClose");
  const demoBtns = $$(".demo-btn");
  const helpPop = $("#helpPop");
  const chrome = $("#chrome");
  const counter = $("#counter");
  const progressBar = $("#progressBar");
  const btnTheme = $("#btnTheme");
  const themeLabel = $("#themeLabel");
  const btnMap = $("#btnMap");
  const mapMode = $("#mapMode");
  const mapWorld = $("#mapWorld");
  const mapSlides = $("#mapSlides");
  const mapClusters = $("#mapClusters");
  const mapRoute = $("#mapRoute");
  const mapStatus = $("#mapStatus");
  const mapFitBtn = $("#mapFit");
  const mapExitBtn = $("#mapExit");
  const fxModal = $("#fxModal");
  const fxFrame = $("#fxFrame");
  const fxTabs = $("#fxTabs");
  const fxKicker = $("#fxKicker");
  const fxTitle = $("#fxTitle");
  const fxSub = $("#fxSub");
  const fxGo = $("#fxGo");
  const fxHint = $("#fxHint");
  const fxChips = $("#fxChips");
  const fxDesc = $("#fxDesc");
  const fxPoints = $("#fxPoints");
  const fxTry = $("#fxTry");
  const thumbs = [];

  const THEMES = ["obsidian", "paper", "cobalt"];
  const THEME_LABELS = { obsidian: "Obsidian", paper: "Paper", cobalt: "Cobalt" };
  const THEME_STORAGE_KEY = "openchamber-slides-theme";

  /* Prezi-style map layout: slide top-left positions on a 9000 × 5200 world canvas */
  const MAP_LAYOUT = [
    { x: 0, y: 200 }, { x: 1720, y: 200 }, { x: 3440, y: 200 },
    { x: 0, y: 1800 }, { x: 1720, y: 1800 }, { x: 3440, y: 1800 },
    { x: 0, y: 2760 }, { x: 1720, y: 2760 }, { x: 3440, y: 2760 },
    { x: 5400, y: 200 }, { x: 7120, y: 200 }, { x: 5400, y: 1080 }, { x: 7120, y: 1080 },
    { x: 5400, y: 2280 }, { x: 7120, y: 2280 }, { x: 5400, y: 3160 }, { x: 7120, y: 3160 },
    { x: 0, y: 4120 }, { x: 1720, y: 4120 }, { x: 3440, y: 4120 }
  ];
  const MAP_CLUSTERS = [
    { name: "01 · Mở đầu", color: "blue", members: [0, 1, 2] },
    { name: "02 · Làm việc với OpenChamber", color: "blue", members: [3, 4, 5, 6, 7, 8] },
    { name: "03 · Tự động hoá, tùy biến & use cases", color: "lime", members: [9, 10, 11, 12] },
    { name: "04 · Kinh tế & so sánh", color: "coral", members: [13, 14, 15, 16] },
    { name: "05 · Bắt đầu & chốt", color: "amber", members: [17, 18, 19] }
  ];
  const MAP_BOUNDS = MAP_LAYOUT.reduce((b, p) => ({
    minX: Math.min(b.minX, p.x - 80),
    maxX: Math.max(b.maxX, p.x + 1600 + 80),
    minY: Math.min(b.minY, p.y - 120),
    maxY: Math.max(b.maxY, p.y + 900 + 80)
  }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });

  /* Feature previews — slide 04 feature cards open a live, self-contained mini demo */
  const FX_ORDER = ["multirun", "leads", "preview", "github"];
  const FX = {
    multirun: {
      name: "Multi-run & Fusion",
      kicker: "Feature preview · Multi-run",
      slide: 4,
      sub: "What-if: cùng một task với 1, 3 hay 5 model — thấy khác biệt giữa làm một mình và Multi-run.",
      chips: ["Multi-run 5 model", "Worktree riêng", "So sánh diff", "Fusion"],
      desc: "Giao cùng một prompt cho tối đa 5 model, mỗi model một session/worktree riêng. Xem <b>cái gì thực sự được build</b> rồi chọn hoặc trộn.",
      points: [
        "<b>Không làm bẩn nhánh chính</b> — mỗi run một worktree riêng.",
        "<b>So sánh diff thực tế</b> thay vì tin mô tả của model.",
        "<b>Fusion</b> trộn phần mạnh nhất từ các run thành một session mới."
      ],
      try: "<b>Thử trong demo</b>Đổi <b>1 / 3 / 5 model</b> ở thanh What-if rồi bấm <b>▶ Chạy</b>. Với 1 model, Fusion bị khoá; với 3–5 model, chọn bản tốt nhất hoặc Fusion.",
      tpl: "fx-tpl-multirun"
    },
    leads: {
      name: "Leads & Session Goals",
      kicker: "Feature preview · Tự điều phối",
      slide: 5,
      sub: "What-if: bật hoặc tắt Session Goal để xem agent có tự giao lại bước fail hay dừng ở lượt 1.",
      chips: ["Lead agent", "Sub-agents", "Session Goals", "Tự kiểm tra"],
      desc: "Bạn giao một <b>đích</b> thay vì giao từng bước. Lead chia việc cho agent con, kiểm tra kết quả; Goal quyết định có cần chạy tiếp hay không.",
      points: [
        "Lead giao việc, kiểm tra và quyết định bước tiếp theo.",
        "Goal tự kiểm tra sau mỗi lượt; tiếp tục đến khi xong, bị chặn hoặc chạm giới hạn.",
        "Tiếp tục sau khi đóng app — bạn chỉ cần xem kết quả và phê duyệt khi cần."
      ],
      try: "<b>Thử trong demo</b>Bấm <b>▶ Giao việc cho Lead</b> với <b>Có Session Goal</b> → Goal đạt ở lượt 2. Đổi sang <b>Không có Goal</b> → agent dừng ở 2/3, còn 1 test fail.",
      tpl: "fx-tpl-leads"
    },
    preview: {
      name: "Preview & Walkthrough",
      kicker: "Feature preview · Review",
      slide: 5,
      sub: "What-if: gửi lỗi bằng lời hay chỉ vào UI bằng Preview — xem khác biệt về context và số lượt hỏi đáp.",
      chips: ["Preview", "Changes Walkthrough", "Browser errors", "Agent sửa trực tiếp"],
      desc: "Mở app ngay cạnh chat và <b>chỉ vào thành phần lỗi</b> thay vì mô tả bằng lời. Agent nhận screenshot, styles, vị trí và lỗi console để sửa.",
      points: [
        "Gửi lỗi UI trực quan: screenshot + styles + vị trí + browser errors.",
        "Agent sửa ngay trong session, không cần bạn copy-paste mô tả.",
        "Walkthrough chia diff thành từng bước có giải thích — review nhanh và chắc hơn."
      ],
      try: "<b>Thử trong demo</b>Ở chế độ <b>Chỉ vào UI</b>, bấm nút <b>↻ Retry upload</b> rồi xem walkthrough. Đổi sang <b>Mô tả bằng lời</b> → agent phải hỏi lại 2 lượt, walkthrough vẫn khoá.",
      tpl: "fx-tpl-preview"
    },
    github: {
      name: "GitHub & Remote",
      kicker: "Feature preview · Ship mọi nơi",
      slide: 5,
      sub: "What-if: có Private Relay để duyệt PR từ điện thoại, hay không pair và phải quay lại máy tính.",
      chips: ["Issue/PR context", "GitHub checks", "Private Relay", "Mobile approval"],
      desc: "Bắt đầu từ issue/PR với đầy đủ context, để agent sửa và mở PR, rồi <b>duyệt merge từ điện thoại</b> mà không cần mở máy tính.",
      points: [
        "Issue/PR context được gắn vào session; failed checks hoặc review comments gửi lại agent dễ dàng.",
        "Agent sửa, chạy checks và mở PR — bạn theo dõi ngay trong workspace.",
        "QR pairing một lần + Private Relay mã hoá đầu-cuối; trả lời/duyệt từ điện thoại."
      ],
      try: "<b>Thử trong demo</b>Bấm <b>▶ Bắt đầu từ issue</b> rồi duyệt trên điện thoại. Đổi What-if sang <b>Không pair · desktop</b> → nút duyệt xuất hiện trên máy tính thay vì điện thoại.",
      tpl: "fx-tpl-github"
    }
  };

  let current = 0;
  let theme = "obsidian";
  let leaveTimer = null;
  let idleTimer = null;
  let overviewOpen = false;
  let notesOpen = false;
  let helpOpen = false;
  let demoOpen = false;
  let copyTimer = null;
  let mapOpen = false;
  let mapBuilt = false;
  let mapIndex = 0;
  let mapFitMode = true;
  let mapEnterTimer = null;
  let fxOpen = false;
  let fxCurrent = null;
  let fxLastFocus = null;
  let fxTabsBuilt = false;

  const params = new URLSearchParams(location.search);
  if (params.has("clean") || params.get("chrome") === "0") {
    document.body.classList.add("clean");
  }

  /* ---------- theme ------------------------------------------------------- */
  function applyTheme(name, persist = false) {
    const next = THEMES.includes(name) ? name : "obsidian";
    theme = next;
    document.documentElement.dataset.theme = next;
    themeLabel.textContent = THEME_LABELS[next];
    btnTheme.title = `Theme: ${THEME_LABELS[next]} — bấm để đổi (T)`;
    btnTheme.setAttribute("aria-label", `Đổi theme, hiện tại ${THEME_LABELS[next]}`);
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (_) { /* file:// or private mode: ignore */ }
    }
  }

  function cycleTheme() {
    const next = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
    applyTheme(next, true);
    bumpChrome();
  }

  function initialTheme() {
    const fromUrl = (params.get("theme") || "").toLowerCase();
    if (THEMES.includes(fromUrl)) return fromUrl;
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && THEMES.includes(saved)) return saved;
    } catch (_) { /* ignore */ }
    return "obsidian";
  }

  /* ---------- scaling ------------------------------------------------------ */
  function scaleStage() {
    const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.setProperty("--scale", String(scale));
  }

  function scaleThumbs() {
    thumbs.forEach(({ thumb, inner }) => {
      const w = thumb.clientWidth || 240;
      inner.style.transform = `scale(${w / W})`;
    });
  }

  /* ---------- prezi map ---------------------------------------------------- */
  function buildMap() {
    if (mapBuilt) return;
    mapBuilt = true;

    // dotted route through every slide, in presentation order
    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    poly.setAttribute("points", MAP_LAYOUT.map((p) => `${p.x + 800},${p.y + 450}`).join(" "));
    mapRoute.appendChild(poly);

    // cluster frames around groups of slides
    MAP_CLUSTERS.forEach((c) => {
      const xs = c.members.map((i) => MAP_LAYOUT[i].x);
      const ys = c.members.map((i) => MAP_LAYOUT[i].y);
      const x = Math.min(...xs) - 70;
      const y = Math.min(...ys) - 110;
      const w = Math.max(...xs) + 1600 + 70 - x;
      const h = Math.max(...ys) + 900 + 70 - y;
      const el = document.createElement("div");
      el.className = `map-cluster ${c.color}`;
      el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
      el.innerHTML = `<span class="map-cluster-label">${c.name}</span>`;
      mapClusters.appendChild(el);
    });

    // lightweight clones of the real slides, positioned on the world canvas
    slides.forEach((slide, i) => {
      const p = MAP_LAYOUT[i];
      const wrap = document.createElement("div");
      wrap.className = "map-slide";
      wrap.dataset.index = String(i);
      wrap.style.left = `${p.x}px`;
      wrap.style.top = `${p.y}px`;
      wrap.title = slide.dataset.title || `Slide ${i + 1}`;

      const clone = slide.cloneNode(true);
      clone.removeAttribute("id");
      $$("[id]", clone).forEach((el) => el.removeAttribute("id"));
      clone.classList.remove("leaving", "active");
      $$("a, button, [data-preview]", clone).forEach((el) => {
        el.setAttribute("tabindex", "-1");
        if (el.tagName === "A") el.removeAttribute("href");
      });
      wrap.appendChild(clone);
      wrap.addEventListener("click", (e) => {
        e.stopPropagation();
        mapFocus(i);
      });
      mapSlides.appendChild(wrap);
    });
  }

  function mapCamera(cx, cy, scale, animate) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (!animate) mapWorld.classList.add("no-anim");
    mapWorld.style.transform = `translate(${vw / 2}px, ${vh / 2}px) scale(${scale}) translate(${-cx}px, ${-cy}px)`;
    if (!animate) {
      void mapWorld.offsetWidth;
      mapWorld.classList.remove("no-anim");
    }
  }

  function mapFitAll(animate = true) {
    if (!mapOpen) return;
    buildMap();
    mapFitMode = true;
    document.body.classList.remove("map-focused");
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const bw = MAP_BOUNDS.maxX - MAP_BOUNDS.minX;
    const bh = MAP_BOUNDS.maxY - MAP_BOUNDS.minY;
    const scale = Math.min((vw * 0.95) / bw, (vh - 110) / bh);
    const cx = (MAP_BOUNDS.minX + MAP_BOUNDS.maxX) / 2;
    const cy = (MAP_BOUNDS.minY + MAP_BOUNDS.maxY) / 2;
    mapCamera(cx, cy, scale, animate);
    $$(".map-slide", mapSlides).forEach((el) => el.classList.remove("focused"));
    mapStatus.textContent = `Toàn cảnh · ${total} slide · bấm một slide để bay tới`;
  }

  function mapFocus(i, animate = true) {
    if (!mapOpen) return;
    buildMap();
    const idx = Math.max(0, Math.min(total - 1, i));
    mapIndex = idx;
    mapFitMode = false;
    document.body.classList.add("map-focused");
    if (idx !== current) goTo(idx);
    else updateUI();
    const p = MAP_LAYOUT[idx];
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / 1600, vh / 900) * 0.88;
    mapCamera(p.x + 800, p.y + 450, scale, animate);
    $$(".map-slide", mapSlides).forEach((el, k) => el.classList.toggle("focused", k === idx));
    const title = slides[idx].dataset.title || "";
    mapStatus.textContent = `${pad(idx + 1)} / ${pad(total)} · ${title}`;
  }

  function mapStep(dir) {
    if (!mapOpen) return;
    if (mapFitMode) {
      mapFocus(mapIndex);
      return;
    }
    const next = mapIndex + dir;
    if (next < 0 || next >= total) return;
    mapFocus(next);
  }

  function openMap() {
    if (mapOpen) return;
    buildMap();
    window.clearTimeout(mapEnterTimer);
    closePreview();
    setNotes(false);
    setDemo(false);
    setHelp(false);
    if (overviewOpen) setOverview(false);
    mapOpen = true;
    mapIndex = current;
    mapFitMode = false;
    document.body.classList.add("map-active");
    mapMode.setAttribute("aria-hidden", "false");
    btnMap.classList.add("active-toggle");
    // begin on the current slide, then zoom out to reveal the whole map
    const p = MAP_LAYOUT[mapIndex];
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    mapCamera(p.x + 800, p.y + 450, Math.min(vw / 1600, vh / 900) * 0.88, false);
    $$(".map-slide", mapSlides).forEach((el, k) => el.classList.toggle("focused", k === mapIndex));
    mapStatus.textContent = `${pad(mapIndex + 1)} / ${pad(total)} · ${slides[mapIndex].dataset.title || ""}`;
    mapEnterTimer = window.setTimeout(() => {
      if (mapOpen) mapFitAll(true);
    }, 160);
    bumpChrome();
  }

  function closeMap() {
    if (!mapOpen) return;
    window.clearTimeout(mapEnterTimer);
    mapOpen = false;
    document.body.classList.remove("map-active", "map-focused");
    mapMode.setAttribute("aria-hidden", "true");
    btnMap.classList.remove("active-toggle");
    bumpChrome();
  }

  function toggleMap() {
    if (mapOpen) closeMap();
    else openMap();
  }

  /* ---------- slide navigation -------------------------------------------- */
  function readHash() {
    const raw = (location.hash || "").replace(/^#\/?/, "").replace(/^slide-?/i, "");
    const n = parseInt(raw, 10);
    return Number.isFinite(n) && n >= 1 && n <= total ? n - 1 : null;
  }

  function updateUI() {
    const n = current + 1;
    const slide = slides[current];
    const title = slide.dataset.title || "";
    progressBar.style.width = `${(n / total) * 100}%`;
    counter.innerHTML = `<b>${pad(n)}</b> / ${pad(total)}`;
    document.title = `${title} — OpenChamber × OpenCode Go`;
    thumbs.forEach(({ el }, i) => el.classList.toggle("current", i === current));
    updateNotes();
    if (demoOpen) {
      if (DEMOS[current]) renderDemo();
      else setDemo(false);
    }
  }

  function syncHash() {
    const next = `#${current + 1}`;
    if (location.hash !== next) {
      try {
        history.replaceState(null, "", next);
      } catch (_) {
        location.hash = next;
      }
    }
  }

  function goTo(index, opts = {}) {
    const next = Math.max(0, Math.min(total - 1, index));
    if (next === current && !opts.force) return;

    const prevIndex = current;
    const oldSlide = slides[prevIndex];
    const newSlide = slides[next];
    const dir = opts.dir || (next < prevIndex ? "prev" : "next");
    stage.dataset.dir = dir;

    slides.forEach((s) => {
      if (s !== oldSlide) s.classList.remove("leaving");
    });
    oldSlide.classList.remove("active");
    if (prevIndex !== next) oldSlide.classList.add("leaving");
    newSlide.classList.remove("leaving");
    // Make sure the entrance animation restarts when a slide is re-entered.
    if (newSlide.classList.contains("active")) {
      newSlide.classList.remove("active");
      void newSlide.offsetWidth;
    }
    newSlide.classList.add("active");

    current = next;
    window.clearTimeout(leaveTimer);
    leaveTimer = window.setTimeout(() => {
      slides.forEach((s) => s.classList.remove("leaving"));
    }, 640);

    if (opts.hash !== false) syncHash();
    updateUI();
  }

  const nextSlide = () => {
    if (mapOpen) { mapStep(1); return; }
    goTo(current + 1);
  };
  const prevSlide = () => {
    if (mapOpen) { mapStep(-1); return; }
    goTo(current - 1);
  };

  /* ---------- speaker notes ------------------------------------------------ */
  function updateNotes() {
    const note = NOTES[current] || { title: "", points: [], time: "" };
    npMeta.textContent = `${pad(current + 1)} / ${pad(total)} · ${note.time}`;
    npTitle.textContent = note.title;
    npList.innerHTML = note.points.map((p) => `<li>${p}</li>`).join("");
  }

  function setNotes(open) {
    notesOpen = open;
    notesPanel.classList.toggle("open", open);
    $("#btnNotes").classList.toggle("active-toggle", open);
    if (open) {
      closePreview();
      closeMap();
      setHelp(false);
      setDemo(false);
      updateNotes();
    }
  }

  /* ---------- help popover ------------------------------------------------- */
  function setHelp(open) {
    helpOpen = open;
    helpPop.classList.toggle("open", open);
    $("#btnHelp").classList.toggle("active-toggle", open);
    if (open) {
      closePreview();
      closeMap();
      setNotes(false);
      setDemo(false);
    }
  }

  /* ---------- demo runbook -------------------------------------------------- */
  function renderDemo() {
    const d = DEMOS[current];
    if (!d) return;
    dpMeta.textContent = d.label;
    dpSetup.innerHTML = d.setup.map((x) => `<li>${x}</li>`).join("");
    dpPrompt.textContent = d.prompt;
    dpExpected.innerHTML = d.expected.map((x) => `<li>${x}</li>`).join("");
    dpVariants.innerHTML = d.variants.map((v) => `<div class="dp-variant"><b>${v.label}</b>${v.text}</div>`).join("");
    dpFallback.innerHTML = d.fallback.map((x) => `<li>${x}</li>`).join("");
    dpCopy.textContent = d.copyLabel || "Copy prompt";
    dpCopy.classList.remove("copied");
  }

  function setDemo(open) {
    const next = Boolean(open) && Boolean(DEMOS[current]);
    demoOpen = next;
    demoPanel.classList.toggle("open", next);
    demoBtns.forEach((b) => b.classList.toggle("active-toggle", next));
    if (next) {
      closePreview();
      closeMap();
      setNotes(false);
      setHelp(false);
      renderDemo();
    }
  }

  function copyPrompt() {
    if (!DEMOS[current]) return;
    const text = DEMOS[current].prompt;
    const done = (ok) => {
      dpCopy.textContent = ok ? "Đã copy ✓" : "Copy thủ công";
      dpCopy.classList.toggle("copied", ok);
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        dpCopy.textContent = DEMOS[current]?.copyLabel || "Copy prompt";
        dpCopy.classList.remove("copied");
      }, 1700);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => done(true)).catch(() => done(fallbackCopy(text)));
    } else {
      done(fallbackCopy(text));
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  /* ---------- feature previews -------------------------------------------- */
  function buildFxTabs() {
    if (fxTabsBuilt) return;
    fxTabsBuilt = true;
    fxTabs.innerHTML = FX_ORDER.map((id, i) => `<button class="fx-tab" type="button" role="tab" aria-selected="false" data-fx="${id}"><span>${pad(i + 1)}</span>${FX[id].name}</button>`).join("");
    $$(".fx-tab", fxTabs).forEach((b) => b.addEventListener("click", () => showPreview(b.dataset.fx)));
  }

  function showPreview(id) {
    const f = FX[id];
    if (!f) return;
    fxCurrent = id;
    fxKicker.textContent = f.kicker;
    fxTitle.textContent = f.name;
    fxSub.textContent = f.sub;
    fxChips.innerHTML = f.chips.map((c) => `<span class="fx-chip">${c}</span>`).join("");
    fxDesc.innerHTML = f.desc;
    fxPoints.innerHTML = f.points.map((p) => `<li>${p}</li>`).join("");
    fxTry.innerHTML = f.try;
    fxGo.dataset.slide = String(f.slide);
    fxGo.textContent = `Mở slide ${pad(f.slide + 1)} chi tiết →`;
    fxHint.textContent = "Iframe cô lập · không chạm file";
    $$(".fx-tab", fxTabs).forEach((b) => {
      const on = b.dataset.fx === id;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    const tpl = document.getElementById(f.tpl);
    // The demo is a self-contained document inside an iframe: no access to the deck, no network.
    fxFrame.srcdoc = tpl ? "<!doctype html><html lang=\"vi\"><head><meta charset=\"utf-8\"></head><body>" + tpl.innerHTML + "</body></html>" : "";
  }

  function openPreview(id) {
    if (!FX[id]) return;
    closeMap();
    setNotes(false);
    setDemo(false);
    setHelp(false);
    if (overviewOpen) setOverview(false);
    buildFxTabs();
    fxLastFocus = document.activeElement;
    fxOpen = true;
    fxModal.classList.add("open");
    fxModal.setAttribute("aria-hidden", "false");
    stage.inert = true;
    showPreview(id);
    requestAnimationFrame(() => {
      const tab = $(".fx-tab.active", fxTabs);
      if (tab) tab.focus({ preventScroll: true });
    });
    bumpChrome();
  }

  function closePreview() {
    if (!fxOpen) return;
    fxOpen = false;
    fxModal.classList.remove("open");
    fxModal.setAttribute("aria-hidden", "true");
    stage.inert = false;
    fxFrame.removeAttribute("srcdoc");
    if (fxLastFocus && document.contains(fxLastFocus)) fxLastFocus.focus({ preventScroll: true });
    fxLastFocus = null;
    bumpChrome();
  }

  /* ---------- overview ----------------------------------------------------- */
  function buildOverview() {
    slides.forEach((slide, i) => {
      const thumb = document.createElement("div");
      thumb.className = "thumb";
      thumb.setAttribute("role", "button");
      thumb.setAttribute("tabindex", "0");
      thumb.setAttribute("aria-label", `Chuyển đến slide ${i + 1}: ${slide.dataset.title || ""}`);
      thumb.dataset.index = String(i);

      thumb.innerHTML = `
        <div class="thumb-frame"><div class="thumb-inner"></div></div>
        <div class="thumb-meta"><span class="tm-num">${pad(i + 1)}</span><span class="tm-title">${slide.dataset.title || ""}</span></div>
      `;

      const inner = $(".thumb-inner", thumb);
      const clone = slide.cloneNode(true);
      clone.removeAttribute("id");
      $$("[id]", clone).forEach((el) => el.removeAttribute("id"));
      clone.classList.remove("leaving", "active");
      $$("a, button, [data-preview]", clone).forEach((el) => {
        el.setAttribute("tabindex", "-1");
        if (el.tagName === "A") el.removeAttribute("href");
      });
      inner.appendChild(clone);

      thumb.addEventListener("click", () => {
        setOverview(false);
        goTo(i);
      });
      thumb.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOverview(false);
          goTo(i);
        }
      });

      ovGrid.appendChild(thumb);
      thumbs.push({ el: thumb, thumb: $(".thumb-frame", thumb), inner });
    });
  }

  function setOverview(open) {
    overviewOpen = open;
    overview.classList.toggle("open", open);
    overview.setAttribute("aria-hidden", String(!open));
    $("#btnOverview").classList.toggle("active-toggle", open);
    if (open) {
      closePreview();
      closeMap();
      setHelp(false);
      setNotes(false);
      setDemo(false);
      stage.inert = true;
      chrome.inert = true;
      requestAnimationFrame(scaleThumbs);
      const cur = thumbs[current]?.el;
      if (cur) cur.focus({ preventScroll: true });
    } else {
      stage.inert = false;
      chrome.inert = false;
      $("#btnOverview").focus({ preventScroll: true });
    }
  }

  /* ---------- chrome auto-hide -------------------------------------------- */
  function bumpChrome() {
    document.body.classList.remove("chrome-idle");
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      if (!overviewOpen && !notesOpen && !helpOpen && !demoOpen && !mapOpen && !fxOpen) {
        document.body.classList.add("chrome-idle");
      }
    }, 3200);
  }

  /* ---------- fullscreen --------------------------------------------------- */
  function toggleFullscreen() {
    const el = document.documentElement;
    if (!document.fullscreenElement) {
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function closeLayers() {
    if (fxOpen) {
      closePreview();
      return true;
    }
    if (mapOpen) {
      closeMap();
      return true;
    }
    if (overviewOpen) {
      setOverview(false);
      return true;
    }
    if (helpOpen) {
      setHelp(false);
      return true;
    }
    if (demoOpen) {
      setDemo(false);
      return true;
    }
    if (notesOpen) {
      setNotes(false);
      return true;
    }
    return false;
  }

  /* ---------- keyboard ----------------------------------------------------- */
  function onKeyDown(e) {
    const target = e.target;
    const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
    if (typing) return;
    const key = e.key;

    if (key === "Escape") {
      if (closeLayers()) e.preventDefault();
      return;
    }
    if (fxOpen) {
      if (key === "t" || key === "T") {
        e.preventDefault();
        cycleTheme();
        return;
      }
      if (key === "1" || key === "2" || key === "3" || key === "4") {
        e.preventDefault();
        showPreview(FX_ORDER[Number(key) - 1]);
        return;
      }
      if (key === "ArrowRight" || key === "ArrowLeft") {
        e.preventDefault();
        const at = FX_ORDER.indexOf(fxCurrent);
        showPreview(FX_ORDER[(at + (key === "ArrowRight" ? 1 : -1) + FX_ORDER.length) % FX_ORDER.length]);
        return;
      }
      return;
    }
    if (key === "m" || key === "M") {
      e.preventDefault();
      toggleMap();
      return;
    }
    if (key === "t" || key === "T") {
      e.preventDefault();
      cycleTheme();
      return;
    }
    if (mapOpen) {
      const nextKeys = key === "ArrowRight" || key === "ArrowDown" || key === "PageDown" || (key === " " && !e.shiftKey);
      const prevKeys = key === "ArrowLeft" || key === "ArrowUp" || key === "PageUp" || (key === " " && e.shiftKey);
      if (key === "0") {
        e.preventDefault();
        mapFitAll(true);
        bumpChrome();
      } else if (nextKeys) {
        e.preventDefault();
        mapStep(1);
        bumpChrome();
      } else if (prevKeys) {
        e.preventDefault();
        mapStep(-1);
        bumpChrome();
      } else if (key === "Enter") {
        e.preventDefault();
        if (mapFitMode) mapFocus(mapIndex);
        bumpChrome();
      } else if (key === "Home") {
        e.preventDefault();
        mapFocus(0);
        bumpChrome();
      } else if (key === "End") {
        e.preventDefault();
        mapFocus(total - 1);
        bumpChrome();
      } else if (key === "f" || key === "F") {
        e.preventDefault();
        toggleFullscreen();
      }
      return;
    }
    if (key === "?" || (e.shiftKey && key === "/")) {
      e.preventDefault();
      setHelp(!helpOpen);
      bumpChrome();
      return;
    }
    if (key === "o" || key === "O") {
      e.preventDefault();
      setOverview(!overviewOpen);
      bumpChrome();
      return;
    }
    if (overviewOpen) return;
    if (key === "d" || key === "D") {
      e.preventDefault();
      if (DEMOS[current]) {
        setDemo(!demoOpen);
        bumpChrome();
      }
      return;
    }
    if (key === "n" || key === "N") {
      e.preventDefault();
      setNotes(!notesOpen);
      bumpChrome();
      return;
    }
    if (key === "f" || key === "F") {
      e.preventDefault();
      toggleFullscreen();
      return;
    }

    if (key === "ArrowRight" || key === "ArrowDown" || key === "PageDown" || (key === " " && !e.shiftKey)) {
      e.preventDefault();
      nextSlide();
    } else if (key === "ArrowLeft" || key === "ArrowUp" || key === "PageUp" || (key === " " && e.shiftKey)) {
      e.preventDefault();
      prevSlide();
    } else if (key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (key === "End") {
      e.preventDefault();
      goTo(total - 1);
    }
    bumpChrome();
  }

  /* ---------- swipe -------------------------------------------------------- */
  let touchStart = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    touchStart = { x: e.clientX, y: e.clientY, t: Date.now() };
  }, { passive: true });
  viewport.addEventListener("pointerup", (e) => {
    if (!touchStart || e.pointerType !== "touch") return;
    const dx = e.clientX - touchStart.x;
    const dy = e.clientY - touchStart.y;
    const dt = Date.now() - touchStart.t;
    touchStart = null;
    if (mapOpen || overviewOpen || Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4 || dt > 700) return;
    if (dx < 0) nextSlide(); else prevSlide();
    bumpChrome();
  }, { passive: true });

  /* ---------- wire up ------------------------------------------------------ */
  function init() {
    applyTheme(initialTheme(), false);
    scaleStage();
    buildOverview();
    updateNotes();

    const initial = readHash();
    if (initial && initial !== 0) {
      slides[0].classList.remove("active");
      slides[initial].classList.add("active");
      current = initial;
      slides[0].classList.remove("active");
    } else {
      current = 0;
    }
    updateUI();
    requestAnimationFrame(() => {
      scaleStage();
      scaleThumbs();
    });
    bumpChrome();

    $("#btnPrev").addEventListener("click", () => { prevSlide(); bumpChrome(); });
    $("#btnNext").addEventListener("click", () => { nextSlide(); bumpChrome(); });
    $("#btnOverview").addEventListener("click", () => { setOverview(!overviewOpen); bumpChrome(); });
    $("#btnNotes").addEventListener("click", () => { setNotes(!notesOpen); bumpChrome(); });
    $("#btnHelp").addEventListener("click", () => { setHelp(!helpOpen); bumpChrome(); });
    $("#btnFull").addEventListener("click", toggleFullscreen);
    btnTheme.addEventListener("click", cycleTheme);
    btnMap.addEventListener("click", toggleMap);
    buildFxTabs();
    $$(".feat-card[data-preview]", stage).forEach((card) => {
      card.addEventListener("click", () => openPreview(card.dataset.preview));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          openPreview(card.dataset.preview);
        }
      });
    });
    $$("[data-fx-close]", fxModal).forEach((el) => el.addEventListener("click", closePreview));
    fxGo.addEventListener("click", () => {
      const target = FX[fxCurrent] ? FX[fxCurrent].slide : null;
      fxLastFocus = null;
      closePreview();
      if (typeof target === "number") goTo(target);
    });
    window.addEventListener("message", (e) => {
      if (fxOpen && e.data && e.data.type === "fx-close") closePreview();
    });
    mapFitBtn.addEventListener("click", () => { mapFitAll(true); bumpChrome(); });
    mapExitBtn.addEventListener("click", () => closeMap());
    mapMode.addEventListener("click", (e) => {
      if (e.target.closest(".map-hud") || e.target.closest(".map-slide")) return;
      mapFitAll(true);
      bumpChrome();
    });
    demoBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        setDemo(!demoOpen);
        bumpChrome();
      });
    });
    dpClose.addEventListener("click", () => setDemo(false));
    dpCopy.addEventListener("click", copyPrompt);
    ovClose.addEventListener("click", () => setOverview(false));
    overview.addEventListener("click", (e) => {
      if (e.target === overview) setOverview(false);
    });
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointermove", bumpChrome, { passive: true });
    document.addEventListener("pointerdown", bumpChrome, { passive: true });
    document.addEventListener("fullscreenchange", () => {
      window.setTimeout(() => {
        scaleStage();
        if (mapOpen) {
          if (mapFitMode) mapFitAll(false);
          else mapFocus(mapIndex, false);
        }
      }, 80);
    });
    window.addEventListener("resize", () => {
      scaleStage();
      scaleThumbs();
      if (mapOpen) {
        if (mapFitMode) mapFitAll(false);
        else mapFocus(mapIndex, false);
      }
    });
    window.addEventListener("hashchange", () => {
      const idx = readHash();
      if (idx === null) return;
      if (mapOpen) {
        mapIndex = idx;
        mapFocus(idx, true);
        return;
      }
      if (idx !== current) goTo(idx, { hash: false });
    });
  }

  init();
})();
