import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAdReportResponseReportDaily,
  GetWorldExperienceAdReportResponseReportDailyFromJSON,
  GetWorldExperienceAdReportResponseReportDailyFromJSONTyped,
  GetWorldExperienceAdReportResponseReportDailyToJSON,
} from './GetWorldExperienceAdReportResponseReportDaily.ts';
import {
  GetWorldExperienceAdReportResponseReportTotals,
  GetWorldExperienceAdReportResponseReportTotalsFromJSON,
  GetWorldExperienceAdReportResponseReportTotalsFromJSONTyped,
  GetWorldExperienceAdReportResponseReportTotalsToJSON,
} from './GetWorldExperienceAdReportResponseReportTotals.ts';

export interface GetWorldExperienceAdReportResponseReport {
  experienceId: string;
  days: number;
  enabled: boolean;
  shareBps: number;
  totals: GetWorldExperienceAdReportResponseReportTotals;
  daily: Array<GetWorldExperienceAdReportResponseReportDaily>;
}

export function GetWorldExperienceAdReportResponseReportFromJSON(json: any): GetWorldExperienceAdReportResponseReport {
  return GetWorldExperienceAdReportResponseReportFromJSONTyped(json, false);
}

export function GetWorldExperienceAdReportResponseReportFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdReportResponseReport {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'days': json['days'],
    'enabled': json['enabled'],
    'shareBps': json['shareBps'],
    'totals': GetWorldExperienceAdReportResponseReportTotalsFromJSON(json['totals']),
    'daily': ((json['daily'] as Array<any>).map(GetWorldExperienceAdReportResponseReportDailyFromJSON)),
  };
}

export function GetWorldExperienceAdReportResponseReportToJSON(value?: GetWorldExperienceAdReportResponseReport | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'days': value.days,
    'enabled': value.enabled,
    'shareBps': value.shareBps,
    'totals': GetWorldExperienceAdReportResponseReportTotalsToJSON(value.totals),
    'daily': ((value.daily as Array<any>).map(GetWorldExperienceAdReportResponseReportDailyToJSON)),
  };
}

