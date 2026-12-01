import { exists, mapValues } from '../../runtime.ts';
export interface UpdateInboxSettingRequestAutoAssignRules {
  assigneeUserId: string;
  id?: string;
  platform?: string | null;
  label?: string | null;
}

export function UpdateInboxSettingRequestAutoAssignRulesFromJSON(json: any): UpdateInboxSettingRequestAutoAssignRules {
  return UpdateInboxSettingRequestAutoAssignRulesFromJSONTyped(json, false);
}

export function UpdateInboxSettingRequestAutoAssignRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxSettingRequestAutoAssignRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'assigneeUserId': json['assigneeUserId'],
    'id': !exists(json, 'id') ? undefined : json['id'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function UpdateInboxSettingRequestAutoAssignRulesToJSON(value?: UpdateInboxSettingRequestAutoAssignRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'assigneeUserId': value.assigneeUserId,
    'id': value.id,
    'platform': value.platform,
    'label': value.label,
  };
}

