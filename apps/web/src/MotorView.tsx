import {
  type MotorEvent,
  type MotorResult,
  motorKpis,
  type SafeStopReason,
  snapshotAt,
} from "@verko/core";

// CRC: crc-MotorView.md | Seq: seq-motor-safe-stop.md#1.15,#2.2 | R24-R29, R30

export interface MotorViewProps {
  result: MotorResult;
  timeS: number;
  variant?: "prototype" | "implemented";
}

function formatNumber(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: digits,
  }).format(value);
}

function eventLabel(event: MotorEvent): string {
  const label = event.type === "safe-stop" ? "safe-stop" : event.type;
  return `${label} @ ${formatNumber(event.timeS)} s`;
}

function reasonLabel(reason: SafeStopReason | null): string {
  return reason ?? "none";
}

export function MotorView({
  result,
  timeS,
  variant = "prototype",
}: MotorViewProps) {
  const snapshot = snapshotAt(result, timeS);
  const kpis = motorKpis(result);
  const eventTypes = new Set(result.events.map((event) => event.type));
  const variantLabel =
    variant === "implemented" ? "implémentation" : "prototype";
  const title =
    variant === "implemented"
      ? "Moteur DC implémentation"
      : "Moteur DC prototype";
  const rotateY = snapshot.rotorAngleDeg;
  const safeClass = snapshot.safeStopActive
    ? "safe-stop-active"
    : snapshot.overcurrent || snapshot.overheat
      ? "hazard"
      : "safe";
  const rotorStyle = {
    transform: `rotateX(58deg) rotateY(${rotateY}deg) rotateZ(${snapshot.overcurrent ? 2 : 0}deg)`,
  };

  return (
    <section
      className={`motor-view motor-view-${variant} ${safeClass}`}
      aria-label="Moteur DC / Motor DC"
      data-variant={variant}
    >
      <header className="motor-view-header">
        <div>
          <p className="eyebrow">Verko · {variantLabel}</p>
          <h2>{title}</h2>
        </div>
        <span className={`status-pill ${safeClass}`}>
          {snapshot.safeStopActive
            ? "safe-stop"
            : snapshot.overcurrent || snapshot.overheat
              ? "alerte"
              : "OK"}
        </span>
      </header>

      <div className="motor-grid">
        <div className="scene-panel">
          <div className="scene-labels">
            <span>3D</span>
            <span>4D</span>
            <span>{formatNumber(snapshot.timeS)} s</span>
          </div>
          <fieldset
            className="motor-scene-3d"
            aria-label="Scène 3D moteur + rotor + casing + shaft + load"
          >
            <div className="motor-casing" />
            <div className="motor-shaft" />
            <div className="motor-rotor" style={rotorStyle} />
            <div className="motor-load" />
          </fieldset>
          <p className="scene-caption">
            3D motor + rotor + shaft + casing + load · 4D replay + time + space
            + event + output + effect + safe-stop
          </p>
        </div>

        <dl className="outputs">
          <div>
            <dt>Vitesse</dt>
            <dd>{formatNumber(snapshot.speedRpm)} rpm</dd>
            <dd className="field-name">speedRpm</dd>
          </div>
          <div>
            <dt>Courant</dt>
            <dd>{formatNumber(snapshot.currentA)} A</dd>
            <dd className="field-name">currentA</dd>
          </div>
          <div>
            <dt>Température</dt>
            <dd>{formatNumber(snapshot.temperatureC)} °C</dd>
            <dd className="field-name">temperatureC</dd>
          </div>
          <div>
            <dt>Puissance</dt>
            <dd>{formatNumber(snapshot.powerW)} W</dd>
            <dd className="field-name">powerW</dd>
          </div>
          <div>
            <dt>Efficacité</dt>
            <dd>{formatNumber(snapshot.efficiency * 100, 1)} %</dd>
            <dd className="field-name">efficiency</dd>
          </div>
          <div>
            <dt>Angle</dt>
            <dd>{formatNumber(snapshot.rotorAngleDeg)}°</dd>
            <dd className="field-name">rotorAngleDeg</dd>
          </div>
        </dl>
      </div>

      <div className="motor-columns">
        <section aria-labelledby={`${variant}-events`}>
          <h3 id={`${variant}-events`}>Événements + safe-stop</h3>
          <ul className="event-list">
            <li className={eventTypes.has("overcurrent") ? "triggered" : ""}>
              <code>overcurrent</code> courant &gt; seuil
            </li>
            <li className={eventTypes.has("overheat") ? "triggered" : ""}>
              <code>overheat</code> température &gt; seuil
            </li>
            <li className={eventTypes.has("safe-stop") ? "triggered" : ""}>
              <code>safe-stop</code> safe-stop + safeStopReason
            </li>
          </ul>
          <ol className="event-stream">
            {result.events.length === 0 ? (
              <li>Aucun événement.</li>
            ) : (
              result.events.map((event) => (
                <li key={`${event.type}-${event.timeS}`}>
                  {eventLabel(event)} · {event.reason}
                </li>
              ))
            )}
          </ol>
          <p>
            <code>safeStopActive</code> {String(snapshot.safeStopActive)}
          </p>
          <p>
            <code>stopped</code> {String(snapshot.stopped)}
          </p>
          <p>
            <code>safeStopReason</code> {reasonLabel(snapshot.safeStopReason)}
          </p>
          <p>
            <code>overcurrent</code> {String(snapshot.overcurrent)} ·{" "}
            <code>overheat</code> {String(snapshot.overheat)}
          </p>
        </section>

        <section aria-labelledby={`${variant}-kpi`}>
          <h3 id={`${variant}-kpi`}>KPI + checks</h3>
          <dl className="kpi-grid">
            <div>
              <dt>
                <code>peakCurrentA</code>
              </dt>
              <dd>{formatNumber(kpis.peakCurrentA)}</dd>
            </div>
            <div>
              <dt>
                <code>peakTemperatureC</code>
              </dt>
              <dd>{formatNumber(kpis.peakTemperatureC)}</dd>
            </div>
            <div>
              <dt>
                <code>peakSpeedRpm</code>
              </dt>
              <dd>{formatNumber(kpis.peakSpeedRpm)}</dd>
            </div>
            <div>
              <dt>
                <code>peakPowerW</code>
              </dt>
              <dd>{formatNumber(kpis.peakPowerW)}</dd>
            </div>
            <div>
              <dt>
                <code>scenarioSuccess</code>
              </dt>
              <dd>{String(kpis.scenarioSuccess)}</dd>
            </div>
            <div>
              <dt>
                <code>overcurrentCount</code>
              </dt>
              <dd>{kpis.overcurrentCount}</dd>
            </div>
            <div>
              <dt>
                <code>overheatCount</code>
              </dt>
              <dd>{kpis.overheatCount}</dd>
            </div>
            <div>
              <dt>
                <code>safeStopCount</code>
              </dt>
              <dd>{kpis.safeStopCount}</dd>
            </div>
          </dl>
          <ul className="checks">
            <li>scientific</li>
            <li>safe</li>
            <li>quality</li>
            <li>hygiene N/A</li>
            <li>render</li>
            <li>effect</li>
            <li>output</li>
            <li>event</li>
            <li>conditions</li>
            <li>tolerances</li>
            <li>reproducibility</li>
            <li>review</li>
          </ul>
        </section>
      </div>

      <aside className="conditions">
        <p>
          <code>format</code> {result.format}
        </p>
        <p>
          <code>projectType</code> {result.projectType}
        </p>
        <p>
          <code>motorType</code> {result.motorType}
        </p>
        <p>
          <code>version</code> {result.version}
        </p>
        <p>
          <code>scenario</code> {result.scenario.name}
        </p>
        <p>
          <code>calibrationStatus</code> {result.calibrationStatus}
        </p>
        <p>
          <code>conditions</code> {result.scenario.supplyVoltageV} V ·{" "}
          {result.scenario.loadTorqueNm} Nm · {result.scenario.maxCurrentA} A ·{" "}
          {result.scenario.maxTemperatureC} °C
        </p>
        <p>
          <code>tolerances</code> numeric + event + order + timing + render +
          effect + scientific explicit
        </p>
        <p>
          <code>assumptions</code> {result.assumptions[0]}
        </p>
        <p>
          <code>limitations</code> {result.limitations[0]}
        </p>
      </aside>

      <div className="honesty" role="note">
        <strong>Simulation, pas réel. Simulation, not real.</strong>
        <span>
          <code>physicalValidation=false</code>
        </span>
        <span>
          <code>not certified</code>
        </span>
        <span>
          <code>calibrationRequired</code>
        </span>
        <span>
          <code>validationRequired</code>
        </span>
        <span>
          <code>no physical action</code>
        </span>
        <span>
          <code>no dangerous action</code>
        </span>
        <span>
          <code>hygiene N/A</code>
        </span>
      </div>
    </section>
  );
}

export function MotorPrototype(props: Omit<MotorViewProps, "variant">) {
  return <MotorView {...props} variant="prototype" />;
}

export function MotorImplemented(props: Omit<MotorViewProps, "variant">) {
  return <MotorView {...props} variant="implemented" />;
}
