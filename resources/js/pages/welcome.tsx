
import { Head, Link, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';
import {
    Wheat,
    Package,
    Warehouse,
    ClipboardCheck,
    ArrowRight,
    ShieldCheck,
    Boxes,
    ChartNoAxesCombined,
} from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Commercial Bakery | Home" />

            <div className="min-h-screen bg-[#FAF8F4] text-[#38291F]">

                {/* NAVIGATION */}
                <header className="sticky top-0 z-50 border-b border-[#EAE3D9] bg-[#FAF8F4]/95 backdrop-blur">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#70492D] text-[#F5D6A5]">
                                <Wheat size={25} />
                            </div>

                            <div>
                                <h1 className="text-lg font-bold tracking-wide">
                                    COMMERCIAL BAKERY
                                </h1>
                                <p className="text-[10px] font-medium tracking-[0.2em] text-[#A57945]">
                                    INVENTORY MANAGEMENT
                                </p>
                            </div>
                        </Link>

                        <nav className="flex items-center gap-3">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="rounded-lg bg-[#70492D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#553722]"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[#70492D] transition hover:bg-[#EFE8DE]"
                                    >
                                        Log In
                                    </Link>

                                    <Link
                                        href={route('register')}
                                        className="rounded-lg bg-[#70492D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#553722]"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* HERO SECTION */}
                <main>
                    <section className="relative overflow-hidden">
                        <div className="mx-auto grid min-h-[610px] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">

                            {/* LEFT CONTENT */}
                            <div className="relative z-10">
                                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DCC9AD] bg-[#F3EBDD] px-4 py-2">
                                    <Wheat size={15} className="text-[#A57945]" />
                                    <span className="text-xs font-bold tracking-widest text-[#795333]">
                                        WHOLESALE INVENTORY MANAGEMENT
                                    </span>
                                </div>

                                <h2 className="max-w-2xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                    Smarter Inventory.
                                    <span className="block text-[#A57945]">
                                        Better Bakery Operations.
                                    </span>
                                </h2>

                                <p className="mt-7 max-w-xl text-base leading-8 text-[#75675B]">
                                    Welcome to the Commercial Bakery Wholesale
                                    Flour & Ingredient Inventory System. A
                                    centralized platform for managing
                                    ingredients, suppliers, warehouses, and
                                    inventory batches efficiently.
                                </p>

                                <div className="mt-9 flex flex-wrap gap-4">
                                    {auth.user ? (
                                        <Link
                                            href={route('dashboard')}
                                            className="inline-flex items-center gap-3 rounded-lg bg-[#70492D] px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#553722]"
                                        >
                                            Go to Dashboard
                                            <ArrowRight size={18} />
                                        </Link>
                                    ) : (
                                        <Link
                                            href={route('login')}
                                            className="inline-flex items-center gap-3 rounded-lg bg-[#70492D] px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#553722]"
                                        >
                                            Get Started
                                            <ArrowRight size={18} />
                                        </Link>
                                    )}

                                    <a
                                        href="#features"
                                        className="rounded-lg border border-[#D8CBB9] bg-white px-7 py-4 text-sm font-semibold text-[#70492D] transition hover:bg-[#F3EBDD]"
                                    >
                                        Explore Features
                                    </a>
                                </div>

                                <div className="mt-12 flex flex-wrap gap-8 border-t border-[#E5DCCF] pt-7">
                                    <div>
                                        <p className="text-2xl font-bold text-[#70492D]">01</p>
                                        <p className="mt-1 text-xs text-[#887A6D]">Centralized System</p>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-[#70492D]">02</p>
                                        <p className="mt-1 text-xs text-[#887A6D]">Inventory Monitoring</p>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-[#70492D]">03</p>
                                        <p className="mt-1 text-xs text-[#887A6D]">Quality Management</p>
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT VISUAL */}
                            <div className="relative">
                                <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#E9D8BC]/50 blur-3xl" />

                                <div className="relative overflow-hidden rounded-3xl bg-[#553722] p-8 shadow-2xl sm:p-12">
                                    <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
                                    <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full border border-white/10" />

                                    <div className="relative z-10">
                                        <div className="mb-10 flex items-center justify-between">
                                            <div>
                                                <p className="text-xs font-semibold tracking-widest text-[#E6B978]">
                                                    INVENTORY OVERVIEW
                                                </p>
                                                <h3 className="mt-2 text-2xl font-bold text-white">
                                                    Manage Everything
                                                </h3>
                                            </div>
                                            <Wheat size={38} className="text-[#E6B978]" />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                                                <Package className="mb-5 text-[#E6B978]" size={28} />
                                                <h4 className="font-semibold text-white">Ingredients</h4>
                                                <p className="mt-1 text-xs text-white/60">Ingredient records</p>
                                            </div>

                                            <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                                                <Warehouse className="mb-5 text-[#E6B978]" size={28} />
                                                <h4 className="font-semibold text-white">Warehouses</h4>
                                                <p className="mt-1 text-xs text-white/60">Storage locations</p>
                                            </div>

                                            <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                                                <Boxes className="mb-5 text-[#E6B978]" size={28} />
                                                <h4 className="font-semibold text-white">Inventory Batches</h4>
                                                <p className="mt-1 text-xs text-white/60">Stock monitoring</p>
                                            </div>

                                            <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                                                <ClipboardCheck className="mb-5 text-[#E6B978]" size={28} />
                                                <h4 className="font-semibold text-white">Inspections</h4>
                                                <p className="mt-1 text-xs text-white/60">Quality control</p>
                                            </div>
                                        </div>

                                        <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                                            <ShieldCheck className="text-[#E6B978]" size={24} />
                                            <p className="text-sm text-white/80">
                                                Organized inventory and quality management.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </section>

                    {/* FEATURES */}
                    <section id="features" className="border-t border-[#EAE3D9] bg-white py-20">
                        <div className="mx-auto max-w-7xl px-6 lg:px-10">

                            <div className="mx-auto mb-14 max-w-2xl text-center">
                                <p className="text-xs font-bold tracking-[0.2em] text-[#A57945]">
                                    SYSTEM FEATURES
                                </p>
                                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                                    Everything Your Inventory Needs
                                </h2>
                                <p className="mt-4 leading-7 text-[#887A6D]">
                                    A unified system designed to organize and
                                    monitor wholesale flour and ingredient inventory.
                                </p>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                {[
                                    {
                                        icon: Package,
                                        title: 'Ingredient Management',
                                        description: 'Organize ingredient information and supplier records.',
                                    },
                                    {
                                        icon: Warehouse,
                                        title: 'Warehouse Management',
                                        description: 'Manage warehouse locations and storage information.',
                                    },
                                    {
                                        icon: ChartNoAxesCombined,
                                        title: 'Inventory Monitoring',
                                        description: 'Monitor inventory batches, quantities, and stock values.',
                                    },
                                    {
                                        icon: ClipboardCheck,
                                        title: 'Quality Inspections',
                                        description: 'Record quality inspections and monitor ingredient conditions.',
                                    },
                                ].map((feature) => (
                                    <div
                                        key={feature.title}
                                        className="rounded-2xl border border-[#EAE3D9] bg-[#FAF8F4] p-7 transition hover:-translate-y-1 hover:border-[#C9A77D] hover:shadow-lg"
                                    >
                                        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFE4D3] text-[#795333]">
                                            <feature.icon size={25} />
                                        </div>
                                        <h3 className="text-lg font-bold">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-7 text-[#887A6D]">
                                            {feature.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </main>

                {/* FOOTER */}
                <footer className="bg-[#38291F] px-6 py-8 text-white">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                        <div>
                            <h3 className="font-bold tracking-wider">
                                COMMERCIAL BAKERY
                            </h3>
                            <p className="mt-1 text-xs text-white/50">
                                Wholesale Flour & Ingredient Inventory System
                            </p>
                        </div>

                        <p className="text-xs text-white/50">
                            © 2026 Commercial Bakery. All rights reserved.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
