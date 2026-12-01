import { exists, mapValues } from '../../runtime.ts';
export interface CreateFieldRulePreviewRequestRulesConditions {
  match?: CreateFieldRulePreviewRequestRulesConditionsMatchEnum;
  items?: Array<{ [key: string]: any; }>;
}

export enum CreateFieldRulePreviewRequestRulesConditionsMatchEnum {
  All = 'all',
  Any = 'any'
}

export function CreateFieldRulePreviewRequestRulesConditionsFromJSON(json: any): CreateFieldRulePreviewRequestRulesConditions {
  return CreateFieldRulePreviewRequestRulesConditionsFromJSONTyped(json, false);
}

export function CreateFieldRulePreviewRequestRulesConditionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewRequestRulesConditions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'match': !exists(json, 'match') ? undefined : json['match'],
    'items': !exists(json, 'items') ? undefined : json['items'],
  };
}

export function CreateFieldRulePreviewRequestRulesConditionsToJSON(value?: CreateFieldRulePreviewRequestRulesConditions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'match': value.match,
    'items': value.items,
  };
}

