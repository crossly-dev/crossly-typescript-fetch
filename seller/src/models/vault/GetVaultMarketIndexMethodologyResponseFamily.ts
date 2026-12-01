import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexMethodologyResponseFamily {
  composite: string;
  sectors: string;
  segments: string;
  blueChip50: string;
  custom: string;
}

export function GetVaultMarketIndexMethodologyResponseFamilyFromJSON(json: any): GetVaultMarketIndexMethodologyResponseFamily {
  return GetVaultMarketIndexMethodologyResponseFamilyFromJSONTyped(json, false);
}

export function GetVaultMarketIndexMethodologyResponseFamilyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponseFamily {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'composite': json['composite'],
    'sectors': json['sectors'],
    'segments': json['segments'],
    'blueChip50': json['blueChip50'],
    'custom': json['custom'],
  };
}

export function GetVaultMarketIndexMethodologyResponseFamilyToJSON(value?: GetVaultMarketIndexMethodologyResponseFamily | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'composite': value.composite,
    'sectors': value.sectors,
    'segments': value.segments,
    'blueChip50': value.blueChip50,
    'custom': value.custom,
  };
}

