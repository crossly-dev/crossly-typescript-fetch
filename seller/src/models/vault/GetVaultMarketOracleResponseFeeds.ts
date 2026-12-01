import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOracleResponseFeedsLatest,
  GetVaultMarketOracleResponseFeedsLatestFromJSON,
  GetVaultMarketOracleResponseFeedsLatestFromJSONTyped,
  GetVaultMarketOracleResponseFeedsLatestToJSON,
} from './GetVaultMarketOracleResponseFeedsLatest.ts';

export interface GetVaultMarketOracleResponseFeeds {
  id: string;
  indexSlug: string;
  network: GetVaultMarketOracleResponseFeedsNetworkEnum;
  feedId: string;
  exponent: number;
  status: GetVaultMarketOracleResponseFeedsStatusEnum;
  latest?: GetVaultMarketOracleResponseFeedsLatest | null;
}

export enum GetVaultMarketOracleResponseFeedsNetworkEnum {
  Pyth = 'pyth',
  Switchboard = 'switchboard'
}/**
*/
export enum GetVaultMarketOracleResponseFeedsStatusEnum {
  Active = 'active',
  Paused = 'paused'
}

export function GetVaultMarketOracleResponseFeedsFromJSON(json: any): GetVaultMarketOracleResponseFeeds {
  return GetVaultMarketOracleResponseFeedsFromJSONTyped(json, false);
}

export function GetVaultMarketOracleResponseFeedsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOracleResponseFeeds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'indexSlug': json['indexSlug'],
    'network': json['network'],
    'feedId': json['feedId'],
    'exponent': json['exponent'],
    'status': json['status'],
    'latest': !exists(json, 'latest') ? undefined : GetVaultMarketOracleResponseFeedsLatestFromJSON(json['latest']),
  };
}

export function GetVaultMarketOracleResponseFeedsToJSON(value?: GetVaultMarketOracleResponseFeeds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'indexSlug': value.indexSlug,
    'network': value.network,
    'feedId': value.feedId,
    'exponent': value.exponent,
    'status': value.status,
    'latest': GetVaultMarketOracleResponseFeedsLatestToJSON(value.latest),
  };
}

