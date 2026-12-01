import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketHealthResponseMarksParts,
  GetVaultMarketHealthResponseMarksPartsFromJSON,
  GetVaultMarketHealthResponseMarksPartsFromJSONTyped,
  GetVaultMarketHealthResponseMarksPartsToJSON,
} from './GetVaultMarketHealthResponseMarksParts.ts';

export interface GetVaultMarketHealthResponseMarks {
  totalCents: number;
  parts: Array<GetVaultMarketHealthResponseMarksParts>;
  reliableShareBps: number;
  unmarkedUnits: number;
}

export function GetVaultMarketHealthResponseMarksFromJSON(json: any): GetVaultMarketHealthResponseMarks {
  return GetVaultMarketHealthResponseMarksFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseMarksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseMarks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'totalCents': json['totalCents'],
    'parts': ((json['parts'] as Array<any>).map(GetVaultMarketHealthResponseMarksPartsFromJSON)),
    'reliableShareBps': json['reliableShareBps'],
    'unmarkedUnits': json['unmarkedUnits'],
  };
}

export function GetVaultMarketHealthResponseMarksToJSON(value?: GetVaultMarketHealthResponseMarks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'totalCents': value.totalCents,
    'parts': ((value.parts as Array<any>).map(GetVaultMarketHealthResponseMarksPartsToJSON)),
    'reliableShareBps': value.reliableShareBps,
    'unmarkedUnits': value.unmarkedUnits,
  };
}

