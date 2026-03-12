import { Button } from "../ui/button"
import { ExternalLink } from "lucide-react"
import { useMap } from "@/context/leaflet/use-map"
import { useState, useEffect } from "react"
import { getWikipediaInfo, type WikipediaInfo } from "@/lib/wikipedia"
import { BubbleBackground } from "../animate-ui/components/backgrounds/bubble"
import { LightRays } from "../ui/light-rays"

export const Main_section = () => {

    const { provincia } = useMap()


    return (
        <section className="border-l border-white/25 flex-1 flex flex-col gap-2 p-2 sm:p-3 md:p-4">

            <div className='border border-white/25 rounded flex-1 w-full max-w-5xl mx-auto bg-black/70'></div>

            <div className='border border-white/25 rounded flex-1 w-full max-w-5xl mx-auto bg-black/70 relative overflow-hidden'>
                {provincia ? <Prov_select provincia={provincia} /> : <Not_select />}
            </div>
        </section>
    )
}

const Prov_select = ({ provincia }: { provincia: string }) => {
    const [info, setInfo] = useState<WikipediaInfo | null>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchInfo = async () => {
            setLoading(true)
            const wikiInfo = await getWikipediaInfo(provincia)
            setInfo(wikiInfo)
            setLoading(false)
        }

        fetchInfo()
    }, [provincia])

    return (
        <div className="flex flex-col h-full relative">
            <LightRays />
            <div className="bg-gray-500/10 border-b border-white/70">

                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-0 mx-2 sm:mx-6 py-2 sm:py-3 relative shrink-0">
                    <Button
                        className="cursor-pointer absolute left-0"
                        variant={"outline"}
                        size={"sm"}
                        onClick={() => info && window.open(info.url, '_blank')}
                        disabled={!info}
                    >
                        Ver en Wikipedia <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>

                    <h1 className="w-full text-center text-base sm:text-lg">{provincia}</h1>
                </div>

            </div>

            <div className="flex-1 overflow-y-auto px-2 sm:px-4 py-2">

                {loading ? (
                    <div className="flex justify-center items-center h-full relative">
                        <BubbleBackground className="absolute top-0 left-0 rounded-2xl opacity-10" />
                        <p className="text-gray-400">Cargando información...</p>
                    </div>
                ) : info ? (
                    <div className="space-y-4">
                        <h2 className="text-lg font-semibold text-white">{info.title}</h2>

                        {info.imageUrl && (
                            <div className="flex justify-center">
                                <img
                                    src={info.imageUrl}
                                    alt={info.title}
                                    className="max-w-full h-auto shadow-xl/30 rounded-lg shadow-lg max-h-48 object-cover"
                                />
                            </div>
                        )}

                        <div className="space-y-3">
                            <div>
                                <h3 className="text-md font-medium text-white mb-2">Información General</h3>
                                <p className="text-gray-300 text-sm leading-relaxed">
                                    {info.fullContent}
                                </p>
                            </div>

                            {info.categories.length > 0 && (
                                <div>
                                    <h3 className="text-md font-medium text-white mb-2">Categorías</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {info.categories.slice(0, 10).map((category, index) => (
                                            <span
                                                key={index}
                                                className="px-2 py-1 bg-blue-900/50 text-blue-200 text-xs rounded-full"
                                            >
                                                {category}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {info.links.length > 0 && (
                                <div>
                                    <h3 className="text-md font-medium text-white mb-2">Enlaces relacionados</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                                        {info.links.slice(0, 15).map((link, index) => (
                                            <a
                                                key={index}
                                                href={`https://es.wikipedia.org/wiki/${encodeURIComponent(link)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-400 hover:text-blue-300 text-xs underline truncate"
                                            >
                                                {link}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="flex justify-center items-center h-full">
                        <p className="text-gray-400">No se encontró información sobre {provincia}</p>
                    </div>
                )}
            </div>

        </div>
    )
}

// Cuando no tengo provincia seleccionada
const Not_select = () => {
    return (
        <div className="flex justify-center items-center w-full h-full p-4">
            <div className="rounded text-gray-300 border-3 border-gray-300 text-lg sm:text-2xl md:text-3xl p-4 sm:p-6 md:p-10 border-dashed hover:bg-gray-900/50 transition-all text-center">
                <h1 className="select-none">Selecciona una provincia</h1>
            </div>
        </div>
    )
}