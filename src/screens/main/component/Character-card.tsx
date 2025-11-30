import type {ICharacterShort} from "@/screens/Rick-and-Morty/types/character";
import {Link} from "react-router";
import {cn} from "@/helpers/cn";


const CharacterCard = (props:ICharacterShort) => {
    return (
        <div key={props.id}>
            <Link to={`/character/${props.id}`}>
                <div className={cn("w-[300px] h-[300px] relative border-r-[5px] border-l-[5px] overflow-hidden")}>
                    <img className={cn("w-[300px] h-[300px] absolute t-0 l-0 z-0 ")} src={props.image}
                         alt={props.name}/>
                    <div className={cn("main-card-text  oneline-text truncate fixed z-3 w-[300px] text-center")}>{props.name}</div>
                </div>
            </Link>
        </div>
    );
};

export default CharacterCard;