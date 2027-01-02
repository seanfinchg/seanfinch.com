type Kind = "success" | "error";

const background: Record<Kind, string> = { success: "#10b981", error: "#ef4444" };

let stack: HTMLDivElement | undefined;

// A small toast in the top-right corner. The toast-in/toast-out keyframes are in index.css, so
// the reduced-motion rule there applies to them.
function show(message: string, kind: Kind): void {
  if (!stack) {
    stack = document.createElement("div");
    stack.style.cssText =
      "position:fixed;top:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:10px";
    document.body.appendChild(stack);
  }
  const el = document.createElement("div");
  el.style.cssText = `padding:12px 20px;border-radius:8px;font-size:14px;font-weight:500;box-shadow:0 4px 12px rgba(0,0,0,0.15);animation:toast-in 0.3s ease-out;max-width:300px;overflow-wrap:break-word;background:${background[kind]};color:white`;
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.animation = "toast-out 0.3s ease-in forwards";
    setTimeout(() => {
      el.remove();
    }, 300);
  }, 3000);
}

export const toast = {
  success: (message: string): void => {
    show(message, "success");
  },
  error: (message: string): void => {
    show(message, "error");
  },
};
