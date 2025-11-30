import {cn} from "../helpers/cn";
import word1 from "../assets/png/construction.png";
import work2 from "../assets/png/excavator.png";

const InProcess = () => {
    return (
        <div className={cn("select-none m-[5px] border-[3px] border-amber-300 justify-center content-center flex gap-[5px]")}><img className={cn("h-[20px]")} src={word1} alt={""}/><p>in process</p> <img className={cn("h-[20px]")} src={work2} alt={""}/></div>
    );
};

export default InProcess;