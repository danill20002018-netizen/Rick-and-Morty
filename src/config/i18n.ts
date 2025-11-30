import i18n from 'i18next';
import enTrans from "../locals/en/translations.json"
import uaTrans from "../locals/ua/translations.json"
import {initReactI18next} from "react-i18next";

const resources = {
    en: { translation: enTrans },
    ua: { translation: uaTrans }
}

i18n
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'ua',
        lng: 'ua',

        interpolation: {
            escapeValue: false,
        },
        ns: ['translation'],
        defaultNS: 'translation',
    })

export default i18n;