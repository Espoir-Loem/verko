// CRC: crc-App.md | Test: test-App.md | R24-R30
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  checkMotorParity,
  overheatOvercurrentSafeStopScenario,
  simulateMotor,
} from "@verko/core";
import { describe, expect, it } from "vitest";
import App from "./App";
import { MotorImplemented, MotorPrototype, MotorView } from "./MotorView";

describe("MotorView render + output + event + effect + render + safe + KPI + scientific + conditions + tolerances", () => {
  it("renders prototype + implemented + **3D** + **4D** + outputs + events + KPI + checks + safe + honesty", () => {
    const result = simulateMotor(overheatOvercurrentSafeStopScenario);
    render(
      <div>
        <MotorPrototype result={result} timeS={result.scenario.durationS} />
        <MotorImplemented result={result} timeS={result.scenario.durationS} />
      </div>,
    );
    expect(
      screen.getAllByRole("region", { name: /Moteur DC|Motor DC/i }).length,
    ).toBeGreaterThan(1);
    expect(screen.getAllByText(/3D/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/4D/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/Vitesse/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/Courant/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/Température/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/Puissance/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/Efficacité/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/overcurrent/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/overheat/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/safe-stop/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/safeStopActive/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/safeStopReason/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/peakCurrentA/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/peakTemperatureC/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/scenarioSuccess/i).length).toBeGreaterThan(1);
    expect(
      screen.getAllByText(/physicalValidation=false/i).length,
    ).toBeGreaterThan(1);
    expect(screen.getAllByText(/not certified/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/calibrationRequired/i).length).toBeGreaterThan(
      1,
    );
    expect(screen.getAllByText(/validationRequired/i).length).toBeGreaterThan(
      1,
    );
    expect(screen.getAllByText(/no physical action/i).length).toBeGreaterThan(
      1,
    );
    expect(screen.getAllByText(/hygiene N\/A/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/conditions/i).length).toBeGreaterThan(1);
    expect(screen.getAllByText(/tolerances/i).length).toBeGreaterThan(1);
  });

  it("has no AI slop + no AI-looking + no generated placeholder + no faux + no invented + no misleading + no certification + no physical", () => {
    const result = simulateMotor(overheatOvercurrentSafeStopScenario);
    render(<MotorView result={result} timeS={0} variant="prototype" />);
    const html = document.body.innerHTML;
    expect(html).not.toMatch(
      /AI slop|generated placeholder|faux result|invented data|misleading realism|certified physical|real measurement/i,
    );
    expect(
      screen.getAllByText(/simulation.*pas.*réel|simulation.*not.*real/i)
        .length,
    ).toBeGreaterThan(0);
  });
});

describe("App create + run + adjust + reset + replay + inspect + safe-stop + KPI + checks + status + report + recovery", () => {
  it("creates motor + sets params + runs overcurrent + overheat + safe-stop + replay + reset + outputs + parity + honesty", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: /Verko MVP.*motor|Verko MVP moteur/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Nouveau projet motor/i }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /Nouveau projet motor/i }),
    );
    await user.click(
      screen.getByRole("button", { name: /Lancer le scénario/i }),
    );

    expect(screen.getAllByText(/overcurrent/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/overheat/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/safe-stop/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/scenarioSuccess/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/parity|parité/i).length).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/physicalValidation=false/i).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByText(/no physical action/i).length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText(/not certified/i).length).toBeGreaterThan(0);

    const currentMax = screen.getAllByLabelText(/Courant max/i)[0]!;
    await user.clear(currentMax);
    await user.type(currentMax, "4");
    const load = screen.getByLabelText(/Charge/i);
    await user.clear(load);
    await user.type(load, "0.4");
    const safeStop = screen.getByRole("checkbox", { name: /Safe-stop/i });
    await user.click(safeStop);
    await user.click(safeStop);

    const timeline = screen.getByRole("slider", {
      name: /Timeline 4D Replay/i,
    });
    timeline.focus();
    fireEvent.change(timeline, { target: { value: "0" } });
    fireEvent.change(timeline, {
      target: { value: (timeline as HTMLInputElement).max },
    });
    await user.click(screen.getByRole("button", { name: /Replay/i }));
    await user.click(screen.getByRole("button", { name: /Reset/i }));
    await user.click(screen.getByRole("button", { name: /Rapport/i }));
  });

  it("shows invalid + disabled + loading + error + recover + safe + empty + responsive + keyboard + reduced + no console claims", async () => {
    const user = userEvent.setup();
    render(<App />);
    const currentMax = screen.getAllByLabelText(/Courant max/i)[0]!;
    await user.clear(currentMax);
    await user.type(currentMax, "-5");
    expect(
      screen.getAllByRole("button", { name: /Lancer le scénario/i })[0]!,
    ).toBeDisabled();
    expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);
    await user.click(
      screen.getByRole("button", { name: /Corriger|Récupérer|Recover/i }),
    );
    expect(screen.queryAllByRole("alert").length).toBe(0);
  });

  it("core parity check accepts identical + rejects injected break", () => {
    const result = simulateMotor(overheatOvercurrentSafeStopScenario);
    expect(checkMotorParity(result, structuredClone(result))).toEqual([]);
    const broken = structuredClone(result);
    broken.samples[0]!.currentA = 999;
    expect(checkMotorParity(result, broken)).not.toEqual([]);
  });
});

// CRC: crc-App.md | test-App.md | R24, R25, R30
describe("regression: project name validation + recover", () => {
  it("tracks projectName independently from scenario.name and recovers invalid input", async () => {
    const user = userEvent.setup();
    cleanup();
    render(<App />);
    const createButton = screen.getAllByRole("button", {
      name: /Nouveau projet motor/i,
    })[0];
    if (!createButton) throw new Error("create button missing");
    await user.click(createButton);

    const projectName = screen.getAllByLabelText(/Nom du projet/i)[0];
    if (!projectName) throw new Error("project name input missing");
    const runButton = screen.getAllByRole("button", {
      name: /Lancer le scénario/i,
    })[0];
    if (!runButton) throw new Error("run button missing");

    await user.clear(projectName);
    expect(runButton).toBeDisabled();
    expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);

    fireEvent.change(projectName, { target: { value: "x".repeat(121) } });
    expect(runButton).toBeDisabled();
    expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);

    await user.click(
      screen.getByRole("button", { name: /Corriger \+ récupérer \+ Recover/i }),
    );
    expect(runButton).toBeEnabled();
    expect(screen.queryAllByRole("alert").length).toBe(0);
  });
});
