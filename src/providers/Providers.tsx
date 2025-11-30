import type {FC, PropsWithChildren} from "react";
import TanstackQueryProvider from "./TanstackQueryProvider";
import ThemeProvider from "./theme-provider/ThemeProvider";

const Providers: FC<PropsWithChildren> = ({children}) => {
    return (
        <ThemeProvider>
            <TanstackQueryProvider>
                {children}
            </TanstackQueryProvider>
        </ThemeProvider>
    );
};

export default Providers;