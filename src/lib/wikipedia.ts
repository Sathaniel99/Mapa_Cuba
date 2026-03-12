export interface WikipediaInfo {
  title: string
  extract: string
  url: string
}

export async function getWikipediaInfo(
  provinceName: string
): Promise<WikipediaInfo | null> {
  try {
    const response = await fetch(
      `https://es.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
        provinceName
      )}&prop=extracts|pageimages&explaintext=true&format=json&origin=*`
    )

    const data = await response.json()
    const pages = data.query.pages
    const page = Object.values(pages)[0] as any

    if (page.missing !== undefined) {
      return null
    }

    return {
      title: page.title,
      extract: page.extract || "No hay información disponible.",
      url: `https://es.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
    }
  } catch (error) {
    console.error("Error fetching Wikipedia info:", error)
    return null
  }
}
