const LAKH = 100000;
const CRORE = 10000000;

export function formatPrice(amount) {
  if (amount >= CRORE) {
    const cr = amount / CRORE;
    return `₹ ${cr % 1 === 0 ? cr : cr.toFixed(2)} Cr`;
  }
  if (amount >= LAKH) {
    const lakh = amount / LAKH;
    return `₹ ${lakh % 1 === 0 ? lakh : lakh.toFixed(2)} L`;
  }
  return `₹ ${amount.toLocaleString("en-IN")}`;
}

export function parseBudgetLabel(label) {
  const map = {
    "10L": 10 * LAKH,
    "25L": 25 * LAKH,
    "50L": 50 * LAKH,
    "1Cr": CRORE,
    "2Cr": 2 * CRORE,
    "5Cr": 5 * CRORE,
    "10Cr": 10 * CRORE,
    "10Cr+": Infinity,
  };
  return map[label] ?? 0;
}

export function filterProperties(properties, filters) {
  const {
    intent = "all",
    query = "",
    category = "",
    minBudget = 0,
    maxBudget = Infinity,
    minArea = 0,
    maxArea = Infinity,
    residentialTypes = [],
    commercialTypes = [],
    sort = "featured",
    city = "",
  } = filters;

  let result = [...properties];

  if (intent === "buy") result = result.filter((p) => p.type === "Sale");
  if (intent === "rent") result = result.filter((p) => p.type === "Rent");

  if (category) {
    result = result.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (city) {
    result = result.filter(
      (p) =>
        p.city.toLowerCase().includes(city.toLowerCase()) ||
        p.locality.toLowerCase().includes(city.toLowerCase()) ||
        p.location.toLowerCase().includes(city.toLowerCase())
    );
  }

  if (query.trim()) {
    const q = query.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  result = result.filter(
    (p) => p.price >= minBudget && p.price <= maxBudget
  );

  result = result.filter(
    (p) => p.area >= minArea && p.area <= maxArea
  );

  const typeFilters = [...residentialTypes, ...commercialTypes];
  if (typeFilters.length > 0) {
    result = result.filter((p) => {
      const badge = p.badge.toLowerCase();
      const cat = p.category.toLowerCase();
      return typeFilters.some((t) => {
        const tl = t.toLowerCase();
        return badge.includes(tl) || cat.includes(tl) || tl.includes(cat);
      });
    });
  }

  switch (sort) {
    case "price-low":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      result.sort((a, b) => b.price - a.price);
      break;
    case "recent":
      result.sort((a, b) => new Date(b.postedOn) - new Date(a.postedOn));
      break;
    case "score":
      result.sort((a, b) => b.score - a.score);
      break;
    default:
      result.sort((a, b) => {
        if (a.tag === "Featured" && b.tag !== "Featured") return -1;
        if (b.tag === "Featured" && a.tag !== "Featured") return 1;
        return b.score - a.score;
      });
  }

  return result;
}

export function parseSearchParams(searchParams) {
  return {
    intent: searchParams.get("intent") || "all",
    query: searchParams.get("q") || searchParams.get("location") || "",
    category: searchParams.get("category") || "",
    city: searchParams.get("city") || "",
    propertyType: searchParams.get("type") || "",
    sort: searchParams.get("sort") || "featured",
    minBudget: Number(searchParams.get("minBudget") || 0),
    maxBudget: Number(searchParams.get("maxBudget") || Infinity),
    minArea: Number(searchParams.get("minArea") || 0),
    maxArea: Number(searchParams.get("maxArea") || Infinity),
  };
}
