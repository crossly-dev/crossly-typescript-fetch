import { exists, mapValues } from '../../runtime.ts';
export interface ListMileagePlacesItem {
  lat?: number | null;
  lng?: number | null;
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  isHome: boolean;
  address?: string | null;
}

export function ListMileagePlacesItemFromJSON(json: any): ListMileagePlacesItem {
  return ListMileagePlacesItemFromJSONTyped(json, false);
}

export function ListMileagePlacesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMileagePlacesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lat': !exists(json, 'lat') ? undefined : json['lat'],
    'lng': !exists(json, 'lng') ? undefined : json['lng'],
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'isHome': json['isHome'],
    'address': !exists(json, 'address') ? undefined : json['address'],
  };
}

export function ListMileagePlacesItemToJSON(value?: ListMileagePlacesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lat': value.lat,
    'lng': value.lng,
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'isHome': value.isHome,
    'address': value.address,
  };
}

