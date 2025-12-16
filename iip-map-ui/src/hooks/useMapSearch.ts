// ============================================
// USE MAP SEARCH HOOK
// ============================================
// Custom hook để quản lý map search functionality

import { useState, useCallback, useRef, useEffect } from "react"

/**
 * Search result item
 */
export interface SearchResult {
  feature: any
  name: string
  province?: string
  address?: string
}

/**
 * Return type của useMapSearch hook
 */
export interface UseMapSearchReturn {
  query: string
  setQuery: (query: string) => void
  results: SearchResult[]
  showResults: boolean
  setShowResults: (show: boolean) => void
  handleSearch: (query: string, data: any) => void
  clearSearch: () => void
  searchBoxRef: React.RefObject<HTMLDivElement>
}

/**
 * Custom hook để quản lý map search state và logic
 * 
 * @returns Search state và handlers
 * 
 * @example
 * const { query, results, handleSearch } = useMapSearch()
 * 
 * // Handle search
 * handleSearch(searchQuery, industrialData)
 * 
 * // Display results
 * {results.map(result => <SearchResultItem key={result.name} result={result} />)}
 */
export function useMapSearch(): UseMapSearchReturn {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [showResults, setShowResults] = useState(false)
  const searchBoxRef = useRef<HTMLDivElement>(null)

  /**
   * Handle search logic
   */
  const handleSearch = useCallback((searchQuery: string, data: any) => {
    if (!data || !searchQuery.trim()) {
      setResults([])
      setShowResults(false)
      return
    }

    const lowerQuery = searchQuery.toLowerCase()
    const searchResults = data.features
      .filter((feature: any) => {
        const name = (feature.properties?.name || "").toLowerCase()
        const province = (feature.properties?.province || "").toLowerCase()
        const address = (feature.properties?.address || "").toLowerCase()
        return (
          name.includes(lowerQuery) ||
          province.includes(lowerQuery) ||
          address.includes(lowerQuery)
        )
      })
      .slice(0, 10) // Limit to 10 results
      .map((feature: any) => ({
        feature,
        name: feature.properties?.name || "N/A",
        province: feature.properties?.province,
        address: feature.properties?.address,
      }))

    setResults(searchResults)
    setShowResults(searchResults.length > 0)
  }, [])

  /**
   * Clear search
   */
  const clearSearch = useCallback(() => {
    setQuery("")
    setResults([])
    setShowResults(false)
  }, [])

  /**
   * Handle click outside to close dropdown
   */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target as Node)
      ) {
        setShowResults(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return {
    query,
    setQuery,
    results,
    showResults,
    setShowResults,
    handleSearch,
    clearSearch,
    searchBoxRef,
  }
}
