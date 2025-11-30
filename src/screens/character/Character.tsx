import Header from "../../components/Header";
import {useTranslation} from "react-i18next";
import {Link, useParams} from "react-router";
import {useOneCharacterQuery} from "@/hooks/useCharactersQuery";
import {cn} from "@/helpers/cn";
import Footer from "@/components/Footer";

const Character = () => {
    const {t} = useTranslation();
    const {id} = useParams<{ id: string }>();
    const {data, isLoading} = useOneCharacterQuery(Number(id)!);
    return (
        <>
            <Header/>
            <div>
                <div className={cn('flex justify-center mt-[10px] min-h-[100vh]')}>
                    {isLoading ?
                        <div className={cn('skeleton w-[300px] h-[300px]')}></div> :
                        <div className={cn('border rounded-[5px] overflow-hidden w-[300px] h-min')}>
                            {data && <div className={cn('flex flex-col')}>
                                <Link to={data.url}>
                                    <img src={data.image} alt={''}/>
                                </Link>
                                <div className={'self-center main-card-text text-center w-[300px]'}>{data.name}</div>
                                <div className={cn('m-[10px] mt-0')}>
                                    <div className={cn('flex gap-1 justify-between ')}>
                                        <div>{t(`character.status.${data.status}.${data.gender}`)}</div>
                                        <Link className={cn('clickable text-right')}
                                              to={data.location.url}>{data.location.name}</Link>
                                    </div>
                                    <div className={cn('flex gap-1 justify-between')}>
                                        <div>{t(`character.species.${data.species}`)}</div>
                                        <div>{t(`character.gender.${data.gender}`)}</div>
                                    </div>
                                </div>
                            </div>}
                        </div>
                    }
                    <div>

                        <div>
                            <div className={'text-center w-[200px]'}>{t('character-page.list-of-location')}</div>
                            {data &&
                                <ol className={cn('flex flex-col w-[100%] justify-center')}>
                                    {data.episode.map((item) =>
                                        <li className={cn('list-disc self-center')}><Link className={cn('clickable')} to={item}>{item.split('/').slice(-2).join(' ')}</Link>
                                        </li>)}

                                </ol>
                            }
                        </div>
                    </div>
                </div>
            </div>
            <Footer></Footer>
        </>
    );
};

export default Character;