import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerEventResponseDataHostStore,
  GetBuyerEventResponseDataHostStoreFromJSON,
  GetBuyerEventResponseDataHostStoreFromJSONTyped,
  GetBuyerEventResponseDataHostStoreToJSON,
} from './GetBuyerEventResponseDataHostStore.ts';

export interface GetBuyerEventResponseDataHost {
  username?: string | null;
  displayName: string;
  avatarUrl?: string | null;
  store?: GetBuyerEventResponseDataHostStore | null;
}

export function GetBuyerEventResponseDataHostFromJSON(json: any): GetBuyerEventResponseDataHost {
  return GetBuyerEventResponseDataHostFromJSONTyped(json, false);
}

export function GetBuyerEventResponseDataHostFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataHost {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': !exists(json, 'username') ? undefined : json['username'],
    'displayName': json['displayName'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'store': !exists(json, 'store') ? undefined : GetBuyerEventResponseDataHostStoreFromJSON(json['store']),
  };
}

export function GetBuyerEventResponseDataHostToJSON(value?: GetBuyerEventResponseDataHost | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
    'displayName': value.displayName,
    'avatarUrl': value.avatarUrl,
    'store': GetBuyerEventResponseDataHostStoreToJSON(value.store),
  };
}

