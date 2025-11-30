import {useTranslation} from "react-i18next";
import InProcess from "../components/InProcess";


const LangSwitcher = () => {
    const {i18n} = useTranslation();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng)
    }
    return (
        <div className={'flex gap-2'}>
            <select onChange={(e) => changeLanguage(e.target.value)}>
                <option value={"ua"}>ua</option>
                <option value={"en"}>en</option>

                <option value={""} disabled={true}><InProcess/></option>
            </select>
        </div>
    );
};

export default LangSwitcher;