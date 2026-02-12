'use client';

import { Pipeline } from '@/components/Pipeline';
import { useApp } from '@/contexts/AppContext';

export default function PipelinesPage() {
    const { pipelines, deals, contacts } = useApp();
    return <Pipeline pipelines={pipelines} deals={deals} contacts={contacts} />;
}
