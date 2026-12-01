import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketEntityByIdResponseEntityCaps {
  /**
   * Per-order notional, cents.
   */
  maxOrderNotionalCents?: number | null;
  /**
   * Units of one key held or working at once.
   */
  maxUnitsPerKey?: number | null;
  /**
   * Gross (long + short) and net exposure at the mark, cents.
   */
  maxGrossCents?: number | null;
  maxNetCents?: number | null;
  /**
   * 100 = no leverage.
   */
  maxLeverageX100?: number | null;
}

export function GetVaultMarketEntityByIdResponseEntityCapsFromJSON(json: any): GetVaultMarketEntityByIdResponseEntityCaps {
  return GetVaultMarketEntityByIdResponseEntityCapsFromJSONTyped(json, false);
}

export function GetVaultMarketEntityByIdResponseEntityCapsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponseEntityCaps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxOrderNotionalCents': !exists(json, 'maxOrderNotionalCents') ? undefined : json['maxOrderNotionalCents'],
    'maxUnitsPerKey': !exists(json, 'maxUnitsPerKey') ? undefined : json['maxUnitsPerKey'],
    'maxGrossCents': !exists(json, 'maxGrossCents') ? undefined : json['maxGrossCents'],
    'maxNetCents': !exists(json, 'maxNetCents') ? undefined : json['maxNetCents'],
    'maxLeverageX100': !exists(json, 'maxLeverageX100') ? undefined : json['maxLeverageX100'],
  };
}

export function GetVaultMarketEntityByIdResponseEntityCapsToJSON(value?: GetVaultMarketEntityByIdResponseEntityCaps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxOrderNotionalCents': value.maxOrderNotionalCents,
    'maxUnitsPerKey': value.maxUnitsPerKey,
    'maxGrossCents': value.maxGrossCents,
    'maxNetCents': value.maxNetCents,
    'maxLeverageX100': value.maxLeverageX100,
  };
}

