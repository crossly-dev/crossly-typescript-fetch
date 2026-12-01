import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketValuationStatementResponseTotalsByQuality,
  CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSON,
  CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSONTyped,
  CreateVaultMarketValuationStatementResponseTotalsByQualityToJSON,
} from './CreateVaultMarketValuationStatementResponseTotalsByQuality.ts';

export interface GetVaultMarketValuationStatementVerifyResponseTotals {
  units: number;
  markedUnits: number;
  unmarkedUnits: number;
  totalCents: number;
  byQuality: CreateVaultMarketValuationStatementResponseTotalsByQuality;
}

export function GetVaultMarketValuationStatementVerifyResponseTotalsFromJSON(json: any): GetVaultMarketValuationStatementVerifyResponseTotals {
  return GetVaultMarketValuationStatementVerifyResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketValuationStatementVerifyResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementVerifyResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': json['units'],
    'markedUnits': json['markedUnits'],
    'unmarkedUnits': json['unmarkedUnits'],
    'totalCents': json['totalCents'],
    'byQuality': CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSON(json['byQuality']),
  };
}

export function GetVaultMarketValuationStatementVerifyResponseTotalsToJSON(value?: GetVaultMarketValuationStatementVerifyResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'units': value.units,
    'markedUnits': value.markedUnits,
    'unmarkedUnits': value.unmarkedUnits,
    'totalCents': value.totalCents,
    'byQuality': CreateVaultMarketValuationStatementResponseTotalsByQualityToJSON(value.byQuality),
  };
}

