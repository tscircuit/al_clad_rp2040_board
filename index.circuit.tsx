import { Fragment } from "react";
import cladCircuitJson from "./base-clad/base-clad.circuit.json";
import { MinimalRp2040 } from "./MinimalRp2040";

type CladVia = {
  type: "pcb_via";
  x: number;
  y: number;
  hole_diameter: number;
  outer_diameter: number;
};

type CladHole = {
  type: "pcb_hole";
  x: number;
  y: number;
  hole_diameter: number;
};

const isCladVia = (element: { type: string }): element is CladVia =>
  element.type === "pcb_via";

const isCladHole = (element: { type: string }): element is CladHole =>
  element.type === "pcb_hole";

const cladElements = cladCircuitJson as Array<{ type: string }>;
const cladVias = cladElements.filter(isCladVia);
const cladHoles = cladElements.filter(isCladHole);

export default () => (
  <board
    title="RP2040 Business Via Card"
    width="75mm"
    height="55mm"
    thickness="1.4mm"
    borderRadius="2mm"
    layers={2}
    material="fr4"
    isViaInPadAllowed
    routingDisabled
  >
    {cladVias.map((via, index) => (
      <Fragment key={`CLAD_VIA_${index}`}>
        <via
          name={`CLAD_VIA_${index + 1}`}
          pcbX={via.x}
          pcbY={via.y}
          holeDiameter={via.hole_diameter}
          outerDiameter={via.outer_diameter}
          fromLayer="top"
          toLayer="bottom"
          netIsAssignable
        />
      </Fragment>
    ))}

    {cladHoles.map((hole, index) => (
      <Fragment key={`CLAD_HOLE_${index}`}>
        <hole
          name={`CLAD_HOLE_${index + 1}`}
          pcbX={hole.x}
          pcbY={hole.y}
          diameter={hole.hole_diameter}
        />
      </Fragment>
    ))}

    <MinimalRp2040 />
    <silkscreentext
      text="UP"
      layer="top"
      fontSize="2mm"
      pcbX={27.5}
      pcbY={25.5}
    />
  </board>
);
