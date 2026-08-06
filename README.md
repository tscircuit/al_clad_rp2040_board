# RP2040 Business Via Card

This tscircuit project places a local, minimal RP2040 implementation on top of
the 75 mm × 55 mm `boards/BusinessCard.tsx` clad from
`@tsci/tscircuit.biscuit-boards`. The dependency is pinned to a Git commit, and
its built Circuit JSON is checked in as `base-clad/base-clad.circuit.json`. The
implementation was reduced from the `@tscircuit/common` reference circuit and
no longer imports that package.

The circuit uses USB-C for power and programming, an AP2112K 3.3 V regulator,
a 12 MHz crystal, persistent QSPI flash, and the two requested LED/resistor
pairs. The programmable LED is connected to GPIO25. The SWD/JST connector has
been removed. All elements are direct children of the board; there is no
subcircuit wrapper or subcircuit boundary.

The automatically placed schematic is organized into `RP2040`, `FLASH`, `USB`,
`12 MHz CLOCK`, `POWER`, and `PROGRAMMABLE LED` schematic sections. No manual
schematic coordinates are used.

The RP2040 power pins have their required local bypass capacitors. The clock
uses the specified ABM8-272-T3 crystal, two 15 pF load capacitors, and a 1 kOhm
series damping resistor. A BOOTSEL button pulls QSPI_SS low through 1 kOhm for
recoverable USB programming.

The clad's 75 mm x 55 mm outline, 1.4 mm thickness, 51 assignable vias, five
mounting holes, and `UP` orientation mark are retained.

PCB autorouting is intentionally disabled with `routingDisabled`; the source
connections remain in the schematic/netlist, but the generated circuit has no
`pcb_trace` elements.

```sh
npm install
npm run typecheck
npm run build
npm run dev
```

Generated verification artifacts are under `dist/` and `__snapshots__/`.
