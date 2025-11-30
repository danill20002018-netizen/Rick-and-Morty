export interface ICharacterShort {
    id: number;
    name: string;
    status: string;
    species: string;
    gender: string;
    image: string;
}
interface IApiInfo {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
}

interface IApiOrigin {
    name: string;
    url: string;
}

export interface ICharacter {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;
    origin: IApiOrigin;
    location: IApiOrigin;
    image: string;
    episode: string[];
    url: string;
    created: string;
}

export interface ICharactersPageResponse {
    info: IApiInfo;
    results: ICharacter[];
}

