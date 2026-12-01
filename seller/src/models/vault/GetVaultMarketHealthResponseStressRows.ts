import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseStressRows {
  category: string;
  exposureCents: number;
  shareBps: number;
  cells: Array<{ [key: string]: any; }>;
}

export function GetVaultMarketHealthResponseStressRowsFromJSON(json: any): GetVaultMarketHealthResponseStressRows {
  return GetVaultMarketHealthResponseStressRowsFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseStressRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseStressRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'category': json['category'],
    'exposureCents': json['exposureCents'],
    'shareBps': json['shareBps'],
    'cells': json['cells'],
  };
}

export function GetVaultMarketHealthResponseStressRowsToJSON(value?: GetVaultMarketHealthResponseStressRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'category': value.category,
    'exposureCents': value.exposureCents,
    'shareBps': value.shareBps,
    'cells': value.cells,
  };
}

