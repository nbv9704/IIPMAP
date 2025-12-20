"use client"

import { useEffect, useRef, useState } from "react"
import mapboxgl from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"
import {
  DEFAULT_MAP_CENTER,
  DEFAULT_MAP_ZOOM,
  REGION_COLORS,
  ZONE_COLOR_NORMAL,
  ZONE_COLOR_HIGHLIGHTED,
} from "@/constants/mapConstants"
import {
  calculateDistanceKm,
  makeCircleGeoJSON,
  ensureLayerOnTop,
  findZonesInRadius,
} from "@/utils/mapHelpers"
import { fetchZonesGeoJSON } from "@/services/zoneService"
import { useGetZonesGeoJSONQuery } from "@/redux/slice/zonesApiSlice"

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || 'pk.eyJ1IjoiZ2lhdXRlbmJhbnRvYW4iLCJhIjoiY21oa2NqYTFnMDM4djJrcHFiYWszbDYyZSJ9.5ZQzIvVgVYD_SdtKBvxRRg'

/**
 * Props for InteractiveMap component
 */
interface InteractiveMapProps {
  /** Callback when a zone is clicked on the map */
  onZoneClick?: (zone: any) => void
  /** Callback when map is ready, provides flyTo function */
  onMapReady?: (flyToFn: (coordinates: [number, number], name: string, address: string) => void) => void
  /** Callback to show zone in list */
  onShowInList?: (zoneCode: string, zoneKind: string, zoneProvince: string) => void
  /** Initial map center coordinates */
  initialCenter?: [number, number]
  /** Initial map zoom level */
  initialZoom?: number
  /** Zone code to highlight on map */
  highlightedZone?: string
  /** Show search box */
  showSearch?: boolean
  /** Show radius search controls */
  showRadius?: boolean
  /** Show "Show in List" button in popups */
  showListButton?: boolean
}

/**
 * Interactive map component using Mapbox GL JS
 * Displays industrial zones and provinces with search and radius filtering
 */
export default function InteractiveMap({ 
  onZoneClick, 
  onMapReady, 
  onShowInList,
  initialCenter = DEFAULT_MAP_CENTER,
  initialZoom = DEFAULT_MAP_ZOOM,
  highlightedZone,
  showSearch = true,
  showRadius = true,
  showListButton = true
}: InteractiveMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const searchBoxRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [showResults, setShowResults] = useState(false)
  const [radiusKm, setRadiusKm] = useState(100)
  const [industrialData, setIndustrialData] = useState<any>(null)
  const [lastSearchPoint, setLastSearchPoint] = useState<[number, number] | null>(null)
  const currentPopup = useRef<mapboxgl.Popup | null>(null)

  // Fetch GeoJSON data using Redux API
  const { data: geoJSONData, isLoading: geoJSONLoading, error: geoJSONError } = useGetZonesGeoJSONQuery({
    languageCode: 'vi',
  })

  useEffect(() => {
    if (!mapContainer.current || map.current) return

    console.log('🗺️ Initializing Mapbox...')
    mapboxgl.accessToken = MAPBOX_TOKEN

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: initialCenter,
        zoom: initialZoom,
        pitch: 0,
        attributionControl: false, // Ẩn attribution/info button
      })

      // Add navigation control with custom options
      // showCompass: false - Ẩn compass/bearing button
      // showZoom: true - Giữ zoom buttons (+/-)
      // visualizePitch: false - Ẩn pitch visualization
      map.current.addControl(
        new mapboxgl.NavigationControl({
          showCompass: false,
          showZoom: true,
          visualizePitch: false
        }), 
        'bottom-right'
      )

      // Ensure industrial zones always on top after any style/render changes
      map.current.on('styledata', ensureIndustrialOnTop)
      map.current.on('idle', ensureIndustrialOnTop)

      map.current.on('load', () => {
        console.log('✅ Map loaded successfully')
        setIsLoading(false)
        loadProvinces()
        loadIndustrialZones()
        
        // Expose flyTo function to parent
        if (onMapReady && map.current) {
          onMapReady((coordinates: [number, number], name: string, address: string) => {
            if (!map.current) return
            
            map.current.flyTo({
              center: coordinates,
              zoom: Math.max(map.current.getZoom(), 12),
              speed: 0.8
            })

            new mapboxgl.Popup()
              .setLngLat(coordinates)
              .setHTML(`
                <div style="padding: 8px;">
                  <strong>${name}</strong><br>
                  ${address ? `<em>${address}</em><br>` : ''}
                </div>
              `)
              .addTo(map.current)
          })
        }
      })

      map.current.on('error', (e) => {
        console.error('❌ Map error:', e)
        setIsLoading(false)
      })
    } catch (error) {
      console.error('❌ Failed to initialize map:', error)
      setIsLoading(false)
    }

    return () => {
      map.current?.remove()
      map.current = null
    }
  }, [])

  // Reload map when GeoJSON data changes
  useEffect(() => {
    if (geoJSONData && map.current && map.current.isStyleLoaded()) {
      console.log('🔄 Reloading map with new GeoJSON data')
      loadIndustrialZones()
    }
  }, [geoJSONData])

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setShowResults(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const ensureIndustrialOnTop = () => {
    ensureLayerOnTop(map.current, 'industrial-zones-circles')
  }

  const loadProvinces = async () => {
    if (!map.current) return
    
    try {
      console.log('📍 Loading provinces...')
      const response = await fetch('/data/vn_provinces_34.geojson')
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      
      const data = await response.json()
      
      // Add color to each province
      data.features = data.features.map((feature: any, idx: number) => ({
        ...feature,
        properties: {
          ...feature.properties,
          color: REGION_COLORS[idx % REGION_COLORS.length]
        }
      }))
      
      console.log('✅ Provinces loaded:', data.features?.length || 0)
      
      if (map.current.getSource('provinces')) {
        (map.current.getSource('provinces') as mapboxgl.GeoJSONSource).setData(data)
      } else {
        map.current.addSource('provinces', {
          type: 'geojson',
          data: data
        })

        map.current.addLayer({
          id: 'provinces-fill',
          type: 'fill',
          source: 'provinces',
          paint: {
            'fill-color': ['get', 'color'],
            'fill-opacity': 0.4
          }
        })

        map.current.addLayer({
          id: 'provinces-outline',
          type: 'line',
          source: 'provinces',
          paint: {
            'line-color': '#242a61',
            'line-width': 1.8,
            'line-opacity': 0.9
          }
        })
      }
      
      // Ensure industrial zones stay on top after adding provinces
      ensureIndustrialOnTop()
    } catch (error) {
      console.error('❌ Failed to load provinces:', error)
    }
  }

  const loadIndustrialZones = async () => {
    if (!map.current) return
    
    try {
      console.log('🏭 Loading industrial zones...')
      
      // Use Redux API data if available, fallback to service
      let data
      if (geoJSONData) {
        console.log('✅ Using GeoJSON from Redux API')
        data = geoJSONData
      } else {
        console.log('⚠️ Fallback to service API')
        data = await fetchZonesGeoJSON()
      }
      
      setIndustrialData(data) // Store for search
      console.log('✅ Industrial zones loaded:', data.features?.length || 0)
      
      // Debug logging
      if (data.features && data.features.length > 0) {
        console.log('🔍 First GeoJSON Feature:', data.features[0])
      } else {
        console.warn('⚠️ No GeoJSON features found. Check:')
        console.warn('  1. GeoJSON data is imported to database')
        console.warn('  2. Zones have coordinates (latitude/longitude)')
        console.warn('  3. Zones are Active and Approved')
      }
      
      if (map.current.getSource('industrial-zones')) {
        (map.current.getSource('industrial-zones') as mapboxgl.GeoJSONSource).setData(data)
      } else {
        map.current.addSource('industrial-zones', {
          type: 'geojson',
          data: data
        })

        map.current.addLayer({
          id: 'industrial-zones-circles',
          type: 'circle',
          source: 'industrial-zones',
          paint: {
            'circle-radius': ['interpolate', ['linear'], ['zoom'], 4, 4, 12, 10],
            'circle-color': [
              'case',
              ['==', ['get', 'code'], highlightedZone || ''],
              ZONE_COLOR_HIGHLIGHTED,
              ZONE_COLOR_NORMAL
            ],
            'circle-stroke-color': '#fff',
            'circle-stroke-width': [
              'case',
              ['==', ['get', 'code'], highlightedZone || ''],
              3, // Thicker stroke for highlighted
              2
            ],
            'circle-pitch-alignment': 'map'
          }
        }) // No beforeId - will be moved to top by ensureIndustrialOnTop()

        // Click handler
        map.current.on('click', 'industrial-zones-circles', (e) => {
          if (!e.features || !e.features[0]) return
          
          const feature = e.features[0]
          const coords = (feature.geometry as any).coordinates.slice()
          const props = feature.properties || {}

          // Close previous popup if exists
          if (currentPopup.current) {
            currentPopup.current.remove()
          }

          // Create popup with better styling and "Show in List" button
          const popupContent = document.createElement('div')
          popupContent.className = 'map-popup-content'
          
          // Combine address and province into one line
          const fullLocation = [props.address, props.province].filter(Boolean).join(', ')
          
          popupContent.innerHTML = `
            <div class="map-popup-header">
              <h4>${props.name || 'N/A'}</h4>
            </div>
            ${fullLocation ? `<p class="map-popup-location">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>${fullLocation}</span>
            </p>` : ''}
            ${showListButton ? `<button class="map-popup-btn" id="show-in-list-btn">
              Xem trong danh sách
            </button>` : ''}
          `

          const popup = new mapboxgl.Popup({ 
            closeButton: true,
            closeOnClick: false,
            maxWidth: '320px'
          })
            .setLngLat(coords)
            .setDOMContent(popupContent)
            .addTo(map.current!)

          currentPopup.current = popup

          // Add click handler for the button
          const btn = popupContent.querySelector('#show-in-list-btn')
          if (btn && onShowInList) {
            btn.addEventListener('click', () => {
              onShowInList(props.code, props.kind, props.province)
              popup.remove()
            })
          }

          if (onZoneClick) {
            onZoneClick(props)
          }
        })

        // Cursor pointer
        map.current.on('mouseenter', 'industrial-zones-circles', () => {
          if (map.current) map.current.getCanvas().style.cursor = 'pointer'
        })

        map.current.on('mouseleave', 'industrial-zones-circles', () => {
          if (map.current) map.current.getCanvas().style.cursor = ''
        })
      }
      
      // Ensure industrial zones are on top
      ensureIndustrialOnTop()
    } catch (error) {
      console.error('❌ Failed to load industrial zones:', error)
    }
  }

  const handleSearch = (query: string) => {
    if (!industrialData || !query.trim()) {
      setSearchResults([])
      setShowResults(false)
      return
    }

    const lowerQuery = query.toLowerCase()
    const results = industrialData.features.filter((feature: any) => {
      const name = (feature.properties?.name || '').toLowerCase()
      const province = (feature.properties?.province || '').toLowerCase()
      const address = (feature.properties?.address || '').toLowerCase()
      return name.includes(lowerQuery) || province.includes(lowerQuery) || address.includes(lowerQuery)
    }).slice(0, 10)

    setSearchResults(results)
    setShowResults(results.length > 0)
  }

  const flyToZone = (feature: any) => {
    if (!map.current || !feature.geometry?.coordinates) return
    
    const coords = feature.geometry.coordinates
    map.current.flyTo({
      center: coords,
      zoom: Math.max(map.current.getZoom(), 11),
      speed: 0.8
    })

    const props = feature.properties || {}
    new mapboxgl.Popup()
      .setLngLat(coords)
      .setHTML(`
        <div style="padding: 8px;">
          <strong>${props.name || 'N/A'}</strong><br>
          ${props.address ? `<em>${props.address}</em><br>` : ''}
          ${props.province ? `Tỉnh: ${props.province}<br>` : ''}
        </div>
      `)
      .addTo(map.current)

    setLastSearchPoint(coords)
    setShowResults(false)
  }

  const searchInRadius = () => {
    if (!map.current || !industrialData || !lastSearchPoint) {
      alert('Vui lòng tìm kiếm một địa điểm trước')
      return
    }

    // Convert GeoJSON features to zones format for findZonesInRadius
    interface ZoneWithFeature {
      coordinates: [number, number]
      feature: any
    }
    
    const zones: ZoneWithFeature[] = industrialData.features.map((feature: any) => ({
      coordinates: feature.geometry?.coordinates as [number, number],
      feature,
    }))

    // Find zones in radius using utility function
    const nearby = findZonesInRadius<ZoneWithFeature>(lastSearchPoint, zones, radiusKm)

    console.log(`Found ${nearby.length} zones within ${radiusKm}km`)

    // Add circle layer using utility function
    const circleGeoJSON = makeCircleGeoJSON(lastSearchPoint, radiusKm)
    
    if (map.current.getSource('search-circle')) {
      (map.current.getSource('search-circle') as mapboxgl.GeoJSONSource).setData(circleGeoJSON)
    } else {
      map.current.addSource('search-circle', {
        type: 'geojson',
        data: circleGeoJSON
      })
      map.current.addLayer({
        id: 'search-circle-layer',
        type: 'line',
        source: 'search-circle',
        paint: {
          'line-color': '#00e5ff',
          'line-width': 2,
          'line-dasharray': [2, 2]
        }
      })
    }

    // Highlight nearby zones
    if (map.current.getSource('nearby-zones')) {
      (map.current.getSource('nearby-zones') as mapboxgl.GeoJSONSource).setData({
        type: 'FeatureCollection',
        features: nearby.map(item => item.zone.feature)
      })
    } else {
      map.current.addSource('nearby-zones', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: nearby.map(item => item.zone.feature)
        }
      })
      map.current.addLayer({
        id: 'nearby-zones-layer',
        type: 'circle',
        source: 'nearby-zones',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 6, 12, 12],
          'circle-color': '#00e5ff',
          'circle-stroke-color': '#fff',
          'circle-stroke-width': 2
        }
      })
    }

    // Ensure industrial zones stay on top
    ensureIndustrialOnTop()

    alert(`Tìm thấy ${nearby.length} KCN/CCN trong bán kính ${radiusKm}km`)
  }



  return (
    <div className="interactive-map-container">
      {isLoading && (
        <div className="map-loading">
          <div className="spinner"></div>
          <p>Đang tải bản đồ...</p>
        </div>
      )}
      
      {/* Search Box - Top Left */}
      {showSearch && <div className="map-search-box" ref={searchBoxRef}>
        <input
          type="text"
          placeholder="🔍 Tìm KCN/CCN..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            handleSearch(e.target.value)
          }}
          onFocus={() => searchResults.length > 0 && setShowResults(true)}
        />
        {showResults && searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((feature, idx) => (
              <div
                key={idx}
                className="search-result-item"
                onClick={() => flyToZone(feature)}
              >
                <strong>{feature.properties?.name}</strong>
                <br />
                <small>{feature.properties?.province}</small>
              </div>
            ))}
          </div>
        )}
      </div>}

      {/* Radius Search - Top Right */}
      {showRadius && <div className="map-radius-panel">
        <div className="radius-input-group">
          <input
            type="number"
            min="1"
            max="500"
            value={radiusKm}
            onChange={(e) => setRadiusKm(Number(e.target.value))}
            placeholder="km"
          />
          <button onClick={searchInRadius} disabled={!lastSearchPoint} title="Tìm trong bán kính">
            📍
          </button>
        </div>
      </div>}

      <div ref={mapContainer} className="map-canvas" />
    </div>
  )
}
