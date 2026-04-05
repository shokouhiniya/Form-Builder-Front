'use client';

import { useParams } from 'next/navigation';
import { ResponsesView } from 'src/sections/forms/responses-view';

export default function Page() {
  const { id } = useParams();
  return <ResponsesView formId={id} />;
}
