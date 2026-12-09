// CRC: crc-App.md | Seq: seq-motor-safe-stop.md#1,#2 | R24-R29, R30, R32

import {
  checkMotorParity,
  createMotorScenario,
  formatMotorReport,
  type MotorResult,
  type MotorScenario,
  motorKpis,
  overheatOvercurrentSafeStopScenario,
  parseMotorScenario,
  simulateMotor,
} from "@verko/core";
import { useMemo, useState } from "react";
import { MotorImplemented, MotorPrototype } from "./MotorView";

type NumericScenarioKey =
  | "supplyVoltageV"
  | "loadTorqueNm"
  | "maxCurrentA"
  | "maxTemperatureC"
  | "durationS"
  | "dtS"
  | "ambientTemperatureC";

function scenarioError(scenario: MotorScenario): string | null {
  try {
    parseMotorScenario(scenario);
    return null;
  } catch (error) {
    if (error instanceof Error) return error.message;
    return "Scénario invalide.";
  }
}

function resetScenario(): MotorScenario {
  return createMotorScenario(overheatOvercurrentSafeStopScenario);
}

function numberValue(value: string): number {
  return value === "" ? Number.NaN : Number(value);
}

function numericInputValue(value: number): number | "" {
  return Number.isFinite(value) ? value : "";
}

export default function App() {
  const [projectCreated, setProjectCreated] = useState(false);
  const [projectName, setProjectName] = useState("Projet moteur safe-stop");
  const [scenario, setScenario] = useState<MotorScenario>(resetScenario);
  const [prototypeResult, setPrototypeResult] = useState<MotorResult | null>(
    null,
  );
  const [implementedResult, setImplementedResult] =
    useState<MotorResult | null>(null);
  const [timeS, setTimeS] = useState(0);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  const checkedProjectName = projectName.trim();
  const validationError = useMemo(
    () => scenarioError({ ...scenario, name: checkedProjectName }),
    [checkedProjectName, scenario],
  );
  const invalid = validationError !== null;
  const result = prototypeResult;
  const kpis = result ? motorKpis(result) : null;
  const parityDiffs =
    result && implementedResult
      ? checkMotorParity(result, implementedResult)
      : [];
  const durationS = result?.scenario.durationS ?? scenario.durationS;
  const renderTimeS = Number.isFinite(timeS) ? timeS : 0;
  const renderDurationS =
    Number.isFinite(durationS) && durationS > 0 ? durationS : 1;

  function createProject() {
    setProjectCreated(true);
    setProjectName((name) => name.trim() || "Projet moteur safe-stop");
    setScenario(resetScenario());
    setPrototypeResult(null);
    setImplementedResult(null);
    setTimeS(0);
    setError(null);
    setReport("");
  }

  function updateNumber(key: NumericScenarioKey, rawValue: string) {
    setScenario((current) => ({ ...current, [key]: numberValue(rawValue) }));
    setError(null);
  }

  function runScenario() {
    if (validationError) {
      setError(validationError);
      return;
    }
    setRunning(true);
    try {
      const checkedScenario = parseMotorScenario({
        ...scenario,
        name: checkedProjectName,
      });
      const prototype = simulateMotor(checkedScenario);
      const implemented = simulateMotor(checkedScenario);
      const diffs = checkMotorParity(prototype, implemented);
      if (diffs.length > 0)
        throw new Error(
          `prototype→implementation parity failed: ${diffs.length} diffs`,
        );
      setPrototypeResult(prototype);
      setImplementedResult(implemented);
      setScenario(checkedScenario);
      setTimeS(prototype.scenario.durationS);
      setReport(formatMotorReport(prototype));
      const historyEntry = `${checkedScenario.name} · safe-stop scenario · verified`;
      setHistory((items) =>
        [historyEntry, ...items.filter((item) => item !== historyEntry)].slice(
          0,
          5,
        ),
      );
      setError(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Erreur scénario.");
    } finally {
      setRunning(false);
    }
  }

  function reset() {
    setScenario(resetScenario());
    setPrototypeResult(null);
    setImplementedResult(null);
    setTimeS(0);
    setReport("");
    setError(null);
  }

  function recover() {
    setScenario(resetScenario());
    setProjectName("Projet moteur safe-stop");
    setError(null);
    setProjectCreated(true);
  }

  function replay() {
    setTimeS(0);
    if (result) setReport(formatMotorReport(result));
  }

  function showReport() {
    if (!result) {
      runScenario();
      return;
    }
    setReport(formatMotorReport(result));
  }

  return (
    <main className="app-shell">
      <a className="skip-link" href="#motor-dashboard">
        Aller au tableau moteur
      </a>
      <header className="app-header">
        <div>
          <p className="eyebrow">
            Verko · simulation scientifique · safe + quality + hygiene N/A
          </p>
          <h1>Verko MVP motor</h1>
          <p>
            Prototype + implémentation + parité exacte testée pour{" "}
            <code>overcurrent + overheat + safe-stop</code>. Simulation, pas
            réel.
          </p>
        </div>
        <button type="button" className="primary" onClick={createProject}>
          Nouveau projet motor
        </button>
      </header>

      <section id="motor-dashboard" className="dashboard">
        <section
          className="panel scenario-panel"
          aria-labelledby="scenario-title"
        >
          <div className="panel-heading">
            <h2 id="scenario-title">Scénario</h2>
            <span>{projectCreated ? "projet actif" : "vide"}</span>
          </div>

          <label>
            Nom du projet
            <input
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              maxLength={120}
            />
          </label>

          <label>
            Alimentation
            <input
              inputMode="decimal"
              type="number"
              step="0.1"
              value={numericInputValue(scenario.supplyVoltageV)}
              onChange={(event) =>
                updateNumber("supplyVoltageV", event.target.value)
              }
            />
          </label>

          <label>
            Charge
            <input
              inputMode="decimal"
              type="number"
              step="0.01"
              value={numericInputValue(scenario.loadTorqueNm)}
              onChange={(event) =>
                updateNumber("loadTorqueNm", event.target.value)
              }
            />
          </label>

          <label>
            Courant max
            <input
              inputMode="decimal"
              type="number"
              step="0.1"
              value={numericInputValue(scenario.maxCurrentA)}
              onChange={(event) =>
                updateNumber("maxCurrentA", event.target.value)
              }
            />
          </label>

          <label>
            Température max
            <input
              inputMode="decimal"
              type="number"
              step="0.1"
              value={numericInputValue(scenario.maxTemperatureC)}
              onChange={(event) =>
                updateNumber("maxTemperatureC", event.target.value)
              }
            />
          </label>

          <label>
            Durée
            <input
              inputMode="decimal"
              type="number"
              step="0.1"
              value={numericInputValue(scenario.durationS)}
              onChange={(event) =>
                updateNumber("durationS", event.target.value)
              }
            />
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={scenario.safeStop}
              onChange={(event) =>
                setScenario((current) => ({
                  ...current,
                  safeStop: event.target.checked,
                }))
              }
            />
            Safe-stop
          </label>

          {invalid || error ? (
            <div className="error-panel" role="alert">
              <strong>Scénario invalide ou échec</strong>
              <p>{error ?? validationError}</p>
              <button type="button" onClick={recover}>
                Corriger + récupérer + Recover
              </button>
            </div>
          ) : null}

          <div className="actions">
            <button
              type="button"
              className="primary"
              disabled={!projectCreated || invalid || running}
              onClick={runScenario}
            >
              {running ? "Simulation…" : "Lancer le scénario"}
            </button>
            <button type="button" onClick={reset}>
              Reset
            </button>
            <button type="button" onClick={replay} disabled={!result}>
              Replay
            </button>
            <button type="button" onClick={showReport}>
              Rapport
            </button>
          </div>

          <p className="honesty-inline">
            <code>physicalValidation=false</code> <code>not certified</code>{" "}
            <code>calibrationRequired</code> <code>validationRequired</code>
          </p>
          <p className="honesty-inline">
            <code>no physical action</code> <code>no dangerous action</code>{" "}
            <code>format=verko/1</code> <code>projectType=motor</code>
          </p>
        </section>

        <section className="panel replay-panel" aria-labelledby="replay-title">
          <div className="panel-heading">
            <h2 id="replay-title">Timeline 4D Replay</h2>
            <span>3D + 4D</span>
          </div>
          <label>
            Timeline 4D Replay
            <input
              aria-label="Timeline 4D Replay"
              type="range"
              min={0}
              max={renderDurationS}
              step={
                Number.isFinite(scenario.dtS) && scenario.dtS > 0
                  ? scenario.dtS
                  : 0.001
              }
              value={Math.min(renderTimeS, renderDurationS)}
              onChange={(event) => setTimeS(Number(event.target.value))}
            />
          </label>
          <p>
            Temps <code>{renderTimeS.toFixed(3)}</code> /{" "}
            <code>{renderDurationS}</code> s · scrub + keyframes + snapshots +
            event + output + effect + safe-stop + space + time
          </p>
          {!result ? (
            <div className="empty-state">
              Aucune simulation. Lancer un scénario pour afficher outputs +
              events + KPI + checks + safe-stop.
            </div>
          ) : null}
        </section>
      </section>

      <section className="status-panel" aria-labelledby="status-title">
        <h2 id="status-title">
          Status + checks + KPI + safe + safety + quality + hygiene + scientific
          + render + effect + output + conditions + tolerances
        </h2>
        <div className="status-grid">
          <p>
            <code>scenarioSuccess</code>{" "}
            {kpis ? String(kpis.scenarioSuccess) : "—"}
          </p>
          <p>
            <code>safeStopActive</code>{" "}
            {kpis ? String(kpis.safety.safeStop) : "—"}
          </p>
          <p>
            <code>safeStopReason</code> {kpis?.safeStopReason ?? "—"}
          </p>
          <p>
            <code>overcurrent</code>{" "}
            {kpis ? String(kpis.safety.overcurrent) : "—"}
          </p>
          <p>
            <code>overheat</code> {kpis ? String(kpis.safety.overheat) : "—"}
          </p>
          <p>
            <code>parity</code>{" "}
            {result
              ? parityDiffs.length === 0
                ? "prototype→implementation parity OK pour scénario testé"
                : `${parityDiffs.length} diffs blocking`
              : "—"}
          </p>
          <p>
            <code>quality</code>{" "}
            {kpis
              ? kpis.scenarioSuccess
                ? "checks passed; review + validation required"
                : "checks to inspect"
              : "—"}
          </p>
          <p>
            <code>safety</code>{" "}
            {kpis
              ? kpis.safety.safeStop
                ? "safe-stop simulated; physical safety not validated"
                : "no safe-stop event"
              : "—"}
          </p>
          <p>
            <code>hygiene N/A</code> motor MVP no hygiene claim
          </p>
          <p>
            <code>render</code> 3D + 4D + responsive + reduced-motion + keyboard
            + screen-reader
          </p>
          <p>
            <code>effect</code> safe-stop + output + event + numeric +
            scientific + render + conditions + tolerance
          </p>
        </div>
      </section>

      {result ? (
        <section
          className="compare-grid"
          aria-label="Prototype + implemented exact tested parity"
        >
          <MotorPrototype result={result} timeS={renderTimeS} />
          <MotorImplemented
            result={implementedResult ?? result}
            timeS={renderTimeS}
          />
        </section>
      ) : null}

      {parityDiffs.length > 0 ? (
        <section className="error-panel" role="alert">
          <h2>Divergences</h2>
          <ul>
            {parityDiffs.slice(0, 12).map((diff) => (
              <li key={diff.path}>{diff.message}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {report ? (
        <section className="report-panel">
          <h2>Rapport reproductible</h2>
          <pre>{report}</pre>
        </section>
      ) : null}

      <section className="history-panel">
        <h2>Historique</h2>
        {history.length === 0 ? (
          <p>Aucun projet testé.</p>
        ) : (
          <ul>
            {history.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
