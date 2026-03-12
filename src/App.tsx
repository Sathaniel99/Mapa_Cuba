import { Main_section } from "./components/page-components/main_section";
import { Aside } from "./components/page-components/aside";
import { MapProvider } from "./context/leaflet/map-context";
import { StarsBackground } from "./components/animate-ui/components/backgrounds/stars";

export function App() {
  return (
    <div className="flex flex-col min-h-svh bg-black text-white relative overflow-hidden">
      
      <StarsBackground className="absolute top-0 left-0 z-0" />

      <header className="border-b border-white/25 p-4 bg-black/70 text-center text-3xl font-bold z-1">
        Mapa de Cuba
      </header>

      <main className="flex flex-1 w-full z-1">
        <MapProvider>

          <Aside />

          <Main_section />

        </MapProvider>
      </main>
    </div>
  );
}

export default App;
