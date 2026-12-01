import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticInventoryResponseDataHealthStatsCoverage {
  platform: string;
  semantics: GetAnalyticInventoryResponseDataHealthStatsCoverageSemanticsEnum;
  listings: number;
}

export enum GetAnalyticInventoryResponseDataHealthStatsCoverageSemanticsEnum {
  None = 'none',
  Lifetime = 'lifetime',
  Rolling7d = 'rolling7d',
  Rolling30d = 'rolling30d',
  Clicks = 'clicks'
}

export function GetAnalyticInventoryResponseDataHealthStatsCoverageFromJSON(json: any): GetAnalyticInventoryResponseDataHealthStatsCoverage {
  return GetAnalyticInventoryResponseDataHealthStatsCoverageFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataHealthStatsCoverageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataHealthStatsCoverage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'semantics': json['semantics'],
    'listings': json['listings'],
  };
}

export function GetAnalyticInventoryResponseDataHealthStatsCoverageToJSON(value?: GetAnalyticInventoryResponseDataHealthStatsCoverage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'semantics': value.semantics,
    'listings': value.listings,
  };
}

