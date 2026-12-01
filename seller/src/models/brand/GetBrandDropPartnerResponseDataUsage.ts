import { exists, mapValues } from '../../runtime.ts';
export interface GetBrandDropPartnerResponseDataUsage {
  usedThisMonth: number;
  maxDropsPerMonth: number;
}

export function GetBrandDropPartnerResponseDataUsageFromJSON(json: any): GetBrandDropPartnerResponseDataUsage {
  return GetBrandDropPartnerResponseDataUsageFromJSONTyped(json, false);
}

export function GetBrandDropPartnerResponseDataUsageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandDropPartnerResponseDataUsage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'usedThisMonth': json['usedThisMonth'],
    'maxDropsPerMonth': json['maxDropsPerMonth'],
  };
}

export function GetBrandDropPartnerResponseDataUsageToJSON(value?: GetBrandDropPartnerResponseDataUsage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'usedThisMonth': value.usedThisMonth,
    'maxDropsPerMonth': value.maxDropsPerMonth,
  };
}

