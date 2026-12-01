import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateInboxSettingRequestAutoAssignRules,
  UpdateInboxSettingRequestAutoAssignRulesFromJSON,
  UpdateInboxSettingRequestAutoAssignRulesFromJSONTyped,
  UpdateInboxSettingRequestAutoAssignRulesToJSON,
} from './UpdateInboxSettingRequestAutoAssignRules.ts';

export interface UpdateInboxSettingRequest {
  slaWarnHours?: number;
  slaBreachHours?: number;
  autoAssignRules?: Array<UpdateInboxSettingRequestAutoAssignRules>;
}

export function UpdateInboxSettingRequestFromJSON(json: any): UpdateInboxSettingRequest {
  return UpdateInboxSettingRequestFromJSONTyped(json, false);
}

export function UpdateInboxSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slaWarnHours': !exists(json, 'slaWarnHours') ? undefined : json['slaWarnHours'],
    'slaBreachHours': !exists(json, 'slaBreachHours') ? undefined : json['slaBreachHours'],
    'autoAssignRules': !exists(json, 'autoAssignRules') ? undefined : ((json['autoAssignRules'] as Array<any>).map(UpdateInboxSettingRequestAutoAssignRulesFromJSON)),
  };
}

export function UpdateInboxSettingRequestToJSON(value?: UpdateInboxSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slaWarnHours': value.slaWarnHours,
    'slaBreachHours': value.slaBreachHours,
    'autoAssignRules': value.autoAssignRules === undefined ? undefined : ((value.autoAssignRules as Array<any>).map(UpdateInboxSettingRequestAutoAssignRulesToJSON)),
  };
}

