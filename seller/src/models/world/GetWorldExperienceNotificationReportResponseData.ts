import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkAutomationResponseDataSkippedWhy,
  CreateListingBulkAutomationResponseDataSkippedWhyFromJSON,
  CreateListingBulkAutomationResponseDataSkippedWhyFromJSONTyped,
  CreateListingBulkAutomationResponseDataSkippedWhyToJSON,
} from '../listing/CreateListingBulkAutomationResponseDataSkippedWhy.ts';
import {
  GetWorldExperienceNotificationReportResponseDataByTemplate,
  GetWorldExperienceNotificationReportResponseDataByTemplateFromJSON,
  GetWorldExperienceNotificationReportResponseDataByTemplateFromJSONTyped,
  GetWorldExperienceNotificationReportResponseDataByTemplateToJSON,
} from './GetWorldExperienceNotificationReportResponseDataByTemplate.ts';

export interface GetWorldExperienceNotificationReportResponseData {
  days: number;
  sent: number;
  suppressed: number;
  byReason: Array<CreateListingBulkAutomationResponseDataSkippedWhy>;
  byTemplate: Array<GetWorldExperienceNotificationReportResponseDataByTemplate>;
  optedIn: number;
}

export function GetWorldExperienceNotificationReportResponseDataFromJSON(json: any): GetWorldExperienceNotificationReportResponseData {
  return GetWorldExperienceNotificationReportResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceNotificationReportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceNotificationReportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'sent': json['sent'],
    'suppressed': json['suppressed'],
    'byReason': ((json['byReason'] as Array<any>).map(CreateListingBulkAutomationResponseDataSkippedWhyFromJSON)),
    'byTemplate': ((json['byTemplate'] as Array<any>).map(GetWorldExperienceNotificationReportResponseDataByTemplateFromJSON)),
    'optedIn': json['optedIn'],
  };
}

export function GetWorldExperienceNotificationReportResponseDataToJSON(value?: GetWorldExperienceNotificationReportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'sent': value.sent,
    'suppressed': value.suppressed,
    'byReason': ((value.byReason as Array<any>).map(CreateListingBulkAutomationResponseDataSkippedWhyToJSON)),
    'byTemplate': ((value.byTemplate as Array<any>).map(GetWorldExperienceNotificationReportResponseDataByTemplateToJSON)),
    'optedIn': value.optedIn,
  };
}

