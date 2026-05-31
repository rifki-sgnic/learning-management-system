import { Head, Link } from '@inertiajs/react';
import { BookOpen, ChevronRight, GraduationCap } from 'lucide-react';
import Heading from '@/components/heading';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import teacher from '@/routes/teacher';

interface SubjectClassroom {
    id: number;
    subject: { name: string; code: string };
    classroom: { grade: number; class_name: { name: string } };
}

export default function LmsIndex({
    subjects,
}: {
    subjects: SubjectClassroom[];
}) {
    return (
        <>
            <Head title="My Classes" />
            <div className="flex-1 space-y-4 p-8 pt-6">
                <div className="flex items-center justify-between">
                    <Heading
                        title="Learning Management System"
                        description="Select a class to manage its curriculum and materials."
                    />
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {subjects.length > 0 ? (
                        subjects.map((item) => (
                            <Card
                                key={item.id}
                                className="transition-colors hover:border-primary/50"
                            >
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        {item.subject.code}
                                    </CardTitle>
                                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">
                                        {item.subject.name}
                                    </div>
                                    <p className="mt-1 flex items-center text-xs text-muted-foreground">
                                        <GraduationCap className="mr-1 h-3 w-3" />
                                        Class {item.classroom.grade}{' '}
                                        {item.classroom.class_name.name}
                                    </p>
                                    <Button
                                        asChild
                                        className="mt-4 w-full"
                                        variant="outline"
                                    >
                                        <Link
                                            href={
                                                teacher.lms.builder(item.id).url
                                            }
                                        >
                                            Manage Content
                                            <ChevronRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <div className="col-span-full rounded-lg border-2 border-dashed py-12 text-center">
                            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
                            <h3 className="mt-4 text-lg font-semibold">
                                No Classes Assigned
                            </h3>
                            <p className="text-muted-foreground">
                                You don't have any subject-classrooms assigned
                                yet.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
