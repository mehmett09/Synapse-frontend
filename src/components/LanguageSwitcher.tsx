import { useTranslation } from 'react-i18next'
import { languages } from '../i18n'

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  return (
    <div className="languages" role="group" aria-label={t('language.label')}>
      {languages.map(code => (
        <button key={code} type="button" aria-label={t(`language.${code}`)}
          aria-pressed={i18n.resolvedLanguage === code}
          onClick={() => void i18n.changeLanguage(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
