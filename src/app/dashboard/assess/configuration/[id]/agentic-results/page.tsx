import { AgenticResults } from '@/features/dashboard/configuration/agentic-results';

type PageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function AgenticResultsPage({ params }: PageProps) {
    const { id } = await params;

    return <AgenticResults />;
}
