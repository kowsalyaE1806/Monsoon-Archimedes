# Level Design Specifications

**Monsoon Archimedes** features exactly **3 progressive sectors**, scaling from wet-road handling to intense storm-surge buoyancy navigation.

## Scale & Coordinate System

- **Horizontal Distance Scale:** `18 px = 1 meter` (`MA.CONSTANTS.PX_PER_METER`)
- **Water Depth Scale:** `40 px = 1 meter` (`MA.CONSTANTS.WATER_PX_PER_METER`)
- **Terrain Interpolation:** Smoothstep Hermite blending between terrain control nodes (`x, y`).

## Sector Summary

### Level 1 — Rainy Roads (`finishX: 9000` / 500 m)
- **Focus:** Basic acceleration, braking/reversing, gentle slopes, shallow rainwater puddles (`~0.5–1.1 m`).
- **Obstacles:** Road cones, fallen branches, barriers, and low rocks.
- **Rain Intensity:** `0.75` (no lightning).

### Level 2 — Flooded Village (`finishX: 11700` / 650 m)
- **Focus:** Deep flooded basins (`~3.8 m`), Archimedes hull flotation, mild opposing currents (`-20` to `-45 px/s`), and water resistance.
- **Floating Obstacles:** Wooden crates, drifting logs, and oil barrels with independent buoyancy.
- **Rain Intensity:** `1.0` (no lightning).

### Level 3 — Monsoon Survival (`finishX: 14400` / 800 m)
- **Focus:** Severe storm currents (`-95` to `-140 px/s`), buoyant pontoon platforms that dip under vehicle weight, moving hazards, and submerged canyon reef rocks cleared using **Hydro Surge (`Space`)**.
- **Rain Intensity:** `1.35` with atmospheric storm lightning flashes.
