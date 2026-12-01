import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketHealthResponseLiquidityTiers,
  GetVaultMarketHealthResponseLiquidityTiersFromJSON,
  GetVaultMarketHealthResponseLiquidityTiersFromJSONTyped,
  GetVaultMarketHealthResponseLiquidityTiersToJSON,
} from './GetVaultMarketHealthResponseLiquidityTiers.ts';

export interface GetVaultMarketHealthResponseLiquidity {
  totalCents: number;
  tiers: Array<GetVaultMarketHealthResponseLiquidityTiers>;
  continuousShareBps: number;
  auctionShareBps: number;
  listingsOnlyShareBps: number;
}

export function GetVaultMarketHealthResponseLiquidityFromJSON(json: any): GetVaultMarketHealthResponseLiquidity {
  return GetVaultMarketHealthResponseLiquidityFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseLiquidityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseLiquidity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'totalCents': json['totalCents'],
    'tiers': ((json['tiers'] as Array<any>).map(GetVaultMarketHealthResponseLiquidityTiersFromJSON)),
    'continuousShareBps': json['continuousShareBps'],
    'auctionShareBps': json['auctionShareBps'],
    'listingsOnlyShareBps': json['listingsOnlyShareBps'],
  };
}

export function GetVaultMarketHealthResponseLiquidityToJSON(value?: GetVaultMarketHealthResponseLiquidity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'totalCents': value.totalCents,
    'tiers': ((value.tiers as Array<any>).map(GetVaultMarketHealthResponseLiquidityTiersToJSON)),
    'continuousShareBps': value.continuousShareBps,
    'auctionShareBps': value.auctionShareBps,
    'listingsOnlyShareBps': value.listingsOnlyShareBps,
  };
}

