import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAdReportResponseReportDaily {
  day: string;
  impressions: number;
  clicks: number;
  chargedClicks: number;
  spendCents: number;
  earnedCents: number;
}

export function GetWorldExperienceAdReportResponseReportDailyFromJSON(json: any): GetWorldExperienceAdReportResponseReportDaily {
  return GetWorldExperienceAdReportResponseReportDailyFromJSONTyped(json, false);
}

export function GetWorldExperienceAdReportResponseReportDailyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdReportResponseReportDaily {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'impressions': json['impressions'],
    'clicks': json['clicks'],
    'chargedClicks': json['chargedClicks'],
    'spendCents': json['spendCents'],
    'earnedCents': json['earnedCents'],
  };
}

export function GetWorldExperienceAdReportResponseReportDailyToJSON(value?: GetWorldExperienceAdReportResponseReportDaily | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'impressions': value.impressions,
    'clicks': value.clicks,
    'chargedClicks': value.chargedClicks,
    'spendCents': value.spendCents,
    'earnedCents': value.earnedCents,
  };
}

