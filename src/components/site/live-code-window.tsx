import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, MoonStar, Play, RotateCw, SunMedium, Terminal } from "lucide-react";
import { useSite, type Locale } from "@/lib/site-context";
import { cn } from "@/lib/utils";

type TokenKind = "kw" | "fn" | "str" | "num" | "type" | "comment" | "plain";

type CodeLine = Array<{ text: string; kind?: TokenKind }>;

type ScriptTab = {
  id: string;
  filename: string;
  badge: string;
  lines: CodeLine[];
  logs: Array<{ time: string; message: string; accent?: boolean }>;
};

const tokenClasses: Record<TokenKind, string> = {
  kw: "text-[var(--syntax-kw)] font-medium",
  fn: "text-[var(--syntax-fn)]",
  str: "text-[var(--syntax-str)]",
  num: "text-[var(--syntax-num)]",
  type: "text-[var(--syntax-type)]",
  comment: "text-muted-foreground/65 italic",
  plain: "text-foreground/90",
};

const scriptsByLocale: Record<Locale, ScriptTab[]> = {
  en: [
    {
      id: "workflow",
      filename: "rivora.workflow.ts",
      badge: "CRM + Bot",
      lines: [
        [{ text: "// Auto-qualify & route inbound leads", kind: "comment" }],
        [
          { text: "import ", kind: "kw" },
          { text: "{ rivora, telegram, payme } ", kind: "plain" },
          { text: "from ", kind: "kw" },
          { text: '"@rivora/core"', kind: "str" },
          { text: ";", kind: "plain" },
        ],
        [
          { text: "export const ", kind: "kw" },
          { text: "pipeline ", kind: "plain" },
          { text: "= ", kind: "plain" },
          { text: "rivora.flow", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
        [
          { text: "  languages: ", kind: "plain" },
          { text: '["uz", "ru", "en"]', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  aiScore: ", kind: "plain" },
          { text: "await ", kind: "kw" },
          { text: "rivora.qualify", kind: "fn" },
          { text: "(lead, { threshold: ", kind: "plain" },
          { text: "85", kind: "num" },
          { text: " }),", kind: "plain" },
        ],
        [
          { text: "  notify: ", kind: "plain" },
          { text: "await ", kind: "kw" },
          { text: "telegram.dispatch", kind: "fn" },
          { text: "(", kind: "plain" },
          { text: '"#sales-tashkent"', kind: "str" },
          { text: "),", kind: "plain" },
        ],
        [
          { text: "  checkout: ", kind: "plain" },
          { text: "payme.createLink", kind: "fn" },
          { text: "(lead.plan),", kind: "plain" },
        ],
        [{ text: "});", kind: "plain" }],
      ],
      logs: [
        { time: "00.14s", message: "Lead captured from web + Telegram (UZ)" },
        { time: "00.38s", message: "AI scored intent 94/100 -> Growth tier", accent: true },
        { time: "00.79s", message: "Manager alerted & booking slot synced" },
      ],
    },
    {
      id: "agent",
      filename: "ai-agent.ts",
      badge: "24/7 AI",
      lines: [
        [{ text: "// Multilingual neural triage engine", kind: "comment" }],
        [
          { text: "const ", kind: "kw" },
          { text: "agent: ", kind: "plain" },
          { text: "RivoraAgent ", kind: "type" },
          { text: "= ", kind: "plain" },
          { text: "createAgent", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
        [
          { text: "  model: ", kind: "plain" },
          { text: '"rivora-neural-v4"', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  knowledge: [", kind: "plain" },
          { text: '"price-list.pdf"', kind: "str" },
          { text: ", ", kind: "plain" },
          { text: '"doctors.db"', kind: "str" },
          { text: "],", kind: "plain" },
        ],
        [
          { text: "  maxLatencyMs: ", kind: "plain" },
          { text: "800", kind: "num" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  onBooked: ", kind: "plain" },
          { text: "(slot) => ", kind: "kw" },
          { text: "crm.confirmVisit", kind: "fn" },
          { text: "(slot),", kind: "plain" },
        ],
        [{ text: "});", kind: "plain" }],
      ],
      logs: [
        { time: "00.19s", message: 'Detected Uzbek query: "Qabulga yozilish"' },
        { time: "00.52s", message: "Matched Dr. Karimov · 15:00 tomorrow", accent: true },
        { time: "00.80s", message: "Confirmed & queued 24h Telegram reminder" },
      ],
    },
    {
      id: "erp",
      filename: "erp-sync.ts",
      badge: "ERP Sync",
      lines: [
        [{ text: "// Real-time multi-branch stock & P&L", kind: "comment" }],
        [
          { text: "await ", kind: "kw" },
          { text: "erp.watchInventory", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
        [
          { text: "  branches: ", kind: "plain" },
          { text: '["Tashkent-HQ", "Samarkand"]', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  minStockAlert: ", kind: "plain" },
          { text: "15", kind: "num" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  reconcileWith: ", kind: "plain" },
          { text: '["1C", "Payme", "Click"]', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  dailyDigest: ", kind: "plain" },
          { text: "telegram.sendOwnerReport", kind: "fn" },
          { text: ",", kind: "plain" },
        ],
        [{ text: "});", kind: "plain" }],
      ],
      logs: [
        { time: "00.22s", message: "Synced 1,420 SKUs across 2 warehouses" },
        { time: "00.49s", message: "Auto-reorder created for SKU #409", accent: true },
        { time: "00.74s", message: "Executive P&L snapshot sent at 09:00" },
      ],
    },
  ],
  ru: [
    {
      id: "workflow",
      filename: "rivora.workflow.ts",
      badge: "CRM + Бот",
      lines: [
        [{ text: "// Авто-квалификация и маршрут лидов", kind: "comment" }],
        [
          { text: "import ", kind: "kw" },
          { text: "{ rivora, telegram, payme } ", kind: "plain" },
          { text: "from ", kind: "kw" },
          { text: '"@rivora/core"', kind: "str" },
          { text: ";", kind: "plain" },
        ],
        [
          { text: "export const ", kind: "kw" },
          { text: "pipeline ", kind: "plain" },
          { text: "= ", kind: "plain" },
          { text: "rivora.flow", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
        [
          { text: "  languages: ", kind: "plain" },
          { text: '["uz", "ru", "en"]', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  aiScore: ", kind: "plain" },
          { text: "await ", kind: "kw" },
          { text: "rivora.qualify", kind: "fn" },
          { text: "(lead, { threshold: ", kind: "plain" },
          { text: "85", kind: "num" },
          { text: " }),", kind: "plain" },
        ],
        [
          { text: "  notify: ", kind: "plain" },
          { text: "await ", kind: "kw" },
          { text: "telegram.dispatch", kind: "fn" },
          { text: "(", kind: "plain" },
          { text: '"#sales-tashkent"', kind: "str" },
          { text: "),", kind: "plain" },
        ],
        [
          { text: "  checkout: ", kind: "plain" },
          { text: "payme.createLink", kind: "fn" },
          { text: "(lead.plan),", kind: "plain" },
        ],
        [{ text: "});", kind: "plain" }],
      ],
      logs: [
        { time: "00.14s", message: "Заявка принята с сайта и Telegram (RU/UZ)" },
        { time: "00.38s", message: "AI оценил запрос на 94/100 -> тариф Growth", accent: true },
        { time: "00.79s", message: "Менеджер уведомлён, слот в CRM создан" },
      ],
    },
    {
      id: "agent",
      filename: "ai-agent.ts",
      badge: "24/7 AI",
      lines: [
        [{ text: "// Мультиязычный нейро-ассистент", kind: "comment" }],
        [
          { text: "const ", kind: "kw" },
          { text: "agent: ", kind: "plain" },
          { text: "RivoraAgent ", kind: "type" },
          { text: "= ", kind: "plain" },
          { text: "createAgent", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
        [
          { text: "  model: ", kind: "plain" },
          { text: '"rivora-neural-v4"', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  knowledge: [", kind: "plain" },
          { text: '"price-list.pdf"', kind: "str" },
          { text: ", ", kind: "plain" },
          { text: '"doctors.db"', kind: "str" },
          { text: "],", kind: "plain" },
        ],
        [
          { text: "  maxLatencyMs: ", kind: "plain" },
          { text: "800", kind: "num" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  onBooked: ", kind: "plain" },
          { text: "(slot) => ", kind: "kw" },
          { text: "crm.confirmVisit", kind: "fn" },
          { text: "(slot),", kind: "plain" },
        ],
        [{ text: "});", kind: "plain" }],
      ],
      logs: [
        { time: "00.19s", message: 'Запрос на узбекском: "Qabulga yozilish"' },
        { time: "00.52s", message: "Подобран Др. Каримов · 15:00 завтра", accent: true },
        { time: "00.80s", message: "Запись подтверждена, напоминание за 24ч" },
      ],
    },
    {
      id: "erp",
      filename: "erp-sync.ts",
      badge: "ERP Sync",
      lines: [
        [{ text: "// Склад по филиалам и P&L онлайн", kind: "comment" }],
        [
          { text: "await ", kind: "kw" },
          { text: "erp.watchInventory", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
        [
          { text: "  branches: ", kind: "plain" },
          { text: '["Tashkent-HQ", "Samarkand"]', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  minStockAlert: ", kind: "plain" },
          { text: "15", kind: "num" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  reconcileWith: ", kind: "plain" },
          { text: '["1C", "Payme", "Click"]', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  dailyDigest: ", kind: "plain" },
          { text: "telegram.sendOwnerReport", kind: "fn" },
          { text: ",", kind: "plain" },
        ],
        [{ text: "});", kind: "plain" }],
      ],
      logs: [
        { time: "00.22s", message: "Синхронизировано 1,420 SKU на 2 складах" },
        { time: "00.49s", message: "Автозаказ создан по SKU #409", accent: true },
        { time: "00.74s", message: "Сводка P&L отправлена руководителю" },
      ],
    },
  ],
  uz: [
    {
      id: "workflow",
      filename: "rivora.workflow.ts",
      badge: "CRM + Bot",
      lines: [
        [{ text: "// Lidlarni avto-saralash va yo‘naltirish", kind: "comment" }],
        [
          { text: "import ", kind: "kw" },
          { text: "{ rivora, telegram, payme } ", kind: "plain" },
          { text: "from ", kind: "kw" },
          { text: '"@rivora/core"', kind: "str" },
          { text: ";", kind: "plain" },
        ],
        [
          { text: "export const ", kind: "kw" },
          { text: "pipeline ", kind: "plain" },
          { text: "= ", kind: "plain" },
          { text: "rivora.flow", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
        [
          { text: "  languages: ", kind: "plain" },
          { text: '["uz", "ru", "en"]', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  aiScore: ", kind: "plain" },
          { text: "await ", kind: "kw" },
          { text: "rivora.qualify", kind: "fn" },
          { text: "(lead, { threshold: ", kind: "plain" },
          { text: "85", kind: "num" },
          { text: " }),", kind: "plain" },
        ],
        [
          { text: "  notify: ", kind: "plain" },
          { text: "await ", kind: "kw" },
          { text: "telegram.dispatch", kind: "fn" },
          { text: "(", kind: "plain" },
          { text: '"#sales-tashkent"', kind: "str" },
          { text: "),", kind: "plain" },
        ],
        [
          { text: "  checkout: ", kind: "plain" },
          { text: "payme.createLink", kind: "fn" },
          { text: "(lead.plan),", kind: "plain" },
        ],
        [{ text: "});", kind: "plain" }],
      ],
      logs: [
        { time: "00.14s", message: "Sayt va Telegramdan murojaat olindi (UZ)" },
        { time: "00.38s", message: "AI bahosi 94/100 -> Growth tarifi", accent: true },
        { time: "00.79s", message: "Menejer ogohlantirildi, CRMga yozildi" },
      ],
    },
    {
      id: "agent",
      filename: "ai-agent.ts",
      badge: "24/7 AI",
      lines: [
        [{ text: "// Ko‘p tilli neyro-yordamchi", kind: "comment" }],
        [
          { text: "const ", kind: "kw" },
          { text: "agent: ", kind: "plain" },
          { text: "RivoraAgent ", kind: "type" },
          { text: "= ", kind: "plain" },
          { text: "createAgent", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
        [
          { text: "  model: ", kind: "plain" },
          { text: '"rivora-neural-v4"', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  knowledge: [", kind: "plain" },
          { text: '"price-list.pdf"', kind: "str" },
          { text: ", ", kind: "plain" },
          { text: '"doctors.db"', kind: "str" },
          { text: "],", kind: "plain" },
        ],
        [
          { text: "  maxLatencyMs: ", kind: "plain" },
          { text: "800", kind: "num" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  onBooked: ", kind: "plain" },
          { text: "(slot) => ", kind: "kw" },
          { text: "crm.confirmVisit", kind: "fn" },
          { text: "(slot),", kind: "plain" },
        ],
        [{ text: "});", kind: "plain" }],
      ],
      logs: [
        { time: "00.19s", message: 'O‘zbek tilida so‘rov: "Qabulga yozilish"' },
        { time: "00.52s", message: "Dr. Karimov · ertaga 15:00 tanlandi", accent: true },
        { time: "00.80s", message: "Qabul tasdiqlandi, 24s eslatma qo‘yildi" },
      ],
    },
    {
      id: "erp",
      filename: "erp-sync.ts",
      badge: "ERP Sync",
      lines: [
        [{ text: "// Filiallar ombori va P&L nazorati", kind: "comment" }],
        [
          { text: "await ", kind: "kw" },
          { text: "erp.watchInventory", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
        [
          { text: "  branches: ", kind: "plain" },
          { text: '["Tashkent-HQ", "Samarkand"]', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  minStockAlert: ", kind: "plain" },
          { text: "15", kind: "num" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  reconcileWith: ", kind: "plain" },
          { text: '["1C", "Payme", "Click"]', kind: "str" },
          { text: ",", kind: "plain" },
        ],
        [
          { text: "  dailyDigest: ", kind: "plain" },
          { text: "telegram.sendOwnerReport", kind: "fn" },
          { text: ",", kind: "plain" },
        ],
        [{ text: "});", kind: "plain" }],
      ],
      logs: [
        { time: "00.22s", message: "2 ta omborda 1,420 SKU sinxronlandi" },
        { time: "00.49s", message: "SKU #409 uchun avto-buyurtma yaratildi", accent: true },
        { time: "00.74s", message: "Rahbarga kunlik P&L hisoboti yuborildi" },
      ],
    },
  ],
};

export function LiveCodeWindow() {
  const { locale, theme } = useSite();
  const tabs = scriptsByLocale[locale];
  const [activeTabId, setActiveTabId] = useState("workflow");
  const [activeLine, setActiveLine] = useState(2);
  const [runNonce, setRunNonce] = useState(0);

  const script = tabs.find((t) => t.id === activeTabId) ?? tabs[0]!;

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveLine((prev) => (prev + 1) % script.lines.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, [script.lines.length, activeTabId, runNonce]);

  const replayExecution = () => {
    setActiveLine(0);
    setRunNonce((n) => n + 1);
  };

  const visibleLogCount = Math.max(
    1,
    Math.min(
      script.logs.length,
      Math.ceil(((activeLine + 1) / script.lines.length) * script.logs.length),
    ),
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Ambient copper & cyan glow behind IDE */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-75 blur-2xl"
        style={{
          background:
            "radial-gradient(60% 60% at 25% 20%, oklch(0.74 0.175 52 / 0.26), transparent 70%), radial-gradient(60% 60% at 85% 80%, oklch(0.79 0.135 202 / 0.22), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div
        className="glass relative overflow-hidden rounded-2xl border border-border"
        style={{ backgroundColor: "var(--surface-code)" }}
      >
        {/* Top animated specular line */}
        <div
          className="pointer-events-none absolute inset-x-10 top-0 h-px opacity-85"
          style={{ backgroundImage: "var(--gradient-brand)" }}
          aria-hidden="true"
        />

        {/* IDE Titlebar & File Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-[var(--surface-hover-tint)] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-rose-500/80" />
            <span className="size-2.5 rounded-full bg-amber-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {tabs.map((tab) => {
              const selected = tab.id === script.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTabId(tab.id);
                    setActiveLine(1);
                  }}
                  className={cn(
                    "relative shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors",
                    selected ? "text-foreground" : "text-muted-foreground/75 hover:text-foreground",
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="ide-file-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-primary/35 bg-primary/14"
                    />
                  ) : null}
                  <span className="relative">{tab.filename}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={replayExecution}
            aria-label="Replay execution"
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border bg-card/80 px-2 py-1 font-mono text-[10px] text-primary transition-colors hover:border-primary/50 hover:bg-primary/15"
          >
            <Play className="size-2.5 fill-current" />
            Run
          </button>
        </div>

        {/* Code Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${locale}-${script.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="px-3 py-4 font-mono text-[11.5px] leading-relaxed sm:px-4 sm:text-[12.5px]"
          >
            {script.lines.map((tokens, idx) => {
              const isActive = idx === activeLine;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveLine(idx)}
                  className={cn(
                    "relative flex w-full cursor-pointer items-start rounded-md px-2 py-0.5 text-left transition-colors duration-200",
                    isActive ? "bg-primary/[0.12]" : "hover:bg-[var(--surface-hover-tint)]",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="ide-active-line-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-y-0.5 left-0 w-0.5 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)]"
                    />
                  ) : null}
                  <span className="w-7 shrink-0 select-none text-[10.5px] text-muted-foreground/45">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 whitespace-pre-wrap break-words">
                    {tokens.map((tok, ti) => (
                      <span key={ti} className={tokenClasses[tok.kind ?? "plain"]}>
                        {tok.text}
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Live Output Terminal Drawer */}
        <div
          className="border-t border-border px-4 py-3 font-mono text-[11px]"
          style={{ backgroundColor: "var(--surface-terminal)" }}
        >
          <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="size-3 text-accent" />
              rivora-{theme} · {script.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--syntax-str)]">
              {theme === "dark" ? (
                <MoonStar className="size-3" />
              ) : (
                <SunMedium className="size-3" />
              )}
              <RotateCw className="size-2.5 animate-spin" style={{ animationDuration: "5s" }} />
              {theme === "dark" ? "autonomous" : "daylight-ui"}
            </span>
          </div>

          <div className="space-y-1.5">
            {script.logs.slice(0, visibleLogCount).map((entry) => (
              <motion.div
                key={`${script.id}-${runNonce}-${entry.time}`}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2"
              >
                <CheckCircle2
                  className={cn("size-3 shrink-0", entry.accent ? "text-primary" : "text-accent")}
                />
                <span className="text-muted-foreground/60">[{entry.time}]</span>
                <span
                  className={cn(
                    "truncate",
                    entry.accent ? "text-foreground font-medium" : "text-muted-foreground",
                  )}
                >
                  {entry.message}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
