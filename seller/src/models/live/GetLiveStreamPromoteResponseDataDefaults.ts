import { exists, mapValues } from '../../runtime.ts';
/**
 * The store's defaults the show falls back to.
 */
export interface GetLiveStreamPromoteResponseDataDefaults {
  story: boolean;
  push: boolean;
  email: boolean;
  shareCard: boolean;
}

export function GetLiveStreamPromoteResponseDataDefaultsFromJSON(json: any): GetLiveStreamPromoteResponseDataDefaults {
  return GetLiveStreamPromoteResponseDataDefaultsFromJSONTyped(json, false);
}

export function GetLiveStreamPromoteResponseDataDefaultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteResponseDataDefaults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'story': json['story'],
    'push': json['push'],
    'email': json['email'],
    'shareCard': json['shareCard'],
  };
}

export function GetLiveStreamPromoteResponseDataDefaultsToJSON(value?: GetLiveStreamPromoteResponseDataDefaults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'story': value.story,
    'push': value.push,
    'email': value.email,
    'shareCard': value.shareCard,
  };
}

