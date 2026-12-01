import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMmResponseRulesSpreadCapBps {
  c: number;
  a: number;
  b: number;
  d: number;
}

export function GetVaultMarketMmResponseRulesSpreadCapBpsFromJSON(json: any): GetVaultMarketMmResponseRulesSpreadCapBps {
  return GetVaultMarketMmResponseRulesSpreadCapBpsFromJSONTyped(json, false);
}

export function GetVaultMarketMmResponseRulesSpreadCapBpsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmResponseRulesSpreadCapBps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'c': json['C'],
    'a': json['A'],
    'b': json['B'],
    'd': json['D'],
  };
}

export function GetVaultMarketMmResponseRulesSpreadCapBpsToJSON(value?: GetVaultMarketMmResponseRulesSpreadCapBps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'C': value.c,
    'A': value.a,
    'B': value.b,
    'D': value.d,
  };
}

