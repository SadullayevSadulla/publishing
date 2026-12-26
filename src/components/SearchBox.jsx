import { t } from '../i18n/index.js';
import Icon from './Icon.jsx';

export default function SearchBox({ value, onChange, onSubmit, placeholder }) {
  return (
    <form
      className="sb"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
    >
      <Icon name="search" />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button className="btn blue">{t('Qidirish')}</button>
    </form>
  );
}
