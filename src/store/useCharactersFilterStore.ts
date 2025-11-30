import {create} from "zustand/react";


type Filters = {
    name: string,
    status: string,
    species: string,
    gender: string,
}

type FilterStore = {
    filters: Filters,
    setFilter: (key: keyof Filters, value: string) => void;
    resetFilters: () => void;
}

const initialState: Filters = {
    name: "",
    status: "",
    species: "",
    gender: "",
}

export const useCharactersFilterStore = create<FilterStore>((set) => ({
    filters: initialState,
    setFilter: (key, value) =>
        set((state) => ({filters: {...state.filters, [key]: value}})),
    resetFilters: () => set({filters: initialState})
}))