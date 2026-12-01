import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketHealthResponseStressEverything,
  GetVaultMarketHealthResponseStressEverythingFromJSON,
  GetVaultMarketHealthResponseStressEverythingFromJSONTyped,
  GetVaultMarketHealthResponseStressEverythingToJSON,
} from './GetVaultMarketHealthResponseStressEverything.ts';
import {
  GetVaultMarketHealthResponseStressRows,
  GetVaultMarketHealthResponseStressRowsFromJSON,
  GetVaultMarketHealthResponseStressRowsFromJSONTyped,
  GetVaultMarketHealthResponseStressRowsToJSON,
} from './GetVaultMarketHealthResponseStressRows.ts';

export interface GetVaultMarketHealthResponseStress {
  label: string;
  shocksBps: Array<number>;
  totalCents: number;
  rows: Array<GetVaultMarketHealthResponseStressRows>;
  everything: GetVaultMarketHealthResponseStressEverything;
}

export function GetVaultMarketHealthResponseStressFromJSON(json: any): GetVaultMarketHealthResponseStress {
  return GetVaultMarketHealthResponseStressFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseStressFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseStress {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'shocksBps': json['shocksBps'],
    'totalCents': json['totalCents'],
    'rows': ((json['rows'] as Array<any>).map(GetVaultMarketHealthResponseStressRowsFromJSON)),
    'everything': GetVaultMarketHealthResponseStressEverythingFromJSON(json['everything']),
  };
}

export function GetVaultMarketHealthResponseStressToJSON(value?: GetVaultMarketHealthResponseStress | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'shocksBps': value.shocksBps,
    'totalCents': value.totalCents,
    'rows': ((value.rows as Array<any>).map(GetVaultMarketHealthResponseStressRowsToJSON)),
    'everything': GetVaultMarketHealthResponseStressEverythingToJSON(value.everything),
  };
}

