import type React from "react";
import { createContext, useContext, useState, type ReactNode } from "react";
import { toast } from "@/lib/toast";
import type { CipherOptions } from "@/lib/ciphers";

interface BoxProps {
  children: ReactNode;
  className?: string;
}

export const Card: React.FC<BoxProps> = ({ children, className = "" }) => (
  <div className={`border border-line bg-panel ${className}`}>{children}</div>
);

export const CardHeader: React.FC<BoxProps> = ({ children, className = "" }) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>{children}</div>
);

export const CardTitle: React.FC<BoxProps> = ({ children }) => (
  <h2 className="text-lg font-semibold leading-none">{children}</h2>
);

export const CardContent: React.FC<BoxProps> = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);

export const fieldClass =
  "flex w-full border border-line bg-bg px-3 py-2 text-sm text-text placeholder:text-muted";

export const labelClass = "text-sm font-medium leading-none";

const TabsContext = createContext<{ value: string; select: (value: string) => void }>({
  value: "",
  select: () => undefined,
});

export const Tabs: React.FC<{ initial: string; children: ReactNode }> = ({ initial, children }) => {
  const [value, select] = useState(initial);
  return <TabsContext.Provider value={{ value, select }}>{children}</TabsContext.Provider>;
};

export const TabsList: React.FC<BoxProps> = ({ children, className = "" }) => (
  <div
    className={`inline-flex h-10 items-center justify-center border border-line bg-rail p-1 text-muted ${className}`}
  >
    {children}
  </div>
);

export const Tab: React.FC<{ value: string; children: ReactNode }> = ({ value, children }) => {
  const tabs = useContext(TabsContext);
  const active = tabs.value === value;
  return (
    <button
      onClick={() => {
        tabs.select(value);
      }}
      className={`inline-flex items-center justify-center whitespace-nowrap px-3 py-1.5 font-monospace text-sm ${
        active ? "bg-panel text-text" : "hover:text-text"
      }`}
    >
      {children}
    </button>
  );
};

export const TabPanel: React.FC<{ value: string; children: ReactNode }> = ({ value, children }) =>
  useContext(TabsContext).value === value ? <div className="mt-4">{children}</div> : null;

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const CopyIcon: React.FC<{ className: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

const CheckIcon: React.FC<{ className: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const buttonClass =
  "inline-flex items-center justify-center font-monospace disabled:pointer-events-none disabled:opacity-50 border border-line bg-transparent hover:border-muted h-9 px-3 text-sm";

/** Copies `text`. The icon-only form (brute-force rows) needs a `label` for screen readers. */
export const CopyButton: React.FC<{ text: string; label?: string }> = ({ text, label }) => {
  const [copied, setCopied] = useState(false);

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
      if (label) return;
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  };

  if (label) {
    return (
      <button type="button" className={buttonClass} aria-label={label} onClick={() => void copy()}>
        <CopyIcon className="h-4 w-4" />
      </button>
    );
  }
  const Icon = copied ? CheckIcon : CopyIcon;
  return (
    <button type="button" className={buttonClass} disabled={!text} onClick={() => void copy()}>
      <Icon className="mr-2 h-4 w-4" />
      {copied ? "Copied!" : "Copy"}
    </button>
  );
};

/** The text box every cipher starts with. */
export const MessageInput: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
}> = ({ label, value, onChange }) => (
  <div className="space-y-2">
    <label htmlFor="input-text" className={labelClass}>
      {label}
    </label>
    <textarea
      id="input-text"
      placeholder="Enter your text here..."
      value={value}
      onChange={(e) => {
        onChange(e.target.value);
      }}
      rows={8}
      className={`${fieldClass} min-h-[80px] font-mono`}
    />
  </div>
);

export const CaseOptions: React.FC<{
  value: CipherOptions;
  onChange: (value: CipherOptions) => void;
}> = ({ value, onChange }) => {
  const box = (id: string, key: keyof CipherOptions, text: string): React.JSX.Element => (
    <div className="flex items-center space-x-2">
      <input
        type="checkbox"
        id={id}
        checked={value[key]}
        onChange={(e) => {
          onChange({ ...value, [key]: e.target.checked });
        }}
        className="h-4 w-4 cursor-pointer accent-[var(--ok)]"
      />
      <label htmlFor={id} className="cursor-pointer text-sm leading-none">
        {text}
      </label>
    </div>
  );
  return (
    <div className="space-y-3 border-t border-line pt-4">
      {box("keep-caps", "keepCase", "Keep capitalization")}
      {box("keep-punct", "keepPunctuation", "Keep punctuation and spaces")}
    </div>
  );
};

/** A result card: the output, or a dashed placeholder until there is input. */
export const Output: React.FC<{ title: string; text: string; show: boolean; empty: string }> = ({
  title,
  text,
  show,
  empty,
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>{title}</CardTitle>
      <CopyButton text={text} />
    </CardHeader>
    <CardContent>
      {show ? (
        <div className="bg-bg p-4">
          <pre className="whitespace-pre-wrap break-words font-mono text-sm">{text}</pre>
        </div>
      ) : (
        <Placeholder>{empty}</Placeholder>
      )}
    </CardContent>
  </Card>
);

export const Placeholder: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="flex min-h-[200px] items-center justify-center border border-dashed border-line">
    <p className="text-muted-foreground">{children}</p>
  </div>
);
