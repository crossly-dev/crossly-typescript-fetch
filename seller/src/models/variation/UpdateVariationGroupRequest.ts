import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupRequestRule,
  CreateVariationGroupRequestRuleFromJSON,
  CreateVariationGroupRequestRuleFromJSONTyped,
  CreateVariationGroupRequestRuleToJSON,
} from './CreateVariationGroupRequestRule.ts';

export interface UpdateVariationGroupRequest {
  title?: string;
  axisName?: string;
  rule?: CreateVariationGroupRequestRule;
}

export function UpdateVariationGroupRequestFromJSON(json: any): UpdateVariationGroupRequest {
  return UpdateVariationGroupRequestFromJSONTyped(json, false);
}

export function UpdateVariationGroupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVariationGroupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'axisName': !exists(json, 'axisName') ? undefined : json['axisName'],
    'rule': !exists(json, 'rule') ? undefined : CreateVariationGroupRequestRuleFromJSON(json['rule']),
  };
}

export function UpdateVariationGroupRequestToJSON(value?: UpdateVariationGroupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'axisName': value.axisName,
    'rule': CreateVariationGroupRequestRuleToJSON(value.rule),
  };
}

