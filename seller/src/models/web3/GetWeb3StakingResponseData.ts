import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3StakingResponseDataHistory,
  GetWeb3StakingResponseDataHistoryFromJSON,
  GetWeb3StakingResponseDataHistoryFromJSONTyped,
  GetWeb3StakingResponseDataHistoryToJSON,
} from './GetWeb3StakingResponseDataHistory.ts';
import {
  GetWeb3StakingResponseDataTiers,
  GetWeb3StakingResponseDataTiersFromJSON,
  GetWeb3StakingResponseDataTiersFromJSONTyped,
  GetWeb3StakingResponseDataTiersToJSON,
} from './GetWeb3StakingResponseDataTiers.ts';

export interface GetWeb3StakingResponseData {
  decimals: number;
  balanceBaseUnits: string;
  history: Array<GetWeb3StakingResponseDataHistory>;
  stakedBaseUnits: string;
  availableBaseUnits: string;
  tierSlug?: string | null;
  feeDiscountBps: number;
  earnBoostBps: number;
  status?: string | null;
  unlocksAt?: string | null;
  tiers: Array<GetWeb3StakingResponseDataTiers>;
}

export function GetWeb3StakingResponseDataFromJSON(json: any): GetWeb3StakingResponseData {
  return GetWeb3StakingResponseDataFromJSONTyped(json, false);
}

export function GetWeb3StakingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StakingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decimals': json['decimals'],
    'balanceBaseUnits': json['balanceBaseUnits'],
    'history': ((json['history'] as Array<any>).map(GetWeb3StakingResponseDataHistoryFromJSON)),
    'stakedBaseUnits': json['stakedBaseUnits'],
    'availableBaseUnits': json['availableBaseUnits'],
    'tierSlug': !exists(json, 'tierSlug') ? undefined : json['tierSlug'],
    'feeDiscountBps': json['feeDiscountBps'],
    'earnBoostBps': json['earnBoostBps'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'unlocksAt': !exists(json, 'unlocksAt') ? undefined : json['unlocksAt'],
    'tiers': ((json['tiers'] as Array<any>).map(GetWeb3StakingResponseDataTiersFromJSON)),
  };
}

export function GetWeb3StakingResponseDataToJSON(value?: GetWeb3StakingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decimals': value.decimals,
    'balanceBaseUnits': value.balanceBaseUnits,
    'history': ((value.history as Array<any>).map(GetWeb3StakingResponseDataHistoryToJSON)),
    'stakedBaseUnits': value.stakedBaseUnits,
    'availableBaseUnits': value.availableBaseUnits,
    'tierSlug': value.tierSlug,
    'feeDiscountBps': value.feeDiscountBps,
    'earnBoostBps': value.earnBoostBps,
    'status': value.status,
    'unlocksAt': value.unlocksAt,
    'tiers': ((value.tiers as Array<any>).map(GetWeb3StakingResponseDataTiersToJSON)),
  };
}

