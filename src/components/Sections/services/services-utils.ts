import { servicesData } from "./services-details";

export interface Service {
  id: string;
  icon: string;
  category: string;
  title: string;
  slug: string;
  order: number;
  metaDescription: string;
  metaKeywords: string;
  serviceIcon?: string;
  serviceThumb?: string;
}

export interface CategoryGroup {
  name: string;
  description: string;
  services: Service[];
}

const PEXELS_API_KEY = "y6WP5reQNH7abdL2uzdLTyV8pq0kMmF3CHf7ZNkiHo98DXIvORUOBSfi";
const FALLBACK_IMAGE = "assets/imgs/service/services-card/service_0001.jpg";

/**
 * Fetch image from Pexels API with localStorage URL caching to save API limits.
 */
export async function fetchPexelsImage(
  query: string,
  randomize: boolean = false
): Promise<string> {
  const cacheKey = `pexels_url_${query.toLowerCase().replace(/\s+/g, "_")}_${
    randomize ? "rand" : "single"
  }`;

  // Check localStorage cache first
  try {
    const cachedUrl = localStorage.getItem(cacheKey);
    if (cachedUrl) {
      return cachedUrl;
    }
  } catch (e) {
    console.warn("Storage access error:", e);
  }

  if (!PEXELS_API_KEY) {
    return FALLBACK_IMAGE;
  }

  const perPage = randomize ? 15 : 1;
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(
    query
  )}&per_page=${perPage}`;

  try {
    const response = await fetch(url, {
      headers: { Authorization: PEXELS_API_KEY },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.photos && data.photos.length > 0) {
      const photo = randomize
        ? data.photos[Math.floor(Math.random() * data.photos.length)]
        : data.photos[0];

      const imageUrl = photo.src.large || photo.src.original;

      // Cache the URL
      try {
        localStorage.setItem(cacheKey, imageUrl);
      } catch (cacheErr) {
        console.warn("Failed to cache pexels URL:", cacheErr);
      }

      return imageUrl;
    }
  } catch (err) {
    console.error("Error fetching image from Pexels:", err);
  }

  return FALLBACK_IMAGE;
}

/**
 * Category descriptions for each service group
 */
export const categoryDescriptions: Record<string, string> = {
  "Media & Advertising":
    "Reach your audience through high-impact digital channels, streaming TV, and automated programmatic ad buying.",
  "Growth & Strategy":
    "Scale your business with sustainable organic growth, expert SEO, and comprehensive content marketing strategies.",
  "Tech & Development":
    "Leverage cutting-edge technology, interactive rich media, and innovative development to build next-gen digital experiences.",
  "General Services":
    "Comprehensive digital solutions tailored specifically to help your business thrive in the modern landscape.",
};

/**
 * Get services grouped by category from services-details
 */
export function getGroupedServices(): CategoryGroup[] {
  const services: Service[] = (servicesData as any).services as Service[];
  const grouped: Record<string, Service[]> = {};

  services.forEach((service) => {
    const cat = service.category || "General Services";
    if (!grouped[cat]) {
      grouped[cat] = [];
    }
    grouped[cat].push(service);
  });

  return Object.keys(grouped).map((catName) => ({
    name: catName,
    description:
      categoryDescriptions[catName] ||
      categoryDescriptions["General Services"],
    services: grouped[catName].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
  }));
}