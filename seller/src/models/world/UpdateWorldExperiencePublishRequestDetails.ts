import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperiencePublishRequestDetails {
  name?: string;
  description?: string;
  genre?: string;
  tags?: Array<string>;
  maxPlayers?: number;
  devices?: Array<string>;
  iconUrl?: string | null;
  notes?: string;
}

export function UpdateWorldExperiencePublishRequestDetailsFromJSON(json: any): UpdateWorldExperiencePublishRequestDetails {
  return UpdateWorldExperiencePublishRequestDetailsFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePublishRequestDetailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePublishRequestDetails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'genre': !exists(json, 'genre') ? undefined : json['genre'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'maxPlayers': !exists(json, 'maxPlayers') ? undefined : json['maxPlayers'],
    'devices': !exists(json, 'devices') ? undefined : json['devices'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function UpdateWorldExperiencePublishRequestDetailsToJSON(value?: UpdateWorldExperiencePublishRequestDetails | null): any {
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

