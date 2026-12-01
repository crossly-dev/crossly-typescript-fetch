import { exists, mapValues } from '../../runtime.ts';
export interface GetInboxSettingResponseSettingsAutoAssignRules {
  id: string;
  /**
   * A marketplace id (`ebay`, `poshmark`, ...); null = any.
   */
  platform?: string | null;
  /**
   * A conversation label; null = any.
   */
  label?: string | null;
  assigneeUserId: string;
}

export function GetInboxSettingResponseSettingsAutoAssignRulesFromJSON(json: any): GetInboxSettingResponseSettingsAutoAssignRules {
  return GetInboxSettingResponseSettingsAutoAssignRulesFromJSONTyped(json, false);
}

export function GetInboxSettingResponseSettingsAutoAssignRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxSettingResponseSettingsAutoAssignRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'assigneeUserId': json['assigneeUserId'],
  };
}

export function GetInboxSettingResponseSettingsAutoAssignRulesToJSON(value?: GetInboxSettingResponseSettingsAutoAssignRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'label': value.label,
    'assigneeUserId': value.assigneeUserId,
  };
}

