import { exists, mapValues } from '../../runtime.ts';
/**
 * This month's drop allowance (the same count write.ts assertQuota refuses on).
 */
export interface GetBrandingBrandTermResponseDataUsage {
  usedThisMonth: number;
  maxDropsPerMonth: number;
}

export function GetBrandingBrandTermResponseDataUsageFromJSON(json: any): GetBrandingBrandTermResponseDataUsage {
  return GetBrandingBrandTermResponseDataUsageFromJSONTyped(json, false);
}

export function GetBrandingBrandTermResponseDataUsageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandTermResponseDataUsage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'usedThisMonth': json['usedThisMonth'],
    'maxDropsPerMonth': json['maxDropsPerMonth'],
  };
}

export function GetBrandingBrandTermResponseDataUsageToJSON(value?: GetBrandingBrandTermResponseDataUsage | null): any {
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

