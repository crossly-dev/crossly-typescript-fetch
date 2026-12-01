import { exists, mapValues } from '../../runtime.ts';
export interface ListMobilePushTokensItem {
  token: string;
  platform: string;
  createdAt: Date;
  lastUsedAt: Date;
}

export function ListMobilePushTokensItemFromJSON(json: any): ListMobilePushTokensItem {
  return ListMobilePushTokensItemFromJSONTyped(json, false);
}

export function ListMobilePushTokensItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMobilePushTokensItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': json['token'],
    'platform': json['platform'],
    'createdAt': (new Date(json['createdAt'])),
    'lastUsedAt': (new Date(json['lastUsedAt'])),
  };
}

export function ListMobilePushTokensItemToJSON(value?: ListMobilePushTokensItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': value.token,
    'platform': value.platform,
    'createdAt': (value.createdAt.toISOString()),
    'lastUsedAt': (value.lastUsedAt.toISOString()),
  };
}

