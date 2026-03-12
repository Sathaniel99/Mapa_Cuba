import { useContext, createContext } from 'react'

export interface MapContextType {
  mapRef: React.MutableRefObject<L.Map | null>
  setMap: (map: L.Map) => void
  provincia: string
  setProvincia: (provincia: string) => void
}

export const MapContext = createContext<MapContextType | undefined>(undefined)

export const useMap = () => {
  const context = useContext(MapContext)
  if (!context) {
    throw new Error('useMap debe ser usado dentro de MapProvider')
  }
  return context
}
