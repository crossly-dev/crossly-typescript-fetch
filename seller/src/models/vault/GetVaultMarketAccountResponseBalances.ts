import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAccountResponseBalances {
  status: string;
  usdCents: number;
  cbxBaseUnits: string;
  cbxValueCents: number;
  freeCents?: number | null;
  lockedCents?: number | null;
}

export function GetVaultMarketAccountResponseBalancesFromJSON(json: any): GetVaultMarketAccountResponseBalances {
  return GetVaultMarketAccountResponseBalancesFromJSONTyped(json, false);
}

export function GetVaultMarketAccountResponseBalancesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAccountResponseBalances {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'usdCents': json['usdCents'],
    'cbxBaseUnits': json['cbxBaseUnits'],
    'cbxValueCents': json['cbxValueCents'],
    'freeCents': !exists(json, 'freeCents') ? undefined : json['freeCents'],
    'lockedCents': !exists(json, 'lockedCents') ? undefined : json['lockedCents'],
  };
}

export function GetVaultMarketAccountResponseBalancesToJSON(value?: GetVaultMarketAccountResponseBalances | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'usdCents': value.usdCents,
    'cbxBaseUnits': value.cbxBaseUnits,
    'cbxValueCents': value.cbxValueCents,
    'freeCents': value.freeCents,
    'lockedCents': value.lockedCents,
  };
}

