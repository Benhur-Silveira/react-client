import { useState, useRef, useEffect } from "react";
import { dayjs } from "../../../utils/date";
import "./datepicker.scss";

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];
const DAYS_SHORT = ["D", "S", "T", "Q", "Q", "S", "S"];
const YEARS = Array.from({ length: 20 }, (_, i) => 2015 + i);

function useNearEdges(ref, distance = 20) {
  const [edges, setEdges] = useState({
    top: false,
    right: false,
    bottom: false,
    left: false,
  });

  useEffect(() => {
    const checkEdges = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();

      setEdges({
        top: rect.top <= distance,
        left: rect.left <= distance,
        right: rect.right >= window.innerWidth - distance,
        bottom: rect.bottom >= window.innerHeight - distance,
        distanteBottom: window.innerHeight - rect.bottom,
      });
    };

    checkEdges();

    window.addEventListener("resize", checkEdges);
    window.addEventListener("scroll", checkEdges);

    return () => {
      window.removeEventListener("resize", checkEdges);
      window.removeEventListener("scroll", checkEdges);
    };
  }, [ref, distance]);

  return edges;
}

function buildCalendarDays(year, month) {
  const firstDay = dayjs(new Date(year, month, 1)).day();
  const daysInMonth = dayjs(new Date(year, month, 1)).daysInMonth();
  const prevMonthDays = dayjs(new Date(year, month, 0)).daysInMonth();
  const cells = [];
  for (let i = firstDay - 1; i >= 0; i--)
    cells.push({ day: prevMonthDays - i, current: false });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, current: true });
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) cells.push({ day: d, current: false });
  return cells;
}

function CalendarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1.5" y="2.5" width="13" height="12" rx="2" />
      <path d="M1.5 6.5h13" />
      <path d="M5 1v3M11 1v3" />
      <rect
        x="4"
        y="9"
        width="2"
        height="2"
        rx="0.5"
        fill="currentColor"
        stroke="none"
      />
      <rect
        x="7"
        y="9"
        width="2"
        height="2"
        rx="0.5"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7.5 2L4 6l3.5 4" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 2L8 6l-3.5 4" />
    </svg>
  );
}

const FOCUSABLE =
  "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), " +
  'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function trapFocus(panelEl, e) {
  const nodes = Array.from(panelEl.querySelectorAll(FOCUSABLE));
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (e.key !== "Tab") return;
  if (e.shiftKey) {
    if (document.activeElement === first) {
      e.preventDefault();
      last.focus();
    }
  } else {
    if (document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

export default function DatePicker({ label = "Data de alteração", onChange }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [pending, setPending] = useState(null);
  const [viewYear, setViewYear] = useState(dayjs().year());
  const [viewMonth, setViewMonth] = useState(dayjs().month());

  const [height, setHeight] = useState(0);

  const panelRef = useRef(null);
  const rootRef = useRef(null);
  const previousFocus = useRef(null);

  const today = dayjs();
  const cells = buildCalendarDays(viewYear, viewMonth);

  useEffect(() => {
    function handleClick(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
        setPending(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    if (open) {
      previousFocus.current = document.activeElement;
      // Pequeno delay para garantir que o painel está montado
      requestAnimationFrame(() => {
        const first = panelRef.current?.querySelector(FOCUSABLE);
        (first ?? panelRef.current)?.focus();
      });
    } else {
      previousFocus.current?.focus();
    }
  }, [open]);

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      setOpen(false);
      setPending(null);
    } else {
      trapFocus(panelRef.current, e);
    }
  }

  function handleTriggerKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((v) => !v);
      if (!open && selected) setPending(selected);
    }
  }

  function handleDayClick(cell) {
    if (!cell.current) return;
    const d = dayjs(new Date(viewYear, viewMonth, cell.day));
    setPending(d);
  }

  function handleConfirm() {
    if (pending) {
      setSelected(pending);
      onChange?.(pending.format("DD/MM/YYYY"));
    }
    setOpen(false);
    setPending(null);
  }

  function handleClear() {
    setPending(null);
    setSelected(null);
    onChange?.(null);
    setOpen(false);
  }

  function handleToday() {
    setViewYear(today.year());
    setViewMonth(today.month());
    setPending(today);
  }

  function prevMonth() {
    const d = dayjs(new Date(viewYear, viewMonth, 1)).subtract(1, "month");
    setViewYear(d.year());
    setViewMonth(d.month());
  }

  function nextMonth() {
    const d = dayjs(new Date(viewYear, viewMonth, 1)).add(1, "month");
    setViewYear(d.year());
    setViewMonth(d.month());
  }

  const displayValue = selected ? selected.format("DD/MM/YYYY") : null;
  const active = pending || selected;

  useEffect(() => {
    if (panelRef.current) {
      setHeight(panelRef.current.offsetHeight + 20);
    }
  }, [open]);

  const { bottom, distanteBottom } = useNearEdges(rootRef, height || 20);

  return (
    <div className="dp-root" ref={rootRef}>
      {label && <span className="dp-label">{label}</span>}
      <div
        tabIndex={0}
        role="button"
        aria-haspopup="grid"
        aria-expanded={open}
        className={`dp-input-wrap${open ? " open" : ""}`}
        onKeyDown={handleTriggerKeyDown}
        onClick={() => {
          setOpen((v) => !v);
          if (!open && selected) setPending(selected);
        }}
      >
        <span className={`dp-input-text${!displayValue ? " placeholder" : ""}`}>
          {displayValue || "DD/MM/AAAA"}
        </span>
        <span className="dp-icon">
          <CalendarIcon />
        </span>
      </div>

      {open && (
        <div
          className="dp-panel"
          ref={panelRef}
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          data-bottom={bottom}
          style={{ "--distante-bottom": `${distanteBottom - height + 40}px` }}
        >
          <div className="dp-nav">
            <div className="dp-select-group">
              <label className="dp-select-button">
                <span className="dp-select-label">{MONTHS[viewMonth]}</span>
                <span className="material-symbols-outlined dp-select-icon">
                  expand_more
                </span>
                <select
                  value={viewMonth}
                  onChange={(e) => setViewMonth(Number(e.target.value))}
                >
                  {MONTHS.map((m, i) => (
                    <option key={m} value={i}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>
              <label className="dp-select-button">
                <span className="dp-select-label">{viewYear}</span>
                <span className="material-symbols-outlined dp-select-icon">
                  expand_more
                </span>
                <select
                  value={viewYear}
                  onChange={(e) => setViewYear(Number(e.target.value))}
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="dp-nav-arrows">
              <button className="dp-arrow" type="button" onClick={prevMonth}>
                <ChevronLeft />
              </button>
              <button className="dp-today-btn" type="button" onClick={handleToday}>
                HOJE
              </button>
              <button className="dp-arrow" type="button" onClick={nextMonth}>
                <ChevronRight />
              </button>
            </div>
          </div>

          <div className="dp-grid" role="grid">
            {DAYS_SHORT.map((d, i) => (
              <div key={i} className="dp-weekday" role="columnheader">
                {d}
              </div>
            ))}
            {cells.map((cell, i) => {
              const cellDate = dayjs(
                new Date(
                  viewYear,
                  viewMonth + (cell.current ? 0 : cell.day > 20 ? -1 : 1),
                  cell.day,
                ),
              );
              const isToday = cellDate.isSame(today, "day");
              const isSelected =
                active && cellDate.isSame(active, "day") && cell.current;
              return (
                <div
                  key={i}
                  role="gridcell"
                  aria-selected={isSelected}
                  tabIndex={cell.current ? 0 : -1}
                  className={[
                    "dp-day",
                    !cell.current ? "other-month" : "",
                    isToday && cell.current ? "today" : "",
                    isSelected ? "selected" : "",
                  ].join(" ")}
                  onClick={() => handleDayClick(cell)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleDayClick(cell);
                    }
                  }}
                >
                  {cell.day}
                </div>
              );
            })}
          </div>

          <div className="dp-footer">
            <button className="dp-btn secondary" onClick={handleClear}>
              Limpar
            </button>
            <button
              className="dp-btn primary"
              onClick={handleConfirm}
              disabled={!pending}
            >
              Confirmar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
