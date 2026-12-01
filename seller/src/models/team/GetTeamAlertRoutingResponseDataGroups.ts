import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamAlertRoutingResponseDataGroupsRule,
  GetTeamAlertRoutingResponseDataGroupsRuleFromJSON,
  GetTeamAlertRoutingResponseDataGroupsRuleFromJSONTyped,
  GetTeamAlertRoutingResponseDataGroupsRuleToJSON,
} from './GetTeamAlertRoutingResponseDataGroupsRule.ts';

export interface GetTeamAlertRoutingResponseDataGroups {
  rule: GetTeamAlertRoutingResponseDataGroupsRule;
  id: string;
  label: string;
  description: string;
}

export function GetTeamAlertRoutingResponseDataGroupsFromJSON(json: any): GetTeamAlertRoutingResponseDataGroups {
  return GetTeamAlertRoutingResponseDataGroupsFromJSONTyped(json, false);
}

export function GetTeamAlertRoutingResponseDataGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamAlertRoutingResponseDataGroups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rule': GetTeamAlertRoutingResponseDataGroupsRuleFromJSON(json['rule']),
    'id': json['id'],
    'label': json['label'],
    'description': json['description'],
  };
}

export function GetTeamAlertRoutingResponseDataGroupsToJSON(value?: GetTeamAlertRoutingResponseDataGroups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rule': GetTeamAlertRoutingResponseDataGroupsRuleToJSON(value.rule),
    'id': value.id,
    'label': value.label,
    'description': value.description,
  };
}

