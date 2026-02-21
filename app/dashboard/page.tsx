import { Generator } from "./_components/generator";

export default async function DashboardPage({
    searchParams,
}: {
    searchParams: Promise<{ id?: string }>;
}) {
    const { id } = await searchParams;

    return (
        <div className="h-full flex flex-col">
            <Generator id={id ? parseInt(id) : undefined} />
        </div>
    );
}
