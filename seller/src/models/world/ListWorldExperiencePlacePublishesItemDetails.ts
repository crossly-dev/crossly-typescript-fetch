import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperiencePlacePublishesItemDetails {
  name: string;
  description: string;
  genre: string;
  tags: Array<string>;
  maxPlayers: number;
  devices: Array<string>;
  iconUrl?: string | null;
  notes: string;
}

export function ListWorldExperiencePlacePublishesItemDetailsFromJSON(json: any): ListWorldExperiencePlacePublishesItemDetails {
  return ListWorldExperiencePlacePublishesItemDetailsFromJSONTyped(json, false);
}

export function ListWorldExperiencePlacePublishesItemDetailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacePublishesItemDetails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'description': json['description'],
    'genre': json['genre'],
    'tags': json['tags'],
    'maxPlayers': json['maxPlayers'],
    'devices': json['devices'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
    'notes': json['notes'],
  };
}

export function ListWorldExperiencePlacePublishesItemDetailsToJSON(value?: ListWorldExperiencePlacePublishesItemDetails | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'genre': value.genre,
    'tags': value.tags,
    'maxPlayers': value.maxPlayers,
    'devices': value.devices,
    'iconUrl': value.iconUrl,
    'notes': value.notes,
  };
}

