import { exists, mapValues } from '../../runtime.ts';
import {
  GetInboxSettingResponseSettingsAutoAssignRules,
  GetInboxSettingResponseSettingsAutoAssignRulesFromJSON,
  GetInboxSettingResponseSettingsAutoAssignRulesFromJSONTyped,
  GetInboxSettingResponseSettingsAutoAssignRulesToJSON,
} from './GetInboxSettingResponseSettingsAutoAssignRules.ts';

export interface GetInboxSettingResponseSettings {
  autoAssignRules: Array<GetInboxSettingResponseSettingsAutoAssignRules>;
  /**
   * Hours waiting before the chip turns amber.
   */
  warnHours: number;
  /**
   * Hours waiting before the chip turns red.
   */
  breachHours: number;
}

export function GetInboxSettingResponseSettingsFromJSON(json: any): GetInboxSettingResponseSettings {
  return GetInboxSettingResponseSettingsFromJSONTyped(json, false);
}

export function GetInboxSettingResponseSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxSettingResponseSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'autoAssignRules': ((json['autoAssignRules'] as Array<any>).map(GetInboxSettingResponseSettingsAutoAssignRulesFromJSON)),
    'warnHours': json['warnHours'],
    'breachHours': json['breachHours'],
  };
}

export function GetInboxSettingResponseSettingsToJSON(value?: GetInboxSettingResponseSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'autoAssignRules': ((value.autoAssignRules as Array<any>).map(GetInboxSettingResponseSettingsAutoAssignRulesToJSON)),
    'warnHours': value.warnHours,
    'breachHours': value.breachHours,
  };
}

