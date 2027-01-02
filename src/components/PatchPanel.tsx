import type React from "react";
import { useState } from "react";
import type { Shelf } from "../data/projects";

type Port = Shelf | "client";

/**
 * A patch panel above the rack: one port per cable colour. Hovering or
 * focusing a port lights up that colour's units; clicking it keeps them lit
 * until it's clicked again.
 */
export const PatchPanel: React.FC<{
  ports: readonly { id: Port; label: string }[];
  value: Port | undefined;
  onChange: (port: Port | undefined) => void;
  /** id of the rack this panel lights up. */
  controls: string;
}> = ({ ports, value, onChange, controls }) => {
  // What's lit while a port is only hovered, so leaving it puts back the
  // clicked one.
  const [pinned, setPinned] = useState<Port | undefined>();

  return (
    <div className="patch" role="group" aria-label="Highlight units by kind">
      {ports.map((port) => (
        <button
          key={port.id}
          type="button"
          className="patch-port"
          data-accent={port.id}
          aria-pressed={pinned === port.id}
          aria-controls={controls}
          onClick={() => {
            const next = pinned === port.id ? undefined : port.id;
            setPinned(next);
            onChange(next);
          }}
          onMouseEnter={() => {
            onChange(port.id);
          }}
          onMouseLeave={() => {
            onChange(pinned);
          }}
          onFocus={() => {
            onChange(port.id);
          }}
          onBlur={() => {
            onChange(pinned);
          }}
        >
          <span className="patch-jack" aria-hidden="true" />
          {port.label}
        </button>
      ))}
      <span className="sr-only" aria-live="polite">
        {value ? `${ports.find((p) => p.id === value)?.label ?? ""} units highlighted` : ""}
      </span>
    </div>
  );
};
