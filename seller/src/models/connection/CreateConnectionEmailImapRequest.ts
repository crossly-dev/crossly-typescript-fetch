import { exists, mapValues } from '../../runtime.ts';
import {
  CreateConnectionEmailImapRequestWatchedPlatformsItem,
  CreateConnectionEmailImapRequestWatchedPlatformsItemFromJSON,
  CreateConnectionEmailImapRequestWatchedPlatformsItemFromJSONTyped,
  CreateConnectionEmailImapRequestWatchedPlatformsItemToJSON,
} from './CreateConnectionEmailImapRequestWatchedPlatformsItem.ts';

export interface CreateConnectionEmailImapRequest {
  host: string;
  port?: number;
  username: string;
  password: string;
  preset?: string | null;
  label?: string | null;
  watchedPlatforms?: Array<CreateConnectionEmailImapRequestWatchedPlatformsItem> | null;
}

export function CreateConnectionEmailImapRequestFromJSON(json: any): CreateConnectionEmailImapRequest {
  return CreateConnectionEmailImapRequestFromJSONTyped(json, false);
}

export function CreateConnectionEmailImapRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailImapRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'host': json['host'],
    'port': !exists(json, 'port') ? undefined : json['port'],
    'username': json['username'],
    'password': json['password'],
    'preset': !exists(json, 'preset') ? undefined : json['preset'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'watchedPlatforms': !exists(json, 'watchedPlatforms') ? undefined : (json['watchedPlatforms'] === null ? null : (json['watchedPlatforms'] as Array<any>).map(CreateConnectionEmailImapRequestWatchedPlatformsItemFromJSON)),
  };
}

export function CreateConnectionEmailImapRequestToJSON(value?: CreateConnectionEmailImapRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'host': value.host,
    'port': value.port,
    'username': value.username,
    'password': value.password,
    'preset': value.preset,
    'label': value.label,
    'watchedPlatforms': value.watchedPlatforms === undefined ? undefined : (value.watchedPlatforms === null ? null : (value.watchedPlatforms as Array<any>).map(CreateConnectionEmailImapRequestWatchedPlatformsItemToJSON)),
  };
}

