import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAdReportResponseReportTotals {
  impressions: number;
  clicks: number;
  earnedCents: number;
  spendCents: number;
  chargedClicks: number;
}

export function GetWorldExperienceAdReportResponseReportTotalsFromJSON(json: any): GetWorldExperienceAdReportResponseReportTotals {
  return GetWorldExperienceAdReportResponseReportTotalsFromJSONTyped(json, false);
}

export function GetWorldExperienceAdReportResponseReportTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdReportResponseReportTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'impressions': json['impressions'],
    'clicks': json['clicks'],
    'earnedCents': json['earnedCents'],
    'spendCents': json['spendCents'],
    'chargedClicks': json['chargedClicks'],
  };
}

export function GetWorldExperienceAdReportResponseReportTotalsToJSON(value?: GetWorldExperienceAdReportResponseReportTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'impressions': value.impressions,
    'clicks': value.clicks,
    'earnedCents': value.earnedCents,
    'spendCents': value.spendCents,
    'chargedClicks': value.chargedClicks,
  };
}

