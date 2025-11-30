import {type FC, useState} from 'react';
import {ThemeContext} from "./ThemeContext";
import {type ThemeProviderProps} from './types/types';

export const ThemeProvider: FC<ThemeProviderProps> = ({children}) => {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    return (
        <ThemeContext.Provider value={{theme, setTheme}}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;