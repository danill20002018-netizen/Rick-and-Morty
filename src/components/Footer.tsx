import {cn} from "@/helpers/cn";
import {useTranslation} from "react-i18next";

const Footer = () => {
    const {t} = useTranslation();
    return (
        <div className={cn("bg-gray-500 p-[10px] ")}>
            <h2 className={cn("font-medium selection w-[100%] text-start text-[75px]")}>{t("footer.name")}</h2>
        </div>
    );
};

export default Footer;