import { Wheat } from 'lucide-react';

export default function AppLogo() {
    return (
        <div className="flex min-w-0 flex-1 items-center gap-3 overflow-hidden">
            {/* LOGO ICON */}
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#dfbd81] text-[#573923]">
                <Wheat className="size-6" />
            </div>

            {/* PROJECT NAME */}
            <div className="flex min-w-0 flex-1 flex-col justify-center overflow-hidden">
                <span className="whitespace-nowrap text-[12px] font-bold tracking-wide text-[#573923]">
                    COMMERCIAL BAKERY
                </span>

                <span className="mt-1 whitespace-nowrap text-[8px] font-semibold tracking-[0.12em] text-[#a17c4d]">
                    INVENTORY MANAGEMENT
                </span>
            </div>
        </div>
    );
}
