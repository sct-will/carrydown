# Ejemplo práctico: derivar la fecha

El plan del ejemplo tiene personas y una fecha objetivo, así que el paso de planificación se ejecutó en el modo **Fit** (ajustar): el plan se hizo para que encajara con dos personas y con la fecha 2027-04-23. Esta página muestra el otro caso, **Derive the date** (derivar la fecha). Suponga que el mismo plan tuviera personas pero no fecha objetivo. En ese caso, el verificador indica el final de la ruta crítica como objetivo derivado. La skill escribe esa fecha en `plan.yaml` como `target: {date: 2027-04-21, derived: true}`, se la muestra y le pregunta si es aceptable.

Los nombres, las fechas y las cargas que aparecen a continuación son los del ejemplo ficticio. El resultado se obtuvo al ejecutar el verificador sobre una copia del `plan.yaml` del ejemplo sin el bloque `target`. No se cambió nada en el propio ejemplo. Desde la raíz del repositorio, la primera línea hace la copia y la segunda ejecuta el verificador sobre ella. Elimine `plan-no-target.yaml` cuando termine.

```bash
sed '/^target:/,/^$/d' sample/expense-approvals/docs/spec/plan.yaml > plan-no-target.yaml
python3 scripts/check_specs.py --root sample/expense-approvals --plan plan-no-target.yaml --report
```

El informe siguiente es el resultado completo. Dos secciones difieren de la ejecución con fecha objetivo. La sección del objetivo dice que la fecha es derivada. La sección de la finalización más temprana ya no compara su fecha con un objetivo. La revisión de la planificación del final es igual en las dos ejecuciones, porque examina cómo está compuesto el plan, no el objetivo.

```text
Plan: Expense approvals

Schedule
  Work unit 1, Submit an expense report: 2027-02-01 to 2027-02-12 (demonstration 2027-02-12)
  Work unit 2, Route to approvers: 2027-02-15 to 2027-03-05 (demonstration 2027-03-05)
  Work unit 3, Enforce policy: 2027-03-08 to 2027-03-19 (demonstration 2027-03-19)
  Work unit 4, Pilot with one team: 2027-03-29 to 2027-04-09 (demonstration 2027-04-09)
  Work unit 5, Release: 2027-04-12 to 2027-04-23 (demonstration 2027-04-23)
  Break, Offsite and planning week: 2027-03-22 to 2027-03-26

Load (sized days of work against allocated capacity, per person and work unit)
  Capacity is the working days a person has in the work unit, minus days off, times their percent allocation.
  Person  Alloc  WU1             WU2             WU3             WU4             WU5            Total          
  tamsin  100%   3 of 10d (30%)  5 of 14d (36%)  6 of 10d (60%)  4 of 10d (40%)  0 of 10d       18 of 54d (33%)
  idris   60%    3 of 6d (50%)   4 of 9d (44%)   4 of 5d (74%)   0 of 6d         3 of 6d (50%)  14 of 32d (43%)
  tamsin, 100 percent allocated: work unit 1, 3 of 10 days (30 percent); work unit 2, 5 of 14 days (36 percent); work unit 3, 6 of 10 days (60 percent); work unit 4, 4 of 10 days (40 percent); work unit 5, 0 of 10 days; total 18 of 54 days (33 percent).
  idris, 60 percent allocated: work unit 1, 3 of 6 days (50 percent); work unit 2, 4 of 9 days (44 percent); work unit 3, 4 of 5 days (74 percent); work unit 4, 0 of 6 days; work unit 5, 3 of 6 days (50 percent); total 14 of 32 days (43 percent).
  No person is over 100 percent of allocated capacity in any work unit.

Critical path (longest dependency chain to the last item)
  WI-01 -> WI-02 -> WI-04 -> WI-08 -> WI-11  (79 calendar days)
    WI-01 Service scaffold, flag and API contract, by 2027-02-03, tamsin
    WI-02 Report form and receipt upload, by 2027-02-10, idris
    WI-04 Approver inbox and decisions, by 2027-03-03, idris
    WI-08 Notifications and delegates, by 2027-03-17, idris
    WI-11 Release readiness and runbook, by 2027-04-21, idris

Target
  Critical path ends 2027-04-21 (derived from the critical path). There is no target in plan.yaml, so this is the derived target: the plan's end date, not a constraint.

Fit (working days each item needs, from its size and its owner's allocation, against its window)
  Every sized item fits between its last dependency and its complete_by date.

Earliest finish (forward pass over the dependencies, from sizes and allocation)
  WI-01 -> WI-02 -> WI-04 -> WI-08 -> WI-11  ends 2027-03-10
    WI-01 2027-02-01 to 2027-02-03, about 3.0 working days
    WI-02 2027-02-04 to 2027-02-10, about 5.0 working days
    WI-04 2027-02-11 to 2027-02-19, about 6.7 working days
    WI-08 2027-02-22 to 2027-03-02, about 6.7 working days
    WI-11 2027-03-03 to 2027-03-10, about 5.0 working days
  Owners are not serialized in this pass. The load table above shows whether each person's work fits each work unit.

External items (outside the development plan; referenced only as external input)
  WI-05 Pilot team recruitment
  WI-10 Finance sign-off

Checkpoints
  2027-02-05  Contract freeze: WI-01
  2027-02-12  Milestone 1 demonstration: WI-02
  2027-02-26  Routing meets inbox: WI-03
  2027-03-05  Milestone 2 demonstration: WI-04
  2027-03-12  Rules meet routing: WI-06
  2027-03-19  Milestone 3 demonstration: WI-07, WI-08
  2027-04-09  Pilot readout: WI-09
  2027-04-23  Release: WI-11

Planning review (advisory, except lines marked finding; the rules are in references/planning.md)
  Milestone composition (rules 1 to 3)
    Milestone 1, Submit an expense report: Workflow (WI-01), Experience (WI-02).
      The joint check on 2027-02-12 names Workflow and Experience.
    Milestone 2, Route to approvers: Workflow (WI-03), Experience (WI-04).
      The joint check on 2027-03-05 names Workflow and Experience.
    Milestone 3, Enforce policy: Workflow (WI-06, WI-07), Experience (WI-08).
      The joint check on 2027-03-19 names Workflow and Experience.
    Milestone 4, Pilot with one team: Workflow (WI-09) only.
      One track, because: The pilot adds no screen and no notification. The Experience work it needs is support for the pilot team on the existing web client, which is not a deliverable item.
      The joint check on 2027-04-09 names Workflow and Experience.
    Milestone 5, Release: Experience (WI-11) only.
      One track, because: Release readiness is one item of rehearsal and runbook work. It sits on the Experience track because the rehearsal runs through the web client. The Workflow engineer takes part in the rehearsal and owns no new item.
      The joint check on 2027-04-23 names Workflow and Experience.
  Order of work per track (rules 4, 5 and 10)
    Workflow: WI-01, WI-03, WI-06, WI-07, WI-09. Order rationale given.
    Experience: WI-02, WI-04, WI-08, WI-11. Order rationale given.
  Theme switches (consecutive items of one owner, by date)
    tamsin: 1 switch, 0 inside a milestone.
      WI-07 (expense service) to WI-09 (export job), across milestones 3 and 4.
    idris: 2 switches, 0 inside a milestone.
      WI-04 (web client) to WI-08 (notification worker), across milestones 2 and 3.
      WI-08 (notification worker) to WI-11 (release), across milestones 3 and 5.
  Slack before checkpoints (rule 7)
    Every item completes before its checkpoint. The least slack is 2 working day(s), WI-01 before 2027-02-05.
  Critical path owners (rule 8)
    WI-01 -> WI-02 -> WI-04 -> WI-08 -> WI-11: tamsin (WI-01), idris (WI-02, WI-04, WI-08, WI-11).
  Load ratio (rule 6)
    Share of allocated capacity over the plan: tamsin 18 of 54d (33%), idris 14 of 32d (43%).
    Highest to lowest is 1.3 to 1 (idris to tamsin).
  0 finding(s).
```

Una comprobación normal de la misma copia pasa, porque sin fecha objetivo no hay nada que incumplir:

```text
15 files clean, 0 with findings (9 work items, 5 milestones)
```

Los otros modos se describen en [inputs.md](inputs.md#tres-entradas). En **Derive the capacity** (derivar la capacidad), usted da una fecha objetivo y ninguna persona, y la skill propone un equipo al 100 por ciento formado por personas provisionales marcadas con `derived: true`. En **Neither given** (no se da ninguno de los dos), propone un equipo predeterminado de dos líneas de trabajo y una fecha derivada, y le pide que los confirme.
