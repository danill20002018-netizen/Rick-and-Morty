import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import {cn} from "../../helpers/cn";
import {useTranslation} from "react-i18next";

const About = () => {
    const {t} = useTranslation();
    return (
        <div className={cn('h-[100px] ')}>
            <Header/>
            <div className={'flex '}>
                <Sidebar/>
                <div>
                    <h2>{t("About")}</h2>
                </div>

            </div>
        </div>
    );
};

export default About;