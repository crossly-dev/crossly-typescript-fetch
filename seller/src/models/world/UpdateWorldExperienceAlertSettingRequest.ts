import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceAlertSettingRequestRules,
  UpdateWorldExperienceAlertSettingRequestRulesFromJSON,
  UpdateWorldExperienceAlertSettingRequestRulesFromJSONTyped,
  UpdateWorldExperienceAlertSettingRequestRulesToJSON,
} from './UpdateWorldExperienceAlertSettingRequestRules.ts';

export interface UpdateWorldExperienceAlertSettingRequest {
  quietStart?: number | null;
  quietEnd?: number | null;
  utcOffsetMin?: number;
  rules?: Array<UpdateWorldExperienceAlertSettingRequestRules>;
}

export function UpdateWorldExperienceAlertSettingRequestFromJSON(json: any): UpdateWorldExperienceAlertSettingRequest {
  return UpdateWorldExperienceAlertSettingRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceAlertSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceAlertSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quietStart': !exists(json, 'quietStart') ? undefined : json['quietStart'],
    'quietEnd': !exists(json, 'quietEnd') ? undefined : json['quietEnd'],
    'utcOffsetMin': !exists(json, 'utcOffsetMin') ? undefined : json['utcOffsetMin'],
    'rules': !exists(json, 'rules') ? undefined : ((json['rules'] as Array<any>).map(UpdateWorldExperienceAlertSettingRequestRulesFromJSON)),
  };
}

export function UpdateWorldExperienceAlertSettingRequestToJSON(value?: UpdateWorldExperienceAlertSettingRequest | null): any {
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
    'rules': value.rules === undefined ? undefined : ((value.rules as Array<any>).map(UpdateWorldExperienceAlertSettingRequestRulesToJSON)),
  };
}

