import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialStreetsItem {
  slug: string;
  name: string;
  admission: string;
  plotCount: number;
  occupied: number;
  /**
   * A platform street (no owner) — Main Street.
   */
  platform: boolean;
}

export function ListSpatialStreetsItemFromJSON(json: any): ListSpatialStreetsItem {
  return ListSpatialStreetsItemFromJSONTyped(json, false);
}

export function ListSpatialStreetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialStreetsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'admission': json['admission'],
    'plotCount': json['plotCount'],
    'occupied': json['occupied'],
    'platform': json['platform'],
  };
}

export function ListSpatialStreetsItemToJSON(value?: ListSpatialStreetsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'admission': value.admission,
    'plotCount': value.plotCount,
    'occupied': value.occupied,
    'platform': value.platform,
  };
}

