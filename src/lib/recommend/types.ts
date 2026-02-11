export type Filters = {
  deliveryYear?: number;
  bedroomsMin?: number;
  areaMin?: number;
  priceMin?: number;
  priceMax?: number;
  district?: string | null;
  amenities?: string[]; // ej: ["parking", "near_park"]
};

export type Weights = {
  wPrice?: number;      // 0..1
  wWalk?: number;
  wSecurity?: number;
  wFinishes?: number;
  wSunlight?: number;
};
