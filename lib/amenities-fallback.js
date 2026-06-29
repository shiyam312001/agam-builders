/** Curated Dharmapuri / Palacode POIs used when Overpass API is unavailable. */
export const fallbackAmenities = [
  { id: "h1", name: "Dharmapuri Government Hospital", category: "hospital", lat: 12.127, lon: 78.161 },
  { id: "h2", name: "Palacode Primary Health Centre", category: "hospital", lat: 12.304, lon: 78.073 },
  { id: "h3", name: "Harur Government Hospital", category: "hospital", lat: 12.058, lon: 78.497 },
  { id: "s1", name: "Palacode Government Higher Secondary School", category: "school", lat: 12.305, lon: 78.070 },
  { id: "s2", name: "Dharmapuri District School", category: "school", lat: 12.122, lon: 78.159 },
  { id: "s3", name: "St. Joseph's School Palacode", category: "school", lat: 12.306, lon: 78.072 },
  { id: "m1", name: "Palacode Market", category: "supermarket", lat: 12.304, lon: 78.071 },
  { id: "m2", name: "Dharmapuri Bus Stand Market", category: "supermarket", lat: 12.123, lon: 78.160 },
  { id: "t1", name: "Palacode Bus Stand", category: "transit", lat: 12.305, lon: 78.071 },
  { id: "t2", name: "Dharmapuri Bus Stand", category: "transit", lat: 12.121, lon: 78.158 },
  { id: "t3", name: "Harur Bus Stand", category: "transit", lat: 12.057, lon: 78.496 },
];

export const AMENITY_META = {
  hospital: { label: "Hospitals", icon: "🏥", color: "#ef4444", radius: 3000 },
  school: { label: "Schools", icon: "🏫", color: "#3b82f6", radius: 2000 },
  supermarket: { label: "Supermarkets", icon: "🛒", color: "#22c55e", radius: 2000 },
  transit: { label: "Transit", icon: "🚌", color: "#f59e0b", radius: 2000 },
};
