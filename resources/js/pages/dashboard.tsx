import { Head, usePage } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { dashboard } from '@/routes';

export default function Dashboard() {
    const { auth } = usePage().props as any;
    const role = auth.user.role;

    const roleInfo = {
        superadmin: {
            title: 'Super Admin Dashboard',
            description: 'Full system access and configuration.',
            color: 'text-purple-600 dark:text-purple-400',
        },
        admin: {
            title: 'Admin Dashboard',
            description: 'Manage users, courses, and site settings.',
            color: 'text-blue-600 dark:text-blue-400',
        },
        teacher: {
            title: 'Teacher Dashboard',
            description: 'Manage your courses and interact with students.',
            color: 'text-green-600 dark:text-green-400',
        },
        student: {
            title: 'Student Dashboard',
            description: 'Track your progress and continue learning.',
            color: 'text-orange-600 dark:text-orange-400',
        },
    };

    const currentRole =
        roleInfo[role as keyof typeof roleInfo] || roleInfo.student;

    return (
        <>
            <Head title={currentRole.title} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="mb-4">
                    <h1 className={`text-2xl font-bold ${currentRole.color}`}>
                        {currentRole.title}
                    </h1>
                    <p className="text-neutral-600 dark:text-neutral-400">
                        {currentRole.description}
                    </p>
                </div>

                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-sidebar-border/70 bg-neutral-100/50 dark:border-sidebar-border dark:bg-neutral-800/50">
                        <div className="z-10 text-center">
                            <span className="text-lg font-semibold tracking-wider uppercase">
                                {role} Stats
                            </span>
                        </div>
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/10 dark:stroke-neutral-100/10" />
                    </div>
                    <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-sidebar-border/70 bg-neutral-100/50 dark:border-sidebar-border dark:bg-neutral-800/50">
                        <div className="z-10 text-center">
                            <span className="text-lg font-semibold tracking-wider uppercase">
                                {role} Activities
                            </span>
                        </div>
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/10 dark:stroke-neutral-100/10" />
                    </div>
                    <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-sidebar-border/70 bg-neutral-100/50 dark:border-sidebar-border dark:bg-neutral-800/50">
                        <div className="z-10 text-center">
                            <span className="text-lg font-semibold tracking-wider uppercase">
                                {role} Reports
                            </span>
                        </div>
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/10 dark:stroke-neutral-100/10" />
                    </div>
                </div>
                <div className="relative min-h-screen flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 bg-neutral-100/30 p-6 md:min-h-min dark:border-sidebar-border dark:bg-neutral-800/30">
                    <div className="z-10">
                        <h2 className="mb-4 text-xl font-semibold">
                            Main {role} Content Area
                        </h2>
                        <p>
                            Ini adalah area konten utama khusus untuk role{' '}
                            <strong>{role}</strong>.
                        </p>
                    </div>
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/5 dark:stroke-neutral-100/5" />
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
