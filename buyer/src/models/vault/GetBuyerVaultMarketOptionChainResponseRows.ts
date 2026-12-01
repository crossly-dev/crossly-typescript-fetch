import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionChainResponseRowsCall,
  GetBuyerVaultMarketOptionChainResponseRowsCallFromJSON,
  GetBuyerVaultMarketOptionChainResponseRowsCallFromJSONTyped,
  GetBuyerVaultMarketOptionChainResponseRowsCallToJSON,
} from './GetBuyerVaultMarketOptionChainResponseRowsCall.ts';

export interface GetBuyerVaultMarketOptionChainResponseRows {
  strikeCents: number;
  call?: GetBuyerVaultMarketOptionChainResponseRowsCall | null;
  put?: GetBuyerVaultMarketOptionChainResponseRowsCall | null;
}

export function GetBuyerVaultMarketOptionChainResponseRowsFromJSON(json: any): GetBuyerVaultMarketOptionChainResponseRows {
  return GetBuyerVaultMarketOptionChainResponseRowsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionChainResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionChainResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'strikeCents': json['strikeCents'],
    'call': !exists(json, 'call') ? undefined : GetBuyerVaultMarketOptionChainResponseRowsCallFromJSON(json['call']),
    'put': !exists(json, 'put') ? undefined : GetBuyerVaultMarketOptionChainResponseRowsCallFromJSON(json['put']),
  };
}

export function GetBuyerVaultMarketOptionChainResponseRowsToJSON(value?: GetBuyerVaultMarketOptionChainResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'strikeCents': value.strikeCents,
    'call': GetBuyerVaultMarketOptionChainResponseRowsCallToJSON(value.call),
    'put': GetBuyerVaultMarketOptionChainResponseRowsCallToJSON(value.put),
  };
}

