import { MessageSquare, Phone } from "lucide-react";
import { contact } from "./data";

/** Fixed Call / Text bar on small screens. The page adds matching bottom padding so it never covers content. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-[var(--a1z-line)] bg-[rgb(var(--a1z-bg-rgb)/0.95)] p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
      <a href={contact.tel} className="a1z-btn a1z-btn-primary w-full">
        <Phone className="h-4 w-4" aria-hidden /> Call
      </a>
      <a href={contact.sms} className="a1z-btn a1z-btn-ghost w-full">
        <MessageSquare className="h-4 w-4" aria-hidden /> Text
      </a>
    </div>
  );
}
