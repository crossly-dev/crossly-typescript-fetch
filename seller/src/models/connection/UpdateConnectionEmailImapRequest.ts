import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateConnectionEmailImapRequestWatchedPlatformsItem,
  UpdateConnectionEmailImapRequestWatchedPlatformsItemFromJSON,
  UpdateConnectionEmailImapRequestWatchedPlatformsItemFromJSONTyped,
  UpdateConnectionEmailImapRequestWatchedPlatformsItemToJSON,
} from './UpdateConnectionEmailImapRequestWatchedPlatformsItem.ts';

export interface UpdateConnectionEmailImapRequest {
  label?: string | null;
  watchedPlatforms?: Array<UpdateConnectionEmailImapRequestWatchedPlatformsItem> | null;
  isActive?: boolean;
  host?: string;
  port?: number;
  username?: string;
  password?: string;
  imapPreset?: string | null;
}

export function UpdateConnectionEmailImapRequestFromJSON(json: any): UpdateConnectionEmailImapRequest {
  return UpdateConnectionEmailImapRequestFromJSONTyped(json, false);
}

export function UpdateConnectionEmailImapRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionEmailImapRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': !exists(json, 'label') ? undefined : json['label'],
    'watchedPlatforms': !exists(json, 'watchedPlatforms') ? undefined : (json['watchedPlatforms'] === null ? null : (json['watchedPlatforms'] as Array<any>).map(UpdateConnectionEmailImapRequestWatchedPlatformsItemFromJSON)),
    'isActive': !exists(json, 'isActive') ? undefined : json['isActive'],
    'host': !exists(json, 'host') ? undefined : json['host'],
    'port': !exists(json, 'port') ? undefined : json['port'],
    'username': !exists(json, 'username') ? undefined : json['username'],
    'password': !exists(json, 'password') ? undefined : json['password'],
    'imapPreset': !exists(json, 'imapPreset') ? undefined : json['imapPreset'],
  };
}

export function UpdateConnectionEmailImapRequestToJSON(value?: UpdateConnectionEmailImapRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'watchedPlatforms': value.watchedPlatforms === undefined ? undefined : (value.watchedPlatforms === null ? null : (value.watchedPlatforms as Array<any>).map(UpdateConnectionEmailImapRequestWatchedPlatformsItemToJSON)),
    'isActive': value.isActive,
    'host': value.host,
    'port': value.port,
    'username': value.username,
    'password': value.password,
    'imapPreset': value.imapPreset,
  };
}

