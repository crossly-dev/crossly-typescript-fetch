import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCreatorResponseDataCreator {
  handle: string;
  displayName?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  code?: string | null;
}

export function GetBuyerCreatorResponseDataCreatorFromJSON(json: any): GetBuyerCreatorResponseDataCreator {
  return GetBuyerCreatorResponseDataCreatorFromJSONTyped(json, false);
}

export function GetBuyerCreatorResponseDataCreatorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreatorResponseDataCreator {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'bio': !exists(json, 'bio') ? undefined : json['bio'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'code': !exists(json, 'code') ? undefined : json['code'],
  };
}

export function GetBuyerCreatorResponseDataCreatorToJSON(value?: GetBuyerCreatorResponseDataCreator | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'displayName': value.displayName,
    'bio': value.bio,
    'avatarUrl': value.avatarUrl,
    'code': value.code,
  };
}

