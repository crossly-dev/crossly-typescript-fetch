import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceNotificationReportResponseData,
  GetWorldExperienceNotificationReportResponseDataFromJSON,
  GetWorldExperienceNotificationReportResponseDataFromJSONTyped,
  GetWorldExperienceNotificationReportResponseDataToJSON,
} from './GetWorldExperienceNotificationReportResponseData.ts';

export interface GetWorldExperienceNotificationReportResponse {
  data: GetWorldExperienceNotificationReportResponseData;
}

export function GetWorldExperienceNotificationReportResponseFromJSON(json: any): GetWorldExperienceNotificationReportResponse {
  return GetWorldExperienceNotificationReportResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceNotificationReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceNotificationReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceNotificationReportResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceNotificationReportResponseToJSON(value?: GetWorldExperienceNotificationReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceNotificationReportResponseDataToJSON(value.data),
  };
}

