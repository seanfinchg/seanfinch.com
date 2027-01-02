import type React from "react";
import { createContext, useContext, useState, type ReactNode } from "react";
import { toast } from "@/lib/toast";
import type { CipherOptions } from "@/lib/ciphers";

interface BoxProps {
  children: ReactNode;
  className?: string;
}

export const Card: React.FC<BoxProps> = ({ children, className = "" }) => (
  <div
    className={`rounded-lg border bg-white shadow-sm dark:bg-gray-800 dark:border-gray-700 ${className}`}
  >
    {children}
  </div>
);

export const CardHeader: React.FC<BoxProps> = ({ children, className = "" }) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>{children}</div>
);

export const CardTitle: React.FC<BoxProps> = ({ children }) => (
  <h2 className="text-2xl font-semibold leading-none tracking-tight">{children}</h2>
);

export const CardContent: React.FC<BoxProps> = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);

export const fieldClass =
  "flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:focus:ring-indigo-400";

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
    className={`inline-flex h-10 items-center justify-center rounded-md bg-gray-100 p-1 text-gray-600 dark:bg-gray-800 dark:text-gray-400 ${className}`}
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
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 ${
        active
          ? "bg-white text-gray-900 shadow-sm dark:bg-gray-900 dark:text-gray-50"
          : "hover:bg-white/50 dark:hover:bg-gray-900/50"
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
  "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-gray-300 bg-transparent hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 h-9 px-3 text-sm";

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
        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:focus:ring-indigo-400 cursor-pointer"
      />
      <label htmlFor={id} className="cursor-pointer text-sm leading-none">
        {text}
      </label>
    </div>
  );
  return (
    <div className="space-y-3 border-t pt-4">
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
        <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
          <pre className="whitespace-pre-wrap break-words font-mono text-sm">{text}</pre>
        </div>
      ) : (
        <Placeholder>{empty}</Placeholder>
      )}
    </CardContent>
  </Card>
);

export const Placeholder: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="flex min-h-[200px] items-center justify-center rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700">
    <p className="text-muted-foreground">{children}</p>
  </div>
);
