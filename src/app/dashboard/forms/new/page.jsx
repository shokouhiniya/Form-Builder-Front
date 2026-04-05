import { CONFIG } from 'src/global-config';
import { FormBuilderView } from 'src/sections/forms/form-builder';

export const metadata = { title: `فرم جدید - ${CONFIG.appName}` };

export default function Page() {
  return <FormBuilderView />;
}
