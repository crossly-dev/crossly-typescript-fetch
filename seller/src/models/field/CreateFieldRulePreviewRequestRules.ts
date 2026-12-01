import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFieldRulePreviewRequestRulesConditions,
  CreateFieldRulePreviewRequestRulesConditionsFromJSON,
  CreateFieldRulePreviewRequestRulesConditionsFromJSONTyped,
  CreateFieldRulePreviewRequestRulesConditionsToJSON,
} from './CreateFieldRulePreviewRequestRulesConditions.ts';

export interface CreateFieldRulePreviewRequestRules {
  name: string;
  platform: string;
  target: CreateFieldRulePreviewRequestRulesTargetEnum;
  actions: Array<any>;
  accountSlot?: number | null;
  position?: number;
  enabled?: boolean;
  targetKey?: string | null;
  conditions?: CreateFieldRulePreviewRequestRulesConditions;
  stopAfter?: boolean;
}

export enum CreateFieldRulePreviewRequestRulesTargetEnum {
  Description = 'description',
  Title = 'title',
  Attribute = 'attribute',
  ItemSpecific = 'item_specific'
}

export function CreateFieldRulePreviewRequestRulesFromJSON(json: any): CreateFieldRulePreviewRequestRules {
  return CreateFieldRulePreviewRequestRulesFromJSONTyped(json, false);
}

export function CreateFieldRulePreviewRequestRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewRequestRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'platform': json['platform'],
    'target': json['target'],
    'actions': json['actions'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'position': !exists(json, 'position') ? undefined : json['position'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'targetKey': !exists(json, 'targetKey') ? undefined : json['targetKey'],
    'conditions': !exists(json, 'conditions') ? undefined : CreateFieldRulePreviewRequestRulesConditionsFromJSON(json['conditions']),
    'stopAfter': !exists(json, 'stopAfter') ? undefined : json['stopAfter'],
  };
}

export function CreateFieldRulePreviewRequestRulesToJSON(value?: CreateFieldRulePreviewRequestRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'platform': value.platform,
    'target': value.target,
    'actions': value.actions,
    'accountSlot': value.accountSlot,
    'position': value.position,
    'enabled': value.enabled,
    'targetKey': value.targetKey,
    'conditions': CreateFieldRulePreviewRequestRulesConditionsToJSON(value.conditions),
    'stopAfter': value.stopAfter,
  };
}

