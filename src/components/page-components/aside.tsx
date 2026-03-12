import { RippleButton } from "../animate-ui/components/buttons/ripple";
import cubaIcon from '../../assets/cuba_icon.png'
import { useMap } from "@/context/leaflet/use-map";



const provincias = [
    { name: "Pinar del Río", id: "pinar-del-rio", lat: 22.4175, lng: -83.6981 },
    { name: "Artemisa", id: "artemisa", lat: 22.8131, lng: -82.7618 },
    { name: "La Habana", id: "la-habana", lat: 23.1136, lng: -82.3666 },
    { name: "Mayabeque", id: "mayabeque", lat: 22.8927, lng: -82.0478 },
    { name: "Matanzas", id: "matanzas", lat: 22.5767, lng: -81.5469 },
    { name: "Cienfuegos", id: "cienfuegos", lat: 22.1467, lng: -80.4364 },
    { name: "Villa Clara", id: "villa-clara", lat: 22.4067, lng: -79.9647 },
    { name: "Sancti Spíritus", id: "sancti-spiritus", lat: 21.9297, lng: -79.4425 },
    { name: "Ciego de Ávila", id: "ciego-de-avila", lat: 21.8481, lng: -78.7631 },
    { name: "Camagüey", id: "camaguey", lat: 21.3808, lng: -77.9169 },
    { name: "Las Tunas", id: "las-tunas", lat: 20.9617, lng: -76.9544 },
    { name: "Granma", id: "granma", lat: 20.3833, lng: -76.6406 },
    { name: "Holguín", id: "holguin", lat: 20.8872, lng: -76.2631 },
    { name: "Santiago de Cuba", id: "santiago-de-cuba", lat: 20.0208, lng: -75.8267 },
    { name: "Guantánamo", id: "guantanamo", lat: 20.1444, lng: -75.2092 },
];


export const Aside = () => {

    const { setProvincia } = useMap()

    const handleProvinceClick = (provinceName: string) => {
        setProvincia(provinceName)
    }

    return (
        <aside className="border-r flex-col justify-between border-white/25 hidden sm:flex sm:w-72 lg:w-64 p-4 bg-black/70">
            <div className="flex flex-col items-center h-fit">
                <h1 className="border-b-2 border-white p-2 pt-0 w-full text-center text-xl font-bold">Provincias</h1>
                <div className="w-full flex flex-col gap-2 my-2">
                    {provincias.map(province => (
                        <RippleButton key={province.id} size={"sm"} onClick={() => handleProvinceClick(province.name)}>
                            {province.name}
                        </RippleButton>
                    ))}
                </div>
            </div>

            <img src={cubaIcon} alt="Icono de Cuba" className="" />
        </aside>
    )
}