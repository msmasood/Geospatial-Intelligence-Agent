export interface GeoFeature {
  type: 'Feature';
  id: number;
  properties: Record<string, unknown>;
  geometry: null | {
    type: string;
    coordinates: unknown;
  };
}

export interface GeoFeatureCollection {
  type: 'FeatureCollection';
  features: GeoFeature[];
}

export interface GeospatialDemoResult {
  status: 'demo';
  features: number;
}

export function runGeospatialDemo(): GeospatialDemoResult {
  // Port of geopandas.GeoDataFrame({'id': [1], 'geometry': [None]})
  const gdf: GeoFeatureCollection = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        id: 1,
        properties: { id: 1 },
        geometry: null,
      },
    ],
  };

  return {
    status: 'demo',
    features: gdf.features.length,
  };
}
