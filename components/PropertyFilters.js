"use client";

import { useState } from "react";
import { residentialFilterTypes, commercialFilterTypes } from "@/lib/content";
import { parseBudgetLabel } from "@/lib/search";

const BUDGET_STEPS = ["10L", "25L", "50L", "1Cr", "2Cr", "5Cr", "10Cr", "10Cr+"];
const AREA_STEPS = [500, 1000, 2000, 3000, 5000, 10000];

export default function PropertyFilters({ filters, onChange }) {
  const [budgetIdx, setBudgetIdx] = useState([0, 7]);
  const [areaIdx, setAreaIdx] = useState([0, 5]);

  function toggleType(type, group) {
    const key = group === "residential" ? "residentialTypes" : "commercialTypes";
    const current = filters[key] || [];
    const next = current.includes(type)
      ? current.filter((t) => t !== type)
      : [...current, type];
    onChange({ ...filters, [key]: next });
  }

  function updateBudget(minIdx, maxIdx) {
    setBudgetIdx([minIdx, maxIdx]);
    onChange({
      ...filters,
      minBudget: parseBudgetLabel(BUDGET_STEPS[minIdx]),
      maxBudget: parseBudgetLabel(BUDGET_STEPS[maxIdx]),
    });
  }

  function updateArea(minIdx, maxIdx) {
    setAreaIdx([minIdx, maxIdx]);
    onChange({
      ...filters,
      minArea: AREA_STEPS[minIdx],
      maxArea: maxIdx >= AREA_STEPS.length - 1 ? Infinity : AREA_STEPS[maxIdx],
    });
  }

  return (
    <aside className="card-white p-5 space-y-6">
      <h3 className="font-semibold text-[var(--text-dark)]">Filters</h3>

      <div>
        <p className="text-sm font-medium mb-3">Budget</p>
        <p className="text-xs text-[var(--text-muted)] mb-2">
          {BUDGET_STEPS[budgetIdx[0]]} – {BUDGET_STEPS[budgetIdx[1]]}
        </p>
        <input
          type="range"
          min={0}
          max={7}
          value={budgetIdx[1]}
          onChange={(e) => updateBudget(budgetIdx[0], Number(e.target.value))}
          className="w-full accent-[var(--purple)]"
        />
      </div>

      <div>
        <p className="text-sm font-medium mb-3">Residential Types</p>
        <div className="space-y-2">
          {residentialFilterTypes.map((type) => (
            <label key={type} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={(filters.residentialTypes || []).includes(type)}
                onChange={() => toggleType(type, "residential")}
                className="accent-[var(--purple)]"
              />
              <span className="text-[var(--text-muted)]">{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium mb-3">Commercial Types</p>
        <div className="space-y-2">
          {commercialFilterTypes.map((type) => (
            <label key={type} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={(filters.commercialTypes || []).includes(type)}
                onChange={() => toggleType(type, "commercial")}
                className="accent-[var(--purple)]"
              />
              <span className="text-[var(--text-muted)]">{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium mb-3">Area (sqft)</p>
        <p className="text-xs text-[var(--text-muted)] mb-2">
          {AREA_STEPS[areaIdx[0]]} – {areaIdx[1] >= AREA_STEPS.length - 1 ? "10,000+" : AREA_STEPS[areaIdx[1]]} sqft
        </p>
        <input
          type="range"
          min={0}
          max={5}
          value={areaIdx[1]}
          onChange={(e) => updateArea(areaIdx[0], Number(e.target.value))}
          className="w-full accent-[var(--purple)]"
        />
      </div>

      <button
        type="button"
        onClick={() => {
          setBudgetIdx([0, 7]);
          setAreaIdx([0, 5]);
          onChange({
            intent: filters.intent,
            query: filters.query,
            category: filters.category,
            sort: filters.sort,
            minBudget: 0,
            maxBudget: Infinity,
            minArea: 0,
            maxArea: Infinity,
            residentialTypes: [],
            commercialTypes: [],
          });
        }}
        className="btn-outline-purple w-full text-sm py-2"
      >
        Clear Filters
      </button>
    </aside>
  );
}
