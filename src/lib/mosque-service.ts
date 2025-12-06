export interface Mosque {
  id: number;
  name: string;
  lat: number;
  lon: number;
  distance?: number; // in km
  address?: string;
}

const OVERPASS_API_URL = 'https://overpass-api.de/api/interpreter';

export async function getNearbyMosques(lat: number, lon: number, radius: number = 5000): Promise<Mosque[]> {
  // Query for amenities=place_of_worship with religion=muslim OR name contains Masjid/Musholla
  // Radius is in meters (default 5km)
  // Increased timeout to 60s for better reliability
  const query = `
    [out:json][timeout:60];
    (
      node["amenity"="place_of_worship"]["religion"="muslim"](around:${radius},${lat},${lon});
      way["amenity"="place_of_worship"]["religion"="muslim"](around:${radius},${lat},${lon});
      relation["amenity"="place_of_worship"]["religion"="muslim"](around:${radius},${lat},${lon});
      node["name"~"Masjid|Musholla|Surau|Langgar",i](around:${radius},${lat},${lon});
    );
    out center;
  `;

  try {
    const response = await fetch(OVERPASS_API_URL, {
      method: 'POST',
      body: query,
    });

    if (!response.ok) {
      throw new Error('Failed to fetch mosques');
    }

    const data = await response.json();
    const mosques: Mosque[] = [];

    for (const element of data.elements) {
      if (element.tags && element.tags.name) {
        // For ways/relations, we might need to calculate center, but for simplicity we use node lat/lon or first node of way
        // Overpass 'out center' would be better but standard 'out body' gives nodes.
        // Let's refine query to 'out center;' for ways/relations to get a single coordinate.
        
        let mLat = element.lat;
        let mLon = element.lon;

        if (!mLat && element.center) {
            mLat = element.center.lat;
            mLon = element.center.lon;
        }

        if (mLat && mLon) {
             mosques.push({
                id: element.id,
                name: element.tags.name,
                lat: mLat,
                lon: mLon,
                address: element.tags['addr:street'] || element.tags['addr:full'] || undefined,
                distance: calculateDistance(lat, lon, mLat, mLon)
            });
        }
      }
    }
    
    // Sort by distance
    return mosques.sort((a, b) => (a.distance || 0) - (b.distance || 0));

  } catch (error) {
    console.error('Error fetching mosques:', error);
    return [];
  }
}

// Haversine formula to calculate distance in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return parseFloat(d.toFixed(2));
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}
