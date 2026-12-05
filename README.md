# Full-Stack Agent Skills

Bộ **AI Agent Skills** tinh gọn, chuẩn hóa theo đặc tả mở [**Agent Skills (`agentskills.io`)**](https://agentskills.io), được nghiên cứu và chọn lọc dành riêng cho **Full-Stack Developer**.

Tương thích hoàn toàn với **Claude Code**, **Cursor**, **Antigravity**, **OpenAI Codex**, **Gemini CLI**, **GitHub Copilot**, và **OpenCode**.

---

## Tại sao có repo này?

Thay vì cài hàng trăm skill rời rạc, trùng lặp hoặc nặng về domain không dùng tới (gây phình context và xung đột trigger), bộ skill này được tổng hợp có chọn lọc từ các repository hàng đầu cộng đồng (`thanhdat2508/agent-skills`, `obra/superpowers`, `addyosmani/agent-skills`, `mattpocock/skills`, `vercel-labs/agent-skills`, `pbakaus/impeccable`, `supabase/agent-skills`, `Jeffallan/claude-skills`, `DietrichGebert/ponytail`) và viết lại thành **14 skill cốt lõi — không chồng chéo — bao phủ trọn vòng đời Full-Stack**.

Xem phân tích so sánh chi tiết tại [`RESEARCH.md`](./RESEARCH.md).

### Nguyên tắc thiết kế
- **Progressive Disclosure:** Mỗi `SKILL.md` ngắn gọn (~60–110 dòng), chỉ nạp checklist/template chuyên sâu trong `references/` khi thật sự cần để tiết kiệm token.
- **Zero Overlap:** Mỗi skill đảm nhiệm một trách nhiệm rõ ràng với `description` định nghĩa chính xác khi nào nên kích hoạt.
- **Evidence-Driven:** Mọi skill đều có anti-patterns cụ thể và cổng kiểm chứng (verification gate) trước khi báo hoàn thành.

---

## Danh mục 14 Skills

### 1. Engineering Workflow & Discipline (Quy trình & Kỷ luật kỹ thuật)
| Skill | Mục đích | Tài liệu tham khảo |
| :--- | :--- | :--- |
| [`spec-and-plan`](./skills/spec-and-plan/SKILL.md) | Hỏi ngược làm rõ yêu cầu, viết spec ngắn gọn và chia nhỏ kế hoạch triển khai trước khi code | [`spec-template.md`](./skills/spec-and-plan/references/spec-template.md) |
| [`systematic-debugging`](./skills/systematic-debugging/SKILL.md) | Debug 4 bước tìm nguyên nhân gốc (root cause), cấm đoán mò, bắt buộc viết regression test | — |
| [`tdd-and-testing`](./skills/tdd-and-testing/SKILL.md) | TDD (Red-Green-Refactor) & Testing Trophy (Unit, API Integration, Testing Library, Playwright E2E) | [`testing-patterns.md`](./skills/tdd-and-testing/references/testing-patterns.md) |
| [`post-task-verification`](./skills/post-task-verification/SKILL.md) | Cổng nghiệm thu sau khi AI code xong: kiểm chứng tĩnh, smoke test BE API/DB & test FE trên trình duyệt thật | [`verification-checklist.md`](./skills/post-task-verification/references/verification-checklist.md) |
| [`code-review-and-refactor`](./skills/code-review-and-refactor/SKILL.md) | Review PR theo cấp độ Staff Engineer (Blocker/Major/Nit), chống over-engineering (YAGNI) | — |
| [`session-handoff`](./skills/session-handoff/SKILL.md) | Đóng gói trạng thái công việc, quyết định kiến trúc và bước tiếp theo khi đổi session | — |

### 2. Frontend & UI/UX Craft (Giao diện & Hiệu năng Web)
| Skill | Mục đích | Tài liệu tham khảo |
| :--- | :--- | :--- |
| [`typescript-strict`](./skills/typescript-strict/SKILL.md) | TypeScript strict, cấm `any`, discriminated unions, validate runtime ở boundary bằng Zod/Valibot | — |
| [`react-nextjs-architecture`](./skills/react-nextjs-architecture/SKILL.md) | React 19 / Next.js App Router, ranh giới Server/Client, triệt tiêu waterfall, composition, Core Web Vitals | [`performance-checklist.md`](./skills/react-nextjs-architecture/references/performance-checklist.md) |
| [`frontend-design-craft`](./skills/frontend-design-craft/SKILL.md) | Chống UI "AI slop": design tokens, typography, WCAG AA accessibility, đủ 5 trạng thái UI | [`ui-audit-checklist.md`](./skills/frontend-design-craft/references/ui-audit-checklist.md) |

### 3. Backend, API & Database (Hệ thống, Dữ liệu & Bảo mật)
| Skill | Mục đích | Tài liệu tham khảo |
| :--- | :--- | :--- |
| [`backend-api-design`](./skills/backend-api-design/SKILL.md) | Kiến trúc phân tầng sạch (NestJS/Node/FastAPI), REST contract, DTO, pagination, idempotency | [`api-standards.md`](./skills/backend-api-design/references/api-standards.md) |
| [`postgres-and-database`](./skills/postgres-and-database/SKILL.md) | Thiết kế schema Postgres, migration zero-downtime, `EXPLAIN ANALYZE`, chống N+1, locks & RLS | [`query-optimization.md`](./skills/postgres-and-database/references/query-optimization.md) |
| [`security-and-auth`](./skills/security-and-auth/SKILL.md) | OWASP Top 10, chống BOLA/IDOR, Auth/Session/JWT an toàn, chống SSRF/XSS/SQLi & rò rỉ secrets | [`security-checklist.md`](./skills/security-and-auth/references/security-checklist.md) |

### 4. DevOps & Delivery (Hạ tầng & Phát hành)
| Skill | Mục đích | Tài liệu tham khảo |
| :--- | :--- | :--- |
| [`devops-and-ci-cd`](./skills/devops-and-ci-cd/SKILL.md) | Multi-stage Dockerfile non-root, GitHub Actions CI nhanh & an toàn, cấu hình 12-factor | [`dockerfile-patterns.md`](./skills/devops-and-ci-cd/references/dockerfile-patterns.md) |
| [`git-workflow-and-release`](./skills/git-workflow-and-release/SKILL.md) | Atomic Conventional Commits, PR rõ ràng, nhánh sạch, gắn tag SemVer & rollback an toàn | — |

---

## Cài đặt & Sử dụng

### Cách 1: Dùng script cài đặt nhanh đi kèm

**Windows (PowerShell):**
```powershell
# Cài global cho Antigravity (~/.gemini/config/skills)
.\install.ps1 -Target antigravity

# Cài global cho Claude Code (~/.claude/skills)
.\install.ps1 -Target claude

# Cài global cho Cursor (~/.cursor/skills)
.\install.ps1 -Target cursor

# Cài trực tiếp vào một project cụ thể (<project>/.agent/skills)
.\install.ps1 -Target project -ProjectPath "D:\projects\my-app"
```

**macOS / Linux (Bash):**
```bash
chmod +x install.sh
./install.sh --target claude        # ~/.claude/skills
./install.sh --target cursor        # ~/.cursor/skills
./install.sh --target antigravity   # ~/.gemini/config/skills
./install.sh --target codex         # ~/.codex/skills
./install.sh --target project --project-path /path/to/my-app
```

### Cách 2: Cài qua `npx skills` (sau khi push repo lên GitHub của bạn)
```bash
npx skills add <your-github-username>/fullstack-agent-skills
```

---

## Kiểm tra chất lượng Skills (Validator)

Repo đi kèm script kiểm tra tự động chuẩn `agentskills.io` (frontmatter, khớp tên thư mục, độ dài `description`, kiểm tra đường dẫn `references/`):

```bash
node scripts/validate-skills.mjs
```

---

## Đưa lên GitHub cá nhân

```bash
git remote add origin https://github.com/<your-username>/fullstack-agent-skills.git
git branch -M main
git push -u origin main
```

## License

MIT — Tự do tùy chỉnh, mở rộng theo tech stack riêng của bạn.
