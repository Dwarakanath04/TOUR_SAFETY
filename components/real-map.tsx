"use client"

import { useEffect, useRef, useState } from "react"

interface MapMarker {
  id: number
  lat: number
  lng: number
  title: string
  description: string
  severity: string
  reportCount: number
}

interface RealMapProps {
  markers: MapMarker[]
  center?: { lat: number; lng: number }
  zoom?: number
  onMapClick?: (lat: number, lng: number) => void
  userLocation?: { lat: number; lng: number } | null
}

export function RealMap({ markers, center = { lat: 20, lng: 0 }, zoom = 2, onMapClick, userLocation }: RealMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [mapInstance, setMapInstance] = useState<any>(null)
  const [leafletLoaded, setLeafletLoaded] = useState(false)
  const markersRef = useRef<any[]>([])
  const userMarkerRef = useRef<any>(null)

  // Load Leaflet CSS and JS from CDN
  useEffect(() => {
    if (typeof window === "undefined") return

    // Check if already loaded
    if ((window as any).L) {
      setLeafletLoaded(true)
      return
    }

    // Load CSS
    const cssLink = document.createElement("link")
    cssLink.rel = "stylesheet"
    cssLink.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
    cssLink.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
    cssLink.crossOrigin = ""
    document.head.appendChild(cssLink)

    // Load JS
    const script = document.createElement("script")
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
    script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
    script.crossOrigin = ""
    script.async = true

    script.onload = () => {
      setLeafletLoaded(true)
    }

    document.body.appendChild(script)

    return () => {
      // Cleanup
      if (document.head.contains(cssLink)) {
        document.head.removeChild(cssLink)
      }
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  // Initialize map
  useEffect(() => {
    if (!leafletLoaded || !mapRef.current || mapInstance) return

    const L = (window as any).L
    if (!L) return

    // Create map instance
    const map = L.map(mapRef.current).setView([center.lat, center.lng], zoom)

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map)

    // Handle map clicks
    if (onMapClick) {
      map.on("click", (e: any) => {
        onMapClick(e.latlng.lat, e.latlng.lng)
      })
    }

    setMapInstance(map)

    return () => {
      map.remove()
    }
  }, [leafletLoaded, center.lat, center.lng, zoom])

  // Update markers
  useEffect(() => {
    if (!mapInstance || !leafletLoaded) return

    const L = (window as any).L
    if (!L) return

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current = []

    // Add new markers
    markers.forEach((marker) => {
      // Determine marker color based on severity
      let markerColor = "#fbbf24" // yellow for low
      if (marker.severity === "high") {
        markerColor = "#ef4444" // red
      } else if (marker.severity === "medium") {
        markerColor = "#f97316" // orange
      }

      // Create custom icon
      const customIcon = L.divIcon({
        className: "custom-marker",
        html: `
          <div style="position: relative;">
            <svg width="32" height="40" viewBox="0 0 32 40" fill="${markerColor}" stroke="#fff" strokeWidth="2">
              <path d="M16 0C7.2 0 0 7.2 0 16c0 8.8 16 24 16 24s16-15.2 16-24C32 7.2 24.8 0 16 0z"/>
            </svg>
            <div style="position: absolute; top: -2px; right: -2px; background: white; color: black; border-radius: 50%; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; border: 1px solid #666;">
              ${marker.reportCount}
            </div>
          </div>
        `,
        iconSize: [32, 40],
        iconAnchor: [16, 40],
        popupAnchor: [0, -40],
      })

      const leafletMarker = L.marker([marker.lat, marker.lng], { icon: customIcon })
        .addTo(mapInstance)
        .bindPopup(
          `
          <div style="min-width: 200px;">
            <strong style="font-size: 14px;">${marker.title}</strong>
            <p style="margin: 4px 0; font-size: 12px; color: #666;">${marker.description}</p>
            <div style="display: flex; justify-content: space-between; margin-top: 8px; font-size: 11px;">
              <span style="background: ${markerColor}; color: white; padding: 2px 8px; border-radius: 4px; text-transform: uppercase;">${marker.severity}</span>
              <span>${marker.reportCount} reports</span>
            </div>
          </div>
        `,
        )

      markersRef.current.push(leafletMarker)
    })
  }, [mapInstance, markers, leafletLoaded])

  // Update user location marker
  useEffect(() => {
    if (!mapInstance || !leafletLoaded || !userLocation) return

    const L = (window as any).L
    if (!L) return

    // Remove existing user marker
    if (userMarkerRef.current) {
      userMarkerRef.current.remove()
    }

    // Create pulsing blue marker for user location
    const userIcon = L.divIcon({
      className: "user-location-marker",
      html: `
        <div style="position: relative; width: 20px; height: 20px;">
          <div style="position: absolute; width: 20px; height: 20px; background: #3b82f6; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);"></div>
          <div style="position: absolute; width: 20px; height: 20px; background: #3b82f6; border-radius: 50%; opacity: 0.3; animation: pulse 2s infinite;"></div>
        </div>
        <style>
          @keyframes pulse {
            0% { transform: scale(1); opacity: 0.3; }
            50% { transform: scale(1.5); opacity: 0; }
            100% { transform: scale(1); opacity: 0.3; }
          }
        </style>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    })

    const userMarker = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
      .addTo(mapInstance)
      .bindPopup("<strong>Your Location</strong>")

    userMarkerRef.current = userMarker

    // Center map on user location
    mapInstance.setView([userLocation.lat, userLocation.lng], 12)
  }, [mapInstance, userLocation, leafletLoaded])

  if (!leafletLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-muted rounded-lg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-sm text-muted-foreground">Loading map...</p>
        </div>
      </div>
    )
  }

  return <div ref={mapRef} className="w-full h-full rounded-lg" />
}
