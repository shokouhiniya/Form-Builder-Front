import { CONFIG } from 'src/global-config';
import { FormsListView } from 'src/sections/forms/view';

export const metadata = { title: `فرم‌ها - ${CONFIG.appName}` };

export default function Page() {
  return <FormsListView />;
}
