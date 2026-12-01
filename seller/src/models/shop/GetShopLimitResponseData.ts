import { exists, mapValues } from '../../runtime.ts';
import {
  GetShopLimitResponseDataAppSpace,
  GetShopLimitResponseDataAppSpaceFromJSON,
  GetShopLimitResponseDataAppSpaceFromJSONTyped,
  GetShopLimitResponseDataAppSpaceToJSON,
} from './GetShopLimitResponseDataAppSpace.ts';
import {
  GetShopLimitResponseDataPendingRequest,
  GetShopLimitResponseDataPendingRequestFromJSON,
  GetShopLimitResponseDataPendingRequestFromJSONTyped,
  GetShopLimitResponseDataPendingRequestToJSON,
} from './GetShopLimitResponseDataPendingRequest.ts';
import {
  GetShopLimitResponseDataSource,
  GetShopLimitResponseDataSourceFromJSON,
  GetShopLimitResponseDataSourceFromJSONTyped,
  GetShopLimitResponseDataSourceToJSON,
} from './GetShopLimitResponseDataSource.ts';
import {
  GetShopLimitResponseDataStores,
  GetShopLimitResponseDataStoresFromJSON,
  GetShopLimitResponseDataStoresFromJSONTyped,
  GetShopLimitResponseDataStoresToJSON,
} from './GetShopLimitResponseDataStores.ts';
import {
  ListingsValueCents,
  ListingsValueCentsFromJSON,
  ListingsValueCentsFromJSONTyped,
  ListingsValueCentsToJSON,
} from '../common/ListingsValueCents.ts';

export interface GetShopLimitResponseData {
  /**
   * Sandbox sellers are never limited: limits are null then.
   */
  unlimited: boolean;
  tier: GetShopLimitResponseDataTierEnum;
  limit: ListingsValueCents;
  used: ListingsValueCents;
  remaining: ListingsValueCents;
  /**
   * 0-100: the fuller of the two numbers.
   */
  percentUsed: number;
  source: GetShopLimitResponseDataSource;
  /**
   * When a staff override ends (null: permanent, or no override).
   */
  overrideExpiresAt?: string | null;
  stores: Array<GetShopLimitResponseDataStores>;
  appSpace: Array<GetShopLimitResponseDataAppSpace>;
  nextStep?: string | null;
  pendingRequest?: GetShopLimitResponseDataPendingRequest | null;
  /**
   * False while a request is pending.
   */
  canRequest: boolean;
  requestUrl: string;
  computedAt: string;
}

export enum GetShopLimitResponseDataTierEnum {
  New = 'new',
  Established = 'established',
  Building = 'building',
  Trusted = 'trusted'
}

export function GetShopLimitResponseDataFromJSON(json: any): GetShopLimitResponseData {
  return GetShopLimitResponseDataFromJSONTyped(json, false);
}

export function GetShopLimitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopLimitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unlimited': json['unlimited'],
    'tier': json['tier'],
    'limit': ListingsValueCentsFromJSON(json['limit']),
    'used': ListingsValueCentsFromJSON(json['used']),
    'remaining': ListingsValueCentsFromJSON(json['remaining']),
    'percentUsed': json['percentUsed'],
    'source': GetShopLimitResponseDataSourceFromJSON(json['source']),
    'overrideExpiresAt': !exists(json, 'overrideExpiresAt') ? undefined : json['overrideExpiresAt'],
    'stores': ((json['stores'] as Array<any>).map(GetShopLimitResponseDataStoresFromJSON)),
    'appSpace': ((json['appSpace'] as Array<any>).map(GetShopLimitResponseDataAppSpaceFromJSON)),
    'nextStep': !exists(json, 'nextStep') ? undefined : json['nextStep'],
    'pendingRequest': !exists(json, 'pendingRequest') ? undefined : GetShopLimitResponseDataPendingRequestFromJSON(json['pendingRequest']),
    'canRequest': json['canRequest'],
    'requestUrl': json['requestUrl'],
    'computedAt': json['computedAt'],
  };
}

export function GetShopLimitResponseDataToJSON(value?: GetShopLimitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unlimited': value.unlimited,
    'tier': value.tier,
    'limit': ListingsValueCentsToJSON(value.limit),
    'used': ListingsValueCentsToJSON(value.used),
    'remaining': ListingsValueCentsToJSON(value.remaining),
    'percentUsed': value.percentUsed,
    'source': GetShopLimitResponseDataSourceToJSON(value.source),
    'overrideExpiresAt': value.overrideExpiresAt,
    'stores': ((value.stores as Array<any>).map(GetShopLimitResponseDataStoresToJSON)),
    'appSpace': ((value.appSpace as Array<any>).map(GetShopLimitResponseDataAppSpaceToJSON)),
    'nextStep': value.nextStep,
    'pendingRequest': GetShopLimitResponseDataPendingRequestToJSON(value.pendingRequest),
    'canRequest': value.canRequest,
    'requestUrl': value.requestUrl,
    'computedAt': value.computedAt,
  };
}

