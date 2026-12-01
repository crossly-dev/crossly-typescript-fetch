import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceStudioPublishRequestDetails {
  name?: string;
  description?: string;
  genre?: string;
  tags?: Array<string>;
  maxPlayers?: number;
  devices?: Array<string>;
}

export function CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSON(json: any): CreateWorldExperiencePlaceStudioPublishRequestDetails {
  return CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPublishRequestDetails {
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
  };
}

export function CreateWorldExperiencePlaceStudioPublishRequestDetailsToJSON(value?: CreateWorldExperiencePlaceStudioPublishRequestDetails | null): any {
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
  };
}

