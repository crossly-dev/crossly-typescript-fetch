import { exists, mapValues } from '../../runtime.ts';
export interface ListStreetStallsItemFootprint {
  w: number;
  d: number;
}

export function ListStreetStallsItemFootprintFromJSON(json: any): ListStreetStallsItemFootprint {
  return ListStreetStallsItemFootprintFromJSONTyped(json, false);
}

export function ListStreetStallsItemFootprintFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetStallsItemFootprint {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'w': json['w'],
    'd': json['d'],
  };
}

export function ListStreetStallsItemFootprintToJSON(value?: ListStreetStallsItemFootprint | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'w': value.w,
    'd': value.d,
  };
}

