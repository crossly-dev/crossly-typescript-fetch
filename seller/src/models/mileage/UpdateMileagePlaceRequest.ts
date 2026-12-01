import { exists, mapValues } from '../../runtime.ts';
export interface UpdateMileagePlaceRequest {
  name?: string;
  address?: string | null;
  lat?: any | null;
  lng?: any | null;
  isHome?: boolean;
}

export function UpdateMileagePlaceRequestFromJSON(json: any): UpdateMileagePlaceRequest {
  return UpdateMileagePlaceRequestFromJSONTyped(json, false);
}

export function UpdateMileagePlaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMileagePlaceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'lat': !exists(json, 'lat') ? undefined : json['lat'],
    'lng': !exists(json, 'lng') ? undefined : json['lng'],
    'isHome': !exists(json, 'isHome') ? undefined : json['isHome'],
  };
}

export function UpdateMileagePlaceRequestToJSON(value?: UpdateMileagePlaceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'address': value.address,
    'lat': value.lat,
    'lng': value.lng,
    'isHome': value.isHome,
  };
}

