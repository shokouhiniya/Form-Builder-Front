'use client';

import { useParams } from 'next/navigation';
import { FormBuilderView } from 'src/sections/forms/form-builder';

export default function Page() {
  const { id } = useParams();
  return <FormBuilderView formId={id} />;
}
