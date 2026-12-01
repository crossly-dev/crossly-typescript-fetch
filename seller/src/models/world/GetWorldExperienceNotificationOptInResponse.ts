import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceNotificationOptInResponseData,
  GetWorldExperienceNotificationOptInResponseDataFromJSON,
  GetWorldExperienceNotificationOptInResponseDataFromJSONTyped,
  GetWorldExperienceNotificationOptInResponseDataToJSON,
} from './GetWorldExperienceNotificationOptInResponseData.ts';

export interface GetWorldExperienceNotificationOptInResponse {
  data: GetWorldExperienceNotificationOptInResponseData;
}

export function GetWorldExperienceNotificationOptInResponseFromJSON(json: any): GetWorldExperienceNotificationOptInResponse {
  return GetWorldExperienceNotificationOptInResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceNotificationOptInResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceNotificationOptInResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceNotificationOptInResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceNotificationOptInResponseToJSON(value?: GetWorldExperienceNotificationOptInResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceNotificationOptInResponseDataToJSON(value.data),
  };
}

