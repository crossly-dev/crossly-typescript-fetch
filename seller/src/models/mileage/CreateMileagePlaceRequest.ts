import { exists, mapValues } from '../../runtime.ts';
export interface CreateMileagePlaceRequest {
  name: string;
  address?: string | null;
  lat?: any | null;
  lng?: any | null;
  isHome?: boolean;
}

export function CreateMileagePlaceRequestFromJSON(json: any): CreateMileagePlaceRequest {
  return CreateMileagePlaceRequestFromJSONTyped(json, false);
}

export function CreateMileagePlaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileagePlaceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'lat': !exists(json, 'lat') ? undefined : json['lat'],
    'lng': !exists(json, 'lng') ? undefined : json['lng'],
    'isHome': !exists(json, 'isHome') ? undefined : json['isHome'],
  };
}

export function CreateMileagePlaceRequestToJSON(value?: CreateMileagePlaceRequest | null): any {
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

