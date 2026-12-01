import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketEntityMemberRequestLimits {
  maxOrderNotionalCents?: number | null;
  maxUnitsPerKey?: number | null;
  maxGrossCents?: number | null;
  maxNetCents?: number | null;
  maxLeverageX100?: number | null;
}

export function CreateVaultMarketEntityMemberRequestLimitsFromJSON(json: any): CreateVaultMarketEntityMemberRequestLimits {
  return CreateVaultMarketEntityMemberRequestLimitsFromJSONTyped(json, false);
}

export function CreateVaultMarketEntityMemberRequestLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityMemberRequestLimits {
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

export function CreateVaultMarketEntityMemberRequestLimitsToJSON(value?: CreateVaultMarketEntityMemberRequestLimits | null): any {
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

