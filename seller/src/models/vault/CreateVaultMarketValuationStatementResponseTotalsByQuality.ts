import { exists, mapValues } from '../../runtime.ts';
import {
  UnitsCents,
  UnitsCentsFromJSON,
  UnitsCentsFromJSONTyped,
  UnitsCentsToJSON,
} from '../common/UnitsCents.ts';

export interface CreateVaultMarketValuationStatementResponseTotalsByQuality {
  none: UnitsCents;
  c: UnitsCents;
  a: UnitsCents;
  b: UnitsCents;
}

export function CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSON(json: any): CreateVaultMarketValuationStatementResponseTotalsByQuality {
  return CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementResponseTotalsByQualityFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseTotalsByQuality {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'none': UnitsCentsFromJSON(json['none']),
    'c': UnitsCentsFromJSON(json['C']),
    'a': UnitsCentsFromJSON(json['A']),
    'b': UnitsCentsFromJSON(json['B']),
  };
}

export function CreateVaultMarketValuationStatementResponseTotalsByQualityToJSON(value?: CreateVaultMarketValuationStatementResponseTotalsByQuality | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'none': UnitsCentsToJSON(value.none),
    'C': UnitsCentsToJSON(value.c),
    'A': UnitsCentsToJSON(value.a),
    'B': UnitsCentsToJSON(value.b),
  };
}

