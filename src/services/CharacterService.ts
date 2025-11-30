import instance from "./interseptor";
import { getCharactersPage, getOneCharacter} from "../config/api.config";


export const CharacterService =  {
    getCharactersPage: (params: Record<string, string | undefined>, id:number) =>
        instance({
            url: getCharactersPage(id),
            method: "GET",
            params,
        }),
    getOneCharacter: (id:number) =>
        instance({
            url: getOneCharacter(id),
            method: "GET",
        }),
};