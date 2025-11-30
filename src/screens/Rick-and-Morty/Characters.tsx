import {useState, useMemo} from "react";
import {useCharactersQuery} from "../../hooks/useCharactersQuery";
import {Pagination} from "./components/Pagination"
import {type ICharacterShort} from "./types/character";
import Header from "../../components/Header";
import {cn} from "../../helpers/cn";
import {Link} from "react-router";
import {useTranslation} from "react-i18next";
import {useCharactersFilterStore} from "../../store/useCharactersFilterStore";
import eraser from "@/assets/png/eraser.png";
import Footer from "@/components/Footer";

const Characters = () => {
    const [page, setPage] = useState(1);
    const apiPage = Math.ceil(page / 2);
    const {data, isLoading} = useCharactersQuery(apiPage);

    const {filters, setFilter, resetFilters}=useCharactersFilterStore();

    const {t} = useTranslation();

    const items = useMemo(() => {
        if (!data) return [];
        const startIndex = page % 2 === 1 ? 0 : 10;
        return data.results.slice(startIndex, startIndex + 10);
    }, [data, page]);

    if (isLoading) return <div>Loading...</div>;

    return (
        <>
            <Header/>
            <div className={cn("flex-col top-0 left-0 relative ")}>

                <div className={cn("h-[45px] justify-self-center bg-gray-500 p-[5px] sticky top-0 right-0 border-[5px] border-t-0  border-white")}>
                    <input
                        type={'text'}
                        placeholder={t('filter.name')}
                        value={filters.name}
                        onChange={(e) => setFilter('name', e.target.value)}
                    />
                    <select
                        className={cn('border-r border-l')}
                        value={filters.status}
                        onChange={(e) => setFilter('status', e.target.value)}
                    >
                        <option value={"Dead"}>{t('character.status.Dead.Male')}</option>
                        <option value={"Alive"}>{t('character.status.Alive.Male')}</option>
                        <option value={"unknown"}>{t('character.status.unknown.Male')}</option>
                        <option value={""}>{t('filter.default')}</option>
                    </select>
                    <select
                        value={filters.gender}
                        onChange={(e) => setFilter('gender', e.target.value)}
                    >
                        <option value={"Male"}>{t('character.gender.Male')}</option>
                        <option value={"Female"}>{t('character.gender.Female')}</option>
                        <option value={"Genderless"}>{t('character.gender.Genderless')}</option>
                        <option value={"unknown"}>{t('character.gender.unknown')}</option>
                        <option value={""}>{t('filter.default')}</option>
                    </select>
                    <select
                        className={cn('border-r border-l')}
                        value={filters.species}
                        onChange={(e) => setFilter('species', e.target.value)}
                    >
                        <option value={"Human"}>{t('character.species.Human')}</option>
                        <option value={"Mythological Creature"}>{t('character.species.Mythological Creature')}</option>
                        <option value={"Robot"}>{t('character.species.Robot')}</option>
                        <option value={"Alien"}>{t('character.species.Alien')}</option>
                        <option value={"Animal"}>{t('character.species.Animal')}</option>
                        <option value={"Humanoid"}>{t('character.species.Humanoid')}</option>
                        <option value={"unknown"}>{t('character.species.unknown')}</option>
                        <option value={""}>{t('filter.default')}</option>
                    </select>
                    <button className={cn('align-middle content-center p-[5px] h-[100%]')} onClick={()=>{resetFilters()}}><img className={'h-[20px]'} src={eraser} alt={''}/></button>
                </div>
                <div className={cn("grid grid-cols-2 gap-4 m-[5px] justify-self-center")}>
                    {items.map((item: ICharacterShort) => (
                        <div key={item.id} className={cn("flex h-[200px] w-[500px] bg-gray-500 rounded overflow-hidden ")}>
                            <img className={cn(`border-r-[8px] ${item.status==="Alive"?"border-green-500":item.status==="Dead"?"border-red-500": "border-gray-600"}`)} src={item.image} alt={""}/>
                            <div className={cn("characters-card flex flex-col justify-between mt-[15px] ")}>
                                <div className={cn(``)}>
                                    <h3 className={cn(`card-text oneline-text truncate  text-center w-[295px] ${item.gender==="Female"?"text-pink-400":item.gender==="Male"?"text-blue-500": "text-gray-600"}`)}>{item.name}</h3>

                                </div>
                                <Link className={cn("self-end border-2 p-[5px] pt-[1px] border-b-0 w-min bg-white")} to={`/character/${item.id}`}>{t('character-page.details')}</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Pagination
                currentPage={page}
                onPageChange={setPage}
                totalPages={Math.ceil(data ? data.info.pages : 0)}
            />
            <Footer></Footer>
        </>
    );
};

export default Characters;
