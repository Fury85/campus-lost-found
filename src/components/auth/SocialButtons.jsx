import { Mail } from "lucide-react";

const socialClass =
  "flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-gray-200 py-2.5 text-sm font-semibold text-slate-800 hover:bg-gray-50";

const SocialButtons = () => (
  <>
    <div className="my-5 flex items-center gap-4 text-xs text-gray-500">
      <span className="h-px flex-1 bg-gray-200" />
      or continue with
      <span className="h-px flex-1 bg-gray-200" />
    </div>

    <div className="flex flex-col gap-3">
      <button type="button" className={socialClass}>
        Continue with Google
      </button>
      <button type="button" className={socialClass}>
        <Mail size={18} />
        Continue with University Email
      </button>
    </div>
  </>
);

export default SocialButtons;
