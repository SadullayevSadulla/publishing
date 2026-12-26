import { t } from '../i18n/index.js';
import { useToast } from '../context/ToastContext.jsx';

export function useCopy() {
  const say = useToast();
  return async (text, done) => {
    try {
      await navigator.clipboard.writeText(text);
      say(done);
    } catch {
      say(t('Nusxa olinmadi. Matnni belgilab, qo‘lda ko‘chiring.'));
    }
  };
}
