import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    Package,
    Boxes,
    AlertTriangle,
    XCircle,
    Warehouse,
    Truck,
    ShieldCheck,
    Plus,
    ArrowRight,
    CircleDollarSign,
    ClipboardCheck,
    CalendarClock,
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface DashboardProps {
    totalIngredients: number;
    totalBatches: number;
    expiringSoon: number;
    failedBatches: number;
    expiredBatches: number;
    totalSuppliers: number;
    totalWarehouses: number;
    activeInspectors: number;
    totalInventoryValue: number;
    qualityStatusCounts: {
        Passed: number;
        Pending: number;
        Failed: number;
    };
    recentBatches: Array<{
        batch_id: number;
        batch_number: string;
        quantity_kg: string | number;
        expiry_date: string;
        quality_status: string;
        ingredient?: { ingredient_name: string };
        warehouse?: { warehouse_name: string };
    }>;
    recentInspections: Array<{
        inspection_id: number;
        inspector_name: string;
        inspection_date: string;
        quality_status: string;
        inspector?: { full_name: string };
        inventory_batch?: {
            batch_number: string;
            ingredient?: { ingredient_name: string };
        };
    }>;
}

export default function Dashboard({
    totalIngredients = 0,
    totalBatches = 0,
    expiringSoon = 0,
    failedBatches = 0,
    expiredBatches = 0,
    totalSuppliers = 0,
    totalWarehouses = 0,
    activeInspectors = 0,
    totalInventoryValue = 0,
    qualityStatusCounts = { Passed: 0, Pending: 0, Failed: 0 },
    recentBatches = [],
    recentInspections = [],
}: DashboardProps) {
    const stats = [
        {
            title: 'Total Ingredients',
            value: totalIngredients,
            icon: Package,
            iconColor: 'text-[#956d40]',
            iconBg: 'bg-[#f0e8da]',
        },
        {
            title: 'Inventory Batches',
            value: totalBatches,
            icon: Boxes,
            iconColor: 'text-[#77966b]',
            iconBg: 'bg-[#e8eee3]',
        },
        {
            title: 'Expiring Soon',
            value: expiringSoon,
            icon: AlertTriangle,
            iconColor: 'text-[#b18443]',
            iconBg: 'bg-[#f5eddd]',
        },
        {
            title: 'Failed Batches',
            value: failedBatches,
            icon: XCircle,
            iconColor: 'text-[#b65f4f]',
            iconBg: 'bg-[#f5e5e1]',
        },
    ];

    const secondaryStats = [
        {
            title: 'Suppliers',
            value: totalSuppliers,
            icon: Truck,
            href: '/suppliers',
        },
        {
            title: 'Warehouses',
            value: totalWarehouses,
            icon: Warehouse,
            href: '/warehouses',
        },
        {
            title: 'Active Inspectors',
            value: activeInspectors,
            icon: ShieldCheck,
            href: '/inspectors',
        },
        {
            title: 'Inventory Value',
            value: `₱${Number(totalInventoryValue).toLocaleString('en-PH', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })}`,
            icon: CircleDollarSign,
            href: '/inventory-batches',
        },
    ];

    const qualityRows = [
        {
            label: 'Passed',
            value: qualityStatusCounts.Passed,
            color: 'bg-[#77966b]',
            textColor: 'text-[#55734b]',
        },
        {
            label: 'Pending',
            value: qualityStatusCounts.Pending,
            color: 'bg-[#c69a55]',
            textColor: 'text-[#a47b37]',
        },
        {
            label: 'Failed',
            value: qualityStatusCounts.Failed,
            color: 'bg-[#b65f4f]',
            textColor: 'text-[#a84f40]',
        },
    ];

    const qualityTotal = qualityRows.reduce(
        (total, row) => total + row.value,
        0,
    );

    const statusStyle = (status: string) => {
        if (status === 'Passed') {
            return 'bg-[#e7eee2] text-[#55734b]';
        }

        if (status === 'Failed') {
            return 'bg-[#f5e5e1] text-[#a84f40]';
        }

        return 'bg-[#f5eddd] text-[#a47b37]';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard Overview" />

            <div className="min-h-full bg-[#f8f6f1] p-4 text-[#35271f] md:p-6">
                <div className="mx-auto flex max-w-[1600px] flex-col gap-6">

                    {/* PAGE HEADER */}
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-sm font-semibold text-[#a17c4d]">
                                Operations Overview
                            </p>

                            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#35271f] md:text-3xl">
                                Commercial Bakery Inventory
                            </h1>

                            <p className="mt-1 text-sm text-[#84776d]">
                                Monitor stock, quality, expiry, and supplier activity.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <Link
                                href="/inventory-batches/create"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#68452e] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#503321]"
                            >
                                <Plus size={16} />
                                New Batch
                            </Link>

                            <Link
                                href="/quality-inspections/create"
                                className="inline-flex items-center gap-2 rounded-lg border border-[#d8cbb8] bg-white px-4 py-2.5 text-sm font-semibold text-[#68452e] transition hover:bg-[#f1eadf]"
                            >
                                <ClipboardCheck size={16} />
                                New Inspection
                            </Link>
                        </div>
                    </div>

                    {/* MAIN STATISTICS */}
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {stats.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={stat.title}
                                    className="rounded-xl border border-[#e7dfd2] bg-white p-5 shadow-sm transition hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium text-[#84776d]">
                                            {stat.title}
                                        </p>

                                        <div className={`rounded-lg p-2.5 ${stat.iconBg}`}>
                                            <Icon className={`h-5 w-5 ${stat.iconColor}`} />
                                        </div>
                                    </div>

                                    <p className="mt-4 text-3xl font-bold text-[#493322]">
                                        {stat.value.toLocaleString()}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    {/* SECONDARY STATISTICS */}
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {secondaryStats.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <Link
                                    key={stat.title}
                                    href={stat.href}
                                    className="group rounded-xl border border-[#e7dfd2] bg-white p-4 shadow-sm transition hover:border-[#b99a6d] hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="rounded-lg bg-[#f0e8da] p-2.5">
                                            <Icon className="h-4 w-4 text-[#956d40]" />
                                        </div>

                                        <ArrowRight className="h-4 w-4 text-[#a99c8f] transition group-hover:translate-x-1 group-hover:text-[#68452e]" />
                                    </div>

                                    <p className="mt-3 text-sm text-[#84776d]">
                                        {stat.title}
                                    </p>

                                    <p className="mt-1 text-xl font-bold text-[#493322]">
                                        {stat.value}
                                    </p>
                                </Link>
                            );
                        })}
                    </div>

                    {/* RECENT BATCHES AND QUALITY */}
                    <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">

                        {/* RECENT INVENTORY BATCHES */}
                        <section className="overflow-hidden rounded-xl border border-[#e7dfd2] bg-white shadow-sm">
                            <div className="flex items-center justify-between border-b border-[#eee7dc] p-5">
                                <div>
                                    <h2 className="font-bold text-[#493322]">
                                        Recent Inventory Batches
                                    </h2>

                                    <p className="text-sm text-[#95877a]">
                                        Latest batch activity
                                    </p>
                                </div>

                                <Link
                                    href="/inventory-batches"
                                    className="text-sm font-semibold text-[#946b3e] hover:text-[#573923] hover:underline"
                                >
                                    View all
                                </Link>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="bg-[#f8f5ef] text-[#806f5e]">
                                        <tr>
                                            <th className="p-4 text-left font-semibold">Batch</th>
                                            <th className="p-4 text-left font-semibold">Ingredient</th>
                                            <th className="p-4 text-left font-semibold">Warehouse</th>
                                            <th className="p-4 text-left font-semibold">Status</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-[#f0ebe3]">
                                        {recentBatches.length > 0 ? (
                                            recentBatches.map((batch) => (
                                                <tr
                                                    key={batch.batch_id}
                                                    className="transition hover:bg-[#fcfaf6]"
                                                >
                                                    <td className="whitespace-nowrap p-4 font-semibold text-[#573923]">
                                                        {batch.batch_number}
                                                    </td>

                                                    <td className="p-4 text-[#6e6258]">
                                                        {batch.ingredient?.ingredient_name ?? 'N/A'}
                                                    </td>

                                                    <td className="p-4 text-[#6e6258]">
                                                        {batch.warehouse?.warehouse_name ?? 'N/A'}
                                                    </td>

                                                    <td className="p-4">
                                                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle(batch.quality_status)}`}>
                                                            {batch.quality_status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan={4}
                                                    className="p-8 text-center text-[#a99c8f]"
                                                >
                                                    No inventory batches found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* BATCH QUALITY */}
                        <section className="rounded-xl border border-[#e7dfd2] bg-white p-5 shadow-sm">
                            <div className="mb-5">
                                <h2 className="font-bold text-[#493322]">
                                    Batch Quality
                                </h2>

                                <p className="text-sm text-[#95877a]">
                                    Current quality distribution
                                </p>
                            </div>

                            <div className="flex h-3 overflow-hidden rounded-full bg-[#eee8df]">
                                {qualityRows.map((row) => (
                                    <div
                                        key={row.label}
                                        className={row.color}
                                        style={{
                                            width: `${qualityTotal > 0 ? (row.value / qualityTotal) * 100 : 0}%`,
                                        }}
                                    />
                                ))}
                            </div>

                            <div className="mt-6 space-y-4">
                                {qualityRows.map((row) => (
                                    <div
                                        key={row.label}
                                        className="flex items-center justify-between text-sm"
                                    >
                                        <div className="flex items-center gap-2">
                                            <span className={`h-2.5 w-2.5 rounded-full ${row.color}`} />
                                            <span className="text-[#6e6258]">
                                                {row.label}
                                            </span>
                                        </div>

                                        <span className={`font-bold ${row.textColor}`}>
                                            {row.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* ALERTS AND RECENT INSPECTIONS */}
                    <div className="grid gap-6 xl:grid-cols-2">

                        {/* INVENTORY ALERTS */}
                        <section className="rounded-xl border border-[#e7dfd2] bg-white p-5 shadow-sm">
                            <h2 className="font-bold text-[#493322]">
                                Inventory Alerts
                            </h2>

                            <p className="mb-4 text-sm text-[#95877a]">
                                Conditions requiring attention
                            </p>

                            <div className="space-y-3">
                                <Link
                                    href="/inventory-batches"
                                    className="flex items-center justify-between rounded-lg border border-[#eee5d7] bg-[#fcfaf6] p-4 transition hover:bg-[#f5f0e7]"
                                >
                                    <div className="flex items-center gap-3">
                                        <AlertTriangle className="h-5 w-5 text-[#b18443]" />

                                        <span className="text-sm font-medium text-[#574536]">
                                            Expiring within 7 days
                                        </span>
                                    </div>

                                    <span className="font-bold text-[#a47b37]">
                                        {expiringSoon}
                                    </span>
                                </Link>

                                <Link
                                    href="/inventory-batches"
                                    className="flex items-center justify-between rounded-lg border border-[#eee5d7] bg-[#fcfaf6] p-4 transition hover:bg-[#f5f0e7]"
                                >
                                    <div className="flex items-center gap-3">
                                        <CalendarClock className="h-5 w-5 text-[#b66c45]" />

                                        <span className="text-sm font-medium text-[#574536]">
                                            Already expired
                                        </span>
                                    </div>

                                    <span className="font-bold text-[#b66c45]">
                                        {expiredBatches}
                                    </span>
                                </Link>

                                <Link
                                    href="/quality-inspections"
                                    className="flex items-center justify-between rounded-lg border border-[#eee5d7] bg-[#fcfaf6] p-4 transition hover:bg-[#f5f0e7]"
                                >
                                    <div className="flex items-center gap-3">
                                        <XCircle className="h-5 w-5 text-[#b65f4f]" />

                                        <span className="text-sm font-medium text-[#574536]">
                                            Failed quality batches
                                        </span>
                                    </div>

                                    <span className="font-bold text-[#b65f4f]">
                                        {failedBatches}
                                    </span>
                                </Link>
                            </div>
                        </section>

                        {/* RECENT INSPECTIONS */}
                        <section className="overflow-hidden rounded-xl border border-[#e7dfd2] bg-white shadow-sm">
                            <div className="flex items-center justify-between border-b border-[#eee7dc] p-5">
                                <div>
                                    <h2 className="font-bold text-[#493322]">
                                        Recent Inspections
                                    </h2>

                                    <p className="text-sm text-[#95877a]">
                                        Latest quality records
                                    </p>
                                </div>

                                <Link
                                    href="/quality-inspections"
                                    className="text-sm font-semibold text-[#946b3e] hover:text-[#573923] hover:underline"
                                >
                                    View all
                                </Link>
                            </div>

                            <div className="divide-y divide-[#f0ebe3]">
                                {recentInspections.length > 0 ? (
                                    recentInspections.map((inspection) => (
                                        <div
                                            key={inspection.inspection_id}
                                            className="flex items-center justify-between gap-4 p-4 transition hover:bg-[#fcfaf6]"
                                        >
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-[#574536]">
                                                    {inspection.inspector?.full_name ?? inspection.inspector_name}
                                                </p>

                                                <p className="truncate text-xs text-[#a99c8f]">
                                                    {inspection.inventory_batch?.ingredient?.ingredient_name
                                                        ?? inspection.inventory_batch?.batch_number
                                                        ?? 'Inspection record'}
                                                </p>
                                            </div>

                                            <div className="shrink-0 text-right">
                                                <p className={`text-xs font-semibold ${
                                                    inspection.quality_status === 'Passed'
                                                        ? 'text-[#55734b]'
                                                        : inspection.quality_status === 'Failed'
                                                            ? 'text-[#a84f40]'
                                                            : 'text-[#a47b37]'
                                                }`}>
                                                    {inspection.quality_status}
                                                </p>

                                                <p className="mt-1 text-xs text-[#a99c8f]">
                                                    {String(inspection.inspection_date).slice(0, 10)}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="p-8 text-center text-sm text-[#a99c8f]">
                                        No quality inspections found.
                                    </p>
                                )}
                            </div>
                        </section>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}
