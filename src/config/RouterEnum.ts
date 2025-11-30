
export const RouterEnum = {
    MAIN: '/',
    CHARACTERS: '/characters',
    ABOUT: '/about',
    CHARACTER: '/character/:id',
}

export type RouterEnum = typeof RouterEnum[keyof typeof RouterEnum];