import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionChainResponseRowsCall,
  GetVaultMarketOptionChainResponseRowsCallFromJSON,
  GetVaultMarketOptionChainResponseRowsCallFromJSONTyped,
  GetVaultMarketOptionChainResponseRowsCallToJSON,
} from './GetVaultMarketOptionChainResponseRowsCall.ts';

export interface GetVaultMarketOptionChainResponseRows {
  strikeCents: number;
  call?: GetVaultMarketOptionChainResponseRowsCall | null;
  put?: GetVaultMarketOptionChainResponseRowsCall | null;
}

export function GetVaultMarketOptionChainResponseRowsFromJSON(json: any): GetVaultMarketOptionChainResponseRows {
  return GetVaultMarketOptionChainResponseRowsFromJSONTyped(json, false);
}

export function GetVaultMarketOptionChainResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionChainResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'strikeCents': json['strikeCents'],
    'call': !exists(json, 'call') ? undefined : GetVaultMarketOptionChainResponseRowsCallFromJSON(json['call']),
    'put': !exists(json, 'put') ? undefined : GetVaultMarketOptionChainResponseRowsCallFromJSON(json['put']),
  };
}

export function GetVaultMarketOptionChainResponseRowsToJSON(value?: GetVaultMarketOptionChainResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'strikeCents': value.strikeCents,
    'call': GetVaultMarketOptionChainResponseRowsCallToJSON(value.call),
    'put': GetVaultMarketOptionChainResponseRowsCallToJSON(value.put),
  };
}

