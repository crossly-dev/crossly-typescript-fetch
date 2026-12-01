import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketHealthResponseHedgesByKey,
  GetVaultMarketHealthResponseHedgesByKeyFromJSON,
  GetVaultMarketHealthResponseHedgesByKeyFromJSONTyped,
  GetVaultMarketHealthResponseHedgesByKeyToJSON,
} from './GetVaultMarketHealthResponseHedgesByKey.ts';
import {
  GetVaultMarketHealthResponseHedgesProtectivePuts,
  GetVaultMarketHealthResponseHedgesProtectivePutsFromJSON,
  GetVaultMarketHealthResponseHedgesProtectivePutsFromJSONTyped,
  GetVaultMarketHealthResponseHedgesProtectivePutsToJSON,
} from './GetVaultMarketHealthResponseHedgesProtectivePuts.ts';

export interface GetVaultMarketHealthResponseHedges {
  protectivePuts: Array<GetVaultMarketHealthResponseHedgesProtectivePuts>;
  coveredCalls: Array<GetVaultMarketHealthResponseHedgesProtectivePuts>;
  byKey: Array<GetVaultMarketHealthResponseHedgesByKey>;
  note: string;
}

export function GetVaultMarketHealthResponseHedgesFromJSON(json: any): GetVaultMarketHealthResponseHedges {
  return GetVaultMarketHealthResponseHedgesFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseHedgesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseHedges {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'protectivePuts': ((json['protectivePuts'] as Array<any>).map(GetVaultMarketHealthResponseHedgesProtectivePutsFromJSON)),
    'coveredCalls': ((json['coveredCalls'] as Array<any>).map(GetVaultMarketHealthResponseHedgesProtectivePutsFromJSON)),
    'byKey': ((json['byKey'] as Array<any>).map(GetVaultMarketHealthResponseHedgesByKeyFromJSON)),
    'note': json['note'],
  };
}

export function GetVaultMarketHealthResponseHedgesToJSON(value?: GetVaultMarketHealthResponseHedges | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'protectivePuts': ((value.protectivePuts as Array<any>).map(GetVaultMarketHealthResponseHedgesProtectivePutsToJSON)),
    'coveredCalls': ((value.coveredCalls as Array<any>).map(GetVaultMarketHealthResponseHedgesProtectivePutsToJSON)),
    'byKey': ((value.byKey as Array<any>).map(GetVaultMarketHealthResponseHedgesByKeyToJSON)),
    'note': value.note,
  };
}

