'use client';

import { CRM } from '@/components/CRM';
import { useApp } from '@/contexts/AppContext';

export default function CRMPage() {
    const { contacts, addContact, updateContact, crmAction } = useApp();
    return <CRM contacts={contacts} onAddContact={addContact} onUpdateContact={updateContact} actionRequest={crmAction} />;
}
