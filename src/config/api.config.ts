
const SERVER_ULR = import.meta.env.VITE_SERVER_URL;
export const API_URL = `${SERVER_ULR}/api`;

export const getCharactersMassive = (id:number[]) => `${API_URL}/character/${id.join(',')}`;
export const getOneCharacter = (id:number) => `${API_URL}/character/${id}`;
export const getCharactersPage = (id:number) => `${API_URL}/character/?page=${id}`;

