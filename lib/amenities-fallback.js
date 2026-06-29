/** Curated Chennai-area POIs used when Overpass API is unavailable. */
export const fallbackAmenities = [
  { id: "h1", name: "Apollo Hospitals Greams Road", category: "hospital", lat: 13.063, lon: 80.251 },
  { id: "h2", name: "Fortis Malar Hospital", category: "hospital", lat: 13.006, lon: 80.257 },
  { id: "h3", name: "MIOT International", category: "hospital", lat: 13.023, lon: 80.185 },
  { id: "h4", name: "Sri Ramachandra Medical Centre", category: "hospital", lat: 13.035, lon: 80.145 },
  { id: "s1", name: "PSBB Senior Secondary School", category: "school", lat: 13.041, lon: 80.234 },
  { id: "s2", name: "DAV Boys Senior Secondary School", category: "school", lat: 13.053, lon: 80.259 },
  { id: "s3", name: "Velammal Vidyalaya", category: "school", lat: 13.082, lon: 80.211 },
  { id: "s4", name: "Chettinad Vidyashram", category: "school", lat: 13.006, lon: 80.267 },
  { id: "s5", name: "SBOA School Anna Nagar", category: "school", lat: 13.087, lon: 80.208 },
  { id: "m1", name: "Spencer's Hypermarket", category: "supermarket", lat: 13.047, lon: 80.242 },
  { id: "m2", name: "More Supermarket Adyar", category: "supermarket", lat: 13.006, lon: 80.257 },
  { id: "t1", name: "Chennai Central Bus Stand", category: "transit", lat: 13.082, lon: 80.275 },
  { id: "t2", name: "T Nagar Bus Terminus", category: "transit", lat: 13.041, lon: 80.234 },
  { id: "t3", name: "Guindy Metro Station", category: "transit", lat: 13.011, lon: 80.212 },
];

export const AMENITY_META = {
  hospital: { label: "Hospitals", icon: "🏥", color: "#ef4444", radius: 3000 },
  school: { label: "Schools", icon: "🏫", color: "#3b82f6", radius: 2000 },
  supermarket: { label: "Supermarkets", icon: "🛒", color: "#22c55e", radius: 2000 },
  transit: { label: "Transit", icon: "🚌", color: "#f59e0b", radius: 2000 },
};
