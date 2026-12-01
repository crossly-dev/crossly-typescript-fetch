import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseStressEverything {
  exposureCents: number;
  cells: Array<{ [key: string]: any; }>;
}

export function GetVaultMarketHealthResponseStressEverythingFromJSON(json: any): GetVaultMarketHealthResponseStressEverything {
  return GetVaultMarketHealthResponseStressEverythingFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseStressEverythingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseStressEverything {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exposureCents': json['exposureCents'],
    'cells': json['cells'],
  };
}

export function GetVaultMarketHealthResponseStressEverythingToJSON(value?: GetVaultMarketHealthResponseStressEverything | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exposureCents': value.exposureCents,
    'cells': value.cells,
  };
}

