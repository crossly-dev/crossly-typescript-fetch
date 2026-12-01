import { exists, mapValues } from '../../runtime.ts';
import {
  KindUrl,
  KindUrlFromJSON,
  KindUrlFromJSONTyped,
  KindUrlToJSON,
} from '../common/KindUrl.ts';

export interface CreateWorldExperienceRequest {
  name: string;
  description?: string;
  genre?: string;
  rating?: CreateWorldExperienceRequestRatingEnum;
  iconUrl?: string | null;
  /**
   * Carnival Studio › Details (services/worlds/write.ts cleanLists validates the values).
   */
  tags?: Array<string>;
  devices?: Array<string>;
  languages?: Array<string>;
  socialLinks?: Array<KindUrl>;
  template?: string | null;
}

export enum CreateWorldExperienceRequestRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}

export function CreateWorldExperienceRequestFromJSON(json: any): CreateWorldExperienceRequest {
  return CreateWorldExperienceRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'genre': !exists(json, 'genre') ? undefined : json['genre'],
    'rating': !exists(json, 'rating') ? undefined : json['rating'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'devices': !exists(json, 'devices') ? undefined : json['devices'],
    'languages': !exists(json, 'languages') ? undefined : json['languages'],
    'socialLinks': !exists(json, 'socialLinks') ? undefined : ((json['socialLinks'] as Array<any>).map(KindUrlFromJSON)),
    'template': !exists(json, 'template') ? undefined : json['template'],
  };
}

export function CreateWorldExperienceRequestToJSON(value?: CreateWorldExperienceRequest | null): any {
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
    'rating': value.rating,
    'iconUrl': value.iconUrl,
    'tags': value.tags,
    'devices': value.devices,
    'languages': value.languages,
    'socialLinks': value.socialLinks === undefined ? undefined : ((value.socialLinks as Array<any>).map(KindUrlToJSON)),
    'template': value.template,
  };
}

