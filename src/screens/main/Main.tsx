import Header from "../../components/Header"
import {useTranslation} from "react-i18next";
import {cn} from "../../helpers/cn";
import {useCharactersQuery} from "../../hooks/useCharactersQuery";
import type {ICharacterShort} from "../../screens/Rick-and-Morty/types/character";
import CharacterCard from "@/screens/main/component/Character-card";
import Footer from "@/components/Footer";

const Main = () => {
    const getRandomInt = () =>
    {
        return Math.floor(Math.random() * 43);
    }
    const {t} = useTranslation();
    const {data, isLoading} = useCharactersQuery(getRandomInt());
    return (
        <>
            <Header/>
            <div className={cn("bg-gray-500 min-h-[100vh]")}>
                <h1 className={cn("font-bold selection w-[100%] text-center text-[100px]")}>{t("header.name")}</h1>
                {isLoading ?
                    <div className={"carousel border-t-[7px] border-b-[7px] bg-[var(--orange-main)] skeleton"}>
                    {Array.from({ length: 10 }, (_, i) => (
                            <div key={i} className={cn(' w-[300px] h-[300px]')}></div>
                        ))}
                    </div>
                    : data ?
                        <>
                            <div className={"carousel border-t-[7px] border-b-[7px] bg-[var(--orange-main)]"}>
                                <div className={cn("group")}>
                                    {data.results.map((item: ICharacterShort) =>
                                      <CharacterCard {...item}></CharacterCard>)}
                                </div>
                                <div className={cn("group")}>
                                    {data.results.map((item: ICharacterShort) =>
                                        <CharacterCard {...item}></CharacterCard>)}
                                </div>
                            </div>
                        </> : <></>}
            </div>
            <Footer></Footer>
        </>

    );
};

export default Main;