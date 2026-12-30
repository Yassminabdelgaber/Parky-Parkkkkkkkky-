import { useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import Reveal from "./Reveal/Reveal.jsx";
import CountUp from "./CountUp/CountUp.jsx";
import { SAMPLE_DASHBOARD_DATA } from "../data/sampleDashboard.js";
import "./OwnerDashboardPreview.css";

const FLOOR_KEYS = Object.keys(SAMPLE_DASHBOARD_DATA.floors);
const STATUS_CYCLE = ["available", "reserved", "occupied"];
const FILTERS = ["all", "available", "occupied", "reserved"];

function cloneInitialFloors() {
  return Object.fromEntries(
    FLOOR_KEYS.map((key) => [
      key,
      SAMPLE_DASHBOARD_DATA.floors[key].map((bay) => ({ ...bay })),
    ])
  );
}

export default function OwnerDashboardPreview() {
  const { t, isRTL } = useLang();
  const d = t.ownerOverview.dashboard;

  const [floorsState, setFloorsState] = useState(cloneInitialFloors);
  const [activeFloor, setActiveFloor] = useState("A");
  const [selectedBayId, setSelectedBayId] = useState("A-02");
  const [statusFilter, setStatusFilter] = useState("all");
  const [activeHourIndex, setActiveHourIndex] = useState(4); // 16:00 peak
  const [toast, setToast] = useState(null);
  const [isModified, setIsModified] = useState(false);
  const toastTimerRef = useRef(0);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

  const floorBays = floorsState[activeFloor];

  const stats = useMemo(() => {
    const allBays = FLOOR_KEYS.flatMap((key) => floorsState[key]);
    const totalCapacity = allBays.length;
    const totalOccupied = allBays.filter((b) => b.status === "occupied").length;
    const totalReserved = allBays.filter((b) => b.status === "reserved").length;
    const totalAvailable = allBays.filter((b) => b.status === "available").length;
    const occupancyPct = Math.round(((totalOccupied + totalReserved) / totalCapacity) * 100);

    const floorCounts = Object.fromEntries(
      FLOOR_KEYS.map((key) => [
        key,
        {
          available: floorsState[key].filter((b) => b.status === "available").length,
          occupied: floorsState[key].filter((b) => b.status === "occupied").length,
          reserved: floorsState[key].filter((b) => b.status === "reserved").length,
        },
      ])
    );

    const activeBookingsCount = totalReserved + Math.max(0, SAMPLE_DASHBOARD_DATA.initialActiveBookings - 6);

    return {
      totalCapacity,
      totalAvailable,
      totalOccupied,
      occupancyPct,
      activeBookingsCount,
      floorCounts,
    };
  }, [floorsState]);

  const selectedBay = floorBays.find((b) => b.id === selectedBayId) || floorBays[0];
  const currentFloorStats = stats.floorCounts[activeFloor];
  const activeHour = SAMPLE_DASHBOARD_DATA.hourlyOccupancy[activeHourIndex];

  const showToast = (message) => {
    clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message });
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  };

  const handleFloorChange = (floorKey) => {
    setActiveFloor(floorKey);
    const firstBay = floorsState[floorKey][0];
    if (firstBay) setSelectedBayId(firstBay.id);
  };

  const updateBayStatus = (bayId, nextStatus, withQrToast = false) => {
    setFloorsState((prev) => ({
      ...prev,
      [activeFloor]: prev[activeFloor].map((bay) =>
        bay.id === bayId
          ? {
              ...bay,
              status: nextStatus,
              vehicle:
                nextStatus === "available"
                  ? null
                  : bay.vehicle || (isRTL ? "مركبة تجريبية · Cairo 108" : "Sample Vehicle · Cairo 108"),
              since: nextStatus === "available" ? null : bay.since || "Now",
            }
          : bay
      ),
    }));
    setIsModified(true);
    if (withQrToast) {
      showToast(`${d.qrToast} (${bayId})`);
    }
  };

  const cycleSelectedBayStatus = () => {
    const nextIdx = (STATUS_CYCLE.indexOf(selectedBay.status) + 1) % STATUS_CYCLE.length;
    updateBayStatus(selectedBay.id, STATUS_CYCLE[nextIdx]);
  };

  const simulateQrCheckIn = () => {
    updateBayStatus(selectedBay.id, "occupied", true);
  };

  const resetDemo = () => {
    setFloorsState(cloneInitialFloors());
    setStatusFilter("all");
    setActiveFloor("A");
    setSelectedBayId("A-02");
    setIsModified(false);
    setToast(null);
  };

  return (
    <section
      className="owner-dashboard"
      id="dashboard"
      dir={isRTL ? "rtl" : "ltr"}
      aria-labelledby="owner-dashboard-title"
    >
      <div className="container owner-dashboard__grid">
        <Reveal className="owner-dashboard__intro" variant={isRTL ? "right" : "left"}>
          <span className="owner-kicker">{d.eyebrow}</span>
          <h2 id="owner-dashboard-title">{d.title}</h2>
          <p>{d.description}</p>

          <div className="owner-dashboard__legend">
            <span>
              <i className="is-available" />
              {d.available}
            </span>
            <span>
              <i className="is-occupied" />
              {d.occupied}
            </span>
            <span>
              <i className="is-reserved" />
              {d.reserved}
            </span>
          </div>

          <p className="owner-dashboard__disclaimer" role="note">
            {d.demoNote}
          </p>
        </Reveal>

        <Reveal className="owner-dashboard__window" variant="zoom" delay={100}>
          <div className="owner-dashboard__topbar">
            <div className="owner-dashboard__brand">
              <b aria-hidden="true">P</b>
              <span>
                {d.garageName}
                <small>
                  {d.overview} · {d.garageLocation}
                </small>
              </span>
            </div>

            <div className="owner-dashboard__topbar-actions">
              {isModified && (
                <button type="button" className="owner-dashboard__reset" onClick={resetDemo}>
                  ↺ {d.resetDemo}
                </button>
              )}
              <span className="owner-dashboard__demo">
                <i className="owner-dashboard__pulse-dot" aria-hidden="true" />
                {d.demoBadge}
              </span>
            </div>
          </div>

          {toast && (
            <div key={toast.id} className="owner-dashboard__toast" role="status" aria-live="polite">
              <span aria-hidden="true">✓</span>
              <span>{toast.message}</span>
            </div>
          )}

          <div className="owner-dashboard__stats">
            <article>
              <small>{d.occupancy}</small>
              <strong>
                <CountUp to={stats.occupancyPct} suffix="%" duration={650} />
              </strong>
              <span className="owner-dashboard__meter">
                <i style={{ width: `${stats.occupancyPct}%` }} />
              </span>
            </article>
            <article>
              <small>{d.availableSpaces}</small>
              <strong>
                <CountUp to={stats.totalAvailable} duration={650} />
              </strong>
              <span className="owner-dashboard__stat-note">
                {d.capacityLabel}: {stats.totalCapacity}
              </span>
            </article>
            <article>
              <small>{d.occupiedSpaces}</small>
              <strong>
                <CountUp to={stats.totalOccupied} duration={650} />
              </strong>
              <span className="owner-dashboard__stat-note">
                {d.floors}: {FLOOR_KEYS.join(" · ")}
              </span>
            </article>
            <article>
              <small>{d.bookings}</small>
              <strong>
                <CountUp to={stats.activeBookingsCount} duration={650} />
              </strong>
              <span className="owner-dashboard__stat-note">{d.todayDelta}</span>
            </article>
          </div>

          <div className="owner-dashboard__content">
            <article className="owner-dashboard__garage">
              <div className="owner-dashboard__panel-head">
                <div>
                  <b>{d.layout}</b>
                  <small className="owner-dashboard__subhint">{d.tapBayHint}</small>
                </div>
                <div className="owner-dashboard__floors" role="tablist" aria-label={d.floors}>
                  {FLOOR_KEYS.map((floorKey) => (
                    <button
                      key={floorKey}
                      type="button"
                      role="tab"
                      aria-selected={activeFloor === floorKey}
                      className={activeFloor === floorKey ? "is-active" : ""}
                      onClick={() => handleFloorChange(floorKey)}
                    >
                      <span>{floorKey}</span>
                      <em>{stats.floorCounts[floorKey].available}</em>
                    </button>
                  ))}
                </div>
              </div>

              <div className="owner-dashboard__floor-bar">
                <span>{d.floorLabels[activeFloor]}</span>
                <span>
                  {d.available}: {currentFloorStats.available} · {d.occupied}: {currentFloorStats.occupied} ·{" "}
                  {d.reserved}: {currentFloorStats.reserved}
                </span>
              </div>

              <div className="owner-dashboard__filters" role="group" aria-label={d.layout}>
                {FILTERS.map((filterKey) => (
                  <button
                    key={filterKey}
                    type="button"
                    className={`owner-dashboard__filter ${statusFilter === filterKey ? "is-active" : ""}`}
                    onClick={() => setStatusFilter(filterKey)}
                    aria-pressed={statusFilter === filterKey}
                  >
                    {filterKey === "all" ? d.filterAll : d[filterKey]}
                  </button>
                ))}
              </div>

              <div key={activeFloor} className="owner-dashboard__spaces" role="tabpanel" aria-label={d.layout}>
                {floorBays.map((bay) => {
                  const isSelected = selectedBay.id === bay.id;
                  const isDimmed = statusFilter !== "all" && bay.status !== statusFilter;
                  return (
                    <button
                      key={bay.id}
                      type="button"
                      className={`space space--${bay.status}${isSelected ? " is-selected" : ""}${
                        isDimmed ? " is-dimmed" : ""
                      }`}
                      onClick={() => setSelectedBayId(bay.id)}
                      aria-pressed={isSelected}
                      aria-label={`${bay.id} — ${d[bay.status]}`}
                    >
                      <span className="space__id">{bay.id}</span>
                      <i className="space__dot" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              <div className="owner-dashboard__inspector" aria-live="polite">
                <div className="owner-dashboard__inspector-info">
                  <div className="owner-dashboard__inspector-head">
                    <span>
                      {d.baySelected}: <strong dir="ltr">{selectedBay.id}</strong>
                    </span>
                    <em className={`status-pill status-pill--${selectedBay.status}`}>
                      {d[selectedBay.status]}
                    </em>
                  </div>
                  <small className="owner-dashboard__inspector-meta">
                    {selectedBay.vehicle
                      ? `${selectedBay.vehicle}${selectedBay.since ? ` · ${d.baySince} ${selectedBay.since}` : ""}`
                      : d.bayEmptyNote}
                  </small>
                </div>

                <div className="owner-dashboard__inspector-actions">
                  <button
                    type="button"
                    className="owner-dashboard__mini-btn"
                    onClick={cycleSelectedBayStatus}
                  >
                    {d.simulateCycle}
                  </button>
                  {selectedBay.status !== "occupied" && (
                    <button
                      type="button"
                      className="owner-dashboard__mini-btn owner-dashboard__mini-btn--accent"
                      onClick={simulateQrCheckIn}
                    >
                      {d.simulateQr}
                    </button>
                  )}
                </div>
              </div>
            </article>

            <div className="owner-dashboard__side">
              <article className="owner-dashboard__chart">
                <div className="owner-dashboard__panel-head">
                  <div>
                    <b>{d.hourlyTitle}</b>
                    <small className="owner-dashboard__subhint">{d.hourlySub}</small>
                  </div>
                  <span className="owner-dashboard__chart-pill" dir="ltr">
                    {activeHour.hour} · {activeHour.pct}% ({activeHour.cars})
                  </span>
                </div>

                <div className="owner-dashboard__bars">
                  {SAMPLE_DASHBOARD_DATA.hourlyOccupancy.map((item, idx) => {
                    const isFocused = activeHourIndex === idx;
                    return (
                      <button
                        key={item.hour}
                        type="button"
                        className={`owner-dashboard__bar-col ${isFocused ? "is-active" : ""}`}
                        onMouseEnter={() => setActiveHourIndex(idx)}
                        onFocus={() => setActiveHourIndex(idx)}
                        onClick={() => setActiveHourIndex(idx)}
                        aria-label={`${item.hour} — ${item.pct}% (${item.cars} ${d.hourlyCarsUnit})`}
                      >
                        <span className="owner-dashboard__bar-track">
                          <i style={{ height: `${item.pct}%`, animationDelay: `${idx * 70}ms` }} />
                        </span>
                        <small dir="ltr">{item.hour.slice(0, 2)}</small>
                      </button>
                    );
                  })}
                </div>
              </article>

              <article className="owner-dashboard__bookings">
                <div className="owner-dashboard__panel-head">
                  <b>{d.recent}</b>
                  <span>{d.sampleTag}</span>
                </div>
                {d.bookingsList.map((item) => (
                  <div key={item.id} className="owner-dashboard__booking">
                    <i>{item.id}</i>
                    <span>
                      {item.label}
                      <small>
                        <b dir="ltr">{item.bay}</b> · {item.time}
                      </small>
                    </span>
                    <b className={item.status === "pending" ? "is-pending" : ""}>
                      {d[item.status]}
                    </b>
                  </div>
                ))}
              </article>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
