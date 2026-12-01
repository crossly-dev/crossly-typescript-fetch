import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceNotificationReportResponseDataByTemplate {
  key: string;
  sent: number;
  suppressed: number;
}

export function GetWorldExperienceNotificationReportResponseDataByTemplateFromJSON(json: any): GetWorldExperienceNotificationReportResponseDataByTemplate {
  return GetWorldExperienceNotificationReportResponseDataByTemplateFromJSONTyped(json, false);
}

export function GetWorldExperienceNotificationReportResponseDataByTemplateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceNotificationReportResponseDataByTemplate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'sent': json['sent'],
    'suppressed': json['suppressed'],
  };
}

export function GetWorldExperienceNotificationReportResponseDataByTemplateToJSON(value?: GetWorldExperienceNotificationReportResponseDataByTemplate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'sent': value.sent,
    'suppressed': value.suppressed,
  };
}

