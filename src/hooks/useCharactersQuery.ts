import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {CharacterService} from "../services/CharacterService";
import {type ICharacter, type ICharactersPageResponse} from "../screens/Rick-and-Morty/types/character";
import {useCharactersFilterStore} from "../store/useCharactersFilterStore";


export const useCharactersQuery = (id:number) => {
    const filters = useCharactersFilterStore((state) => state.filters)
    return useQuery({
        queryKey: ['characters-page', filters, id],
        queryFn: () => CharacterService.getCharactersPage(filters, id)
                .then(res => res?.data as ICharactersPageResponse),
        placeholderData: keepPreviousData
    })

}
export const useOneCharacterQuery = (id:number) => {
    return useQuery({
        queryKey: ['character', id],
        queryFn: async () => {
            await new Promise(res => setTimeout(res, 2000));
            return CharacterService.getOneCharacter(id)
            .then(res => res?.data as ICharacter)},
        placeholderData: keepPreviousData
    })

}