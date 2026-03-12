import React, { type ReactNode, useRef, useState } from 'react'
import type L from 'leaflet'
import { MapContext } from './use-map'

export const MapProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const mapRef = useRef<L.Map | null>(null)
  const [provincia, set_Provincia] = useState("")

  const setMap = (map: L.Map) => {
    mapRef.current = map
  }

  const setProvincia = (provincia: string) => {
    set_Provincia(provincia)
  }

  return (
    <MapContext.Provider value={{ mapRef, setMap, provincia, setProvincia }}>
      {children}
    </MapContext.Provider>
  )
}
