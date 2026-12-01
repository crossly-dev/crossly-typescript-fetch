import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFieldRuleRequestConditions,
  CreateFieldRuleRequestConditionsFromJSON,
  CreateFieldRuleRequestConditionsFromJSONTyped,
  CreateFieldRuleRequestConditionsToJSON,
} from './CreateFieldRuleRequestConditions.ts';
import {
  UpdateFieldRuleRequestActionsItem,
  UpdateFieldRuleRequestActionsItemFromJSON,
  UpdateFieldRuleRequestActionsItemFromJSONTyped,
  UpdateFieldRuleRequestActionsItemToJSON,
} from './UpdateFieldRuleRequestActionsItem.ts';

export interface UpdateFieldRuleRequest {
  name?: string;
  accountSlot?: number | null;
  position?: number;
  enabled?: boolean;
  target?: UpdateFieldRuleRequestTargetEnum;
  targetKey?: string | null;
  conditions?: CreateFieldRuleRequestConditions;
  actions?: Array<UpdateFieldRuleRequestActionsItem>;
  stopAfter?: boolean;
}

export enum UpdateFieldRuleRequestTargetEnum {
  Description = 'description',
  Title = 'title',
  Attribute = 'attribute',
  ItemSpecific = 'item_specific'
}

export function UpdateFieldRuleRequestFromJSON(json: any): UpdateFieldRuleRequest {
  return UpdateFieldRuleRequestFromJSONTyped(json, false);
}

export function UpdateFieldRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFieldRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'position': !exists(json, 'position') ? undefined : json['position'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'target': !exists(json, 'target') ? undefined : json['target'],
    'targetKey': !exists(json, 'targetKey') ? undefined : json['targetKey'],
    'conditions': !exists(json, 'conditions') ? undefined : CreateFieldRuleRequestConditionsFromJSON(json['conditions']),
    'actions': !exists(json, 'actions') ? undefined : ((json['actions'] as Array<any>).map(UpdateFieldRuleRequestActionsItemFromJSON)),
    'stopAfter': !exists(json, 'stopAfter') ? undefined : json['stopAfter'],
  };
}

export function UpdateFieldRuleRequestToJSON(value?: UpdateFieldRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'accountSlot': value.accountSlot,
    'position': value.position,
    'enabled': value.enabled,
    'target': value.target,
    'targetKey': value.targetKey,
    'conditions': CreateFieldRuleRequestConditionsToJSON(value.conditions),
    'actions': value.actions === undefined ? undefined : ((value.actions as Array<any>).map(UpdateFieldRuleRequestActionsItemToJSON)),
    'stopAfter': value.stopAfter,
  };
}

