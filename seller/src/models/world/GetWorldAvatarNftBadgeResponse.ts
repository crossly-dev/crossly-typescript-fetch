import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAvatarNftBadgeResponseBadge,
  GetWorldAvatarNftBadgeResponseBadgeFromJSON,
  GetWorldAvatarNftBadgeResponseBadgeFromJSONTyped,
  GetWorldAvatarNftBadgeResponseBadgeToJSON,
} from './GetWorldAvatarNftBadgeResponseBadge.ts';

export interface GetWorldAvatarNftBadgeResponse {
  badge?: GetWorldAvatarNftBadgeResponseBadge | null;
}

export function GetWorldAvatarNftBadgeResponseFromJSON(json: any): GetWorldAvatarNftBadgeResponse {
  return GetWorldAvatarNftBadgeResponseFromJSONTyped(json, false);
}

export function GetWorldAvatarNftBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarNftBadgeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'badge': !exists(json, 'badge') ? undefined : GetWorldAvatarNftBadgeResponseBadgeFromJSON(json['badge']),
  };
}

export function GetWorldAvatarNftBadgeResponseToJSON(value?: GetWorldAvatarNftBadgeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'badge': GetWorldAvatarNftBadgeResponseBadgeToJSON(value.badge),
  };
}

