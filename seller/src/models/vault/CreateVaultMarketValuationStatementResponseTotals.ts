import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketValuationStatementResponseTotalsByQuality,
  CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSON,
  CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSONTyped,
  CreateVaultMarketValuationStatementResponseTotalsByQualityToJSON,
} from './CreateVaultMarketValuationStatementResponseTotalsByQuality.ts';

export interface CreateVaultMarketValuationStatementResponseTotals {
  units: number;
  markedUnits: number;
  unmarkedUnits: number;
  pledgedUnits: number;
  totalCents: number;
  byQuality: CreateVaultMarketValuationStatementResponseTotalsByQuality;
}

export function CreateVaultMarketValuationStatementResponseTotalsFromJSON(json: any): CreateVaultMarketValuationStatementResponseTotals {
  return CreateVaultMarketValuationStatementResponseTotalsFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': json['units'],
    'markedUnits': json['markedUnits'],
    'unmarkedUnits': json['unmarkedUnits'],
    'pledgedUnits': json['pledgedUnits'],
    'totalCents': json['totalCents'],
    'byQuality': CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSON(json['byQuality']),
  };
}

export function CreateVaultMarketValuationStatementResponseTotalsToJSON(value?: CreateVaultMarketValuationStatementResponseTotals | null): any {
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
    'pledgedUnits': value.pledgedUnits,
    'totalCents': value.totalCents,
    'byQuality': CreateVaultMarketValuationStatementResponseTotalsByQualityToJSON(value.byQuality),
  };
}

