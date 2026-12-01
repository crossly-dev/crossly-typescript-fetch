import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAlertSettingResponseDataRules,
  GetWorldExperienceAlertSettingResponseDataRulesFromJSON,
  GetWorldExperienceAlertSettingResponseDataRulesFromJSONTyped,
  GetWorldExperienceAlertSettingResponseDataRulesToJSON,
} from './GetWorldExperienceAlertSettingResponseDataRules.ts';

export interface GetWorldExperienceAlertSettingResponseData {
  quietStart?: number | null;
  quietEnd?: number | null;
  utcOffsetMin: number;
  rules: Array<GetWorldExperienceAlertSettingResponseDataRules>;
}

export function GetWorldExperienceAlertSettingResponseDataFromJSON(json: any): GetWorldExperienceAlertSettingResponseData {
  return GetWorldExperienceAlertSettingResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceAlertSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAlertSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quietStart': !exists(json, 'quietStart') ? undefined : json['quietStart'],
    'quietEnd': !exists(json, 'quietEnd') ? undefined : json['quietEnd'],
    'utcOffsetMin': json['utcOffsetMin'],
    'rules': ((json['rules'] as Array<any>).map(GetWorldExperienceAlertSettingResponseDataRulesFromJSON)),
  };
}

export function GetWorldExperienceAlertSettingResponseDataToJSON(value?: GetWorldExperienceAlertSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quietStart': value.quietStart,
    'quietEnd': value.quietEnd,
    'utcOffsetMin': value.utcOffsetMin,
    'rules': ((value.rules as Array<any>).map(GetWorldExperienceAlertSettingResponseDataRulesToJSON)),
  };
}

