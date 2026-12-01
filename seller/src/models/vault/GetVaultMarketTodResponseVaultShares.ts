import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTodResponseVaultSharesLines,
  GetVaultMarketTodResponseVaultSharesLinesFromJSON,
  GetVaultMarketTodResponseVaultSharesLinesFromJSONTyped,
  GetVaultMarketTodResponseVaultSharesLinesToJSON,
} from './GetVaultMarketTodResponseVaultSharesLines.ts';

export interface GetVaultMarketTodResponseVaultShares {
  passing: string;
  lines: Array<GetVaultMarketTodResponseVaultSharesLines>;
  impliedValueCents: number;
  costCents: number;
  note: string;
}

export function GetVaultMarketTodResponseVaultSharesFromJSON(json: any): GetVaultMarketTodResponseVaultShares {
  return GetVaultMarketTodResponseVaultSharesFromJSONTyped(json, false);
}

export function GetVaultMarketTodResponseVaultSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodResponseVaultShares {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'passing': json['passing'],
    'lines': ((json['lines'] as Array<any>).map(GetVaultMarketTodResponseVaultSharesLinesFromJSON)),
    'impliedValueCents': json['impliedValueCents'],
    'costCents': json['costCents'],
    'note': json['note'],
  };
}

export function GetVaultMarketTodResponseVaultSharesToJSON(value?: GetVaultMarketTodResponseVaultShares | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'passing': value.passing,
    'lines': ((value.lines as Array<any>).map(GetVaultMarketTodResponseVaultSharesLinesToJSON)),
    'impliedValueCents': value.impliedValueCents,
    'costCents': value.costCents,
    'note': value.note,
  };
}

