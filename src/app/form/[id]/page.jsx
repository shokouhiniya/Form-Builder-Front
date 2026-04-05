'use client';

import { useParams } from 'next/navigation';
import { FormClientView } from 'src/sections/form-client/view';

export default function Page() {
  const { id } = useParams();
  return <FormClientView formId={id} />;
}
