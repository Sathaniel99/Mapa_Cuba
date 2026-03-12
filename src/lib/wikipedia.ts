export interface WikipediaInfo {
  title: string
  extract: string
  fullContent: string
  url: string
  imageUrl?: string
  categories: string[]
  links: string[]
}

export async function getWikipediaInfo(
  provinceName: string
): Promise<WikipediaInfo | null> {
  try {
    // Primera llamada para obtener extracto completo y metadatos
    const response = await fetch(
      `https://es.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
        provinceName
      )}&prop=extracts|pageimages|categories|links&explaintext=true&exintro=false&format=json&origin=*&piprop=thumbnail&pithumbsize=400&cllimit=50&pllimit=50`
    )

    const data = await response.json()
    const pages = data.query.pages
    const page = Object.values(pages)[0] as any

    if (page.missing !== undefined) {
      return null
    }

    // Extraer categorías
    const categories = page.categories
      ? page.categories.map((cat: any) => cat.title.replace('Categoría:', ''))
      : []

    // Extraer enlaces internos
    const links = page.links
      ? page.links.slice(0, 20).map((link: any) => link.title) // Limitar a 20 enlaces
      : []

    // Obtener imagen si existe
    const imageUrl = page.thumbnail ? page.thumbnail.source : undefined

    return {
      title: page.title,
      extract: page.extract ? page.extract.substring(0, 1000) + '...' : "No hay información disponible.",
      fullContent: page.extract || "No hay información disponible.",
      url: `https://es.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
      imageUrl,
      categories,
      links,
    }
  } catch (error) {
    console.error("Error fetching Wikipedia info:", error)
    return null
  }
}
