import {BrowserRouter, Route, type RouteObject, Routes} from "react-router"
import {RouterEnum} from "./config/RouterEnum";
import Providers from "./providers/Providers";
import Characters from "./screens/Rick-and-Morty/Characters";
import Main from "./screens/main/Main"
import About from "./screens/about/About"
import Character from "./screens/character/Character";

export default function App() {

    const routes: Array<RouteObject> = [
        {path: RouterEnum.MAIN, element: <Main/>},
        {path: RouterEnum.CHARACTERS, element: <Characters/>},
        {path: RouterEnum.ABOUT, element: <About/>},
        {path: RouterEnum.CHARACTER, element: <Character/>},
    ]

    return (
        <Providers>
            <BrowserRouter>
                <Routes>
                    {routes.map((route, index) => (
                        <Route key={index} path={route.path} element={route.element}/>
                    ))}
                </Routes>
            </BrowserRouter>
        </Providers>
    )
}