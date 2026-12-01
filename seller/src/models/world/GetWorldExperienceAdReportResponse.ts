import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAdReportResponseReport,
  GetWorldExperienceAdReportResponseReportFromJSON,
  GetWorldExperienceAdReportResponseReportFromJSONTyped,
  GetWorldExperienceAdReportResponseReportToJSON,
} from './GetWorldExperienceAdReportResponseReport.ts';

export interface GetWorldExperienceAdReportResponse {
  report: GetWorldExperienceAdReportResponseReport;
}

export function GetWorldExperienceAdReportResponseFromJSON(json: any): GetWorldExperienceAdReportResponse {
  return GetWorldExperienceAdReportResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceAdReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'report': GetWorldExperienceAdReportResponseReportFromJSON(json['report']),
  };
}

export function GetWorldExperienceAdReportResponseToJSON(value?: GetWorldExperienceAdReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'report': GetWorldExperienceAdReportResponseReportToJSON(value.report),
  };
}

