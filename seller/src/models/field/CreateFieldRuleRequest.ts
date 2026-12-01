import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFieldRuleRequestActionsItem,
  CreateFieldRuleRequestActionsItemFromJSON,
  CreateFieldRuleRequestActionsItemFromJSONTyped,
  CreateFieldRuleRequestActionsItemToJSON,
} from './CreateFieldRuleRequestActionsItem.ts';
import {
  CreateFieldRuleRequestConditions,
  CreateFieldRuleRequestConditionsFromJSON,
  CreateFieldRuleRequestConditionsFromJSONTyped,
  CreateFieldRuleRequestConditionsToJSON,
} from './CreateFieldRuleRequestConditions.ts';

export interface CreateFieldRuleRequest {
  name: string;
  platform: string;
  target: CreateFieldRuleRequestTargetEnum;
  actions: Array<CreateFieldRuleRequestActionsItem>;
  accountSlot?: number | null;
  position?: number;
  enabled?: boolean;
  targetKey?: string | null;
  conditions?: CreateFieldRuleRequestConditions;
  stopAfter?: boolean;
}

export enum CreateFieldRuleRequestTargetEnum {
  Description = 'description',
  Title = 'title',
  Attribute = 'attribute',
  ItemSpecific = 'item_specific'
}

export function CreateFieldRuleRequestFromJSON(json: any): CreateFieldRuleRequest {
  return CreateFieldRuleRequestFromJSONTyped(json, false);
}

export function CreateFieldRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'platform': json['platform'],
    'target': json['target'],
    'actions': ((json['actions'] as Array<any>).map(CreateFieldRuleRequestActionsItemFromJSON)),
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'position': !exists(json, 'position') ? undefined : json['position'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'targetKey': !exists(json, 'targetKey') ? undefined : json['targetKey'],
    'conditions': !exists(json, 'conditions') ? undefined : CreateFieldRuleRequestConditionsFromJSON(json['conditions']),
    'stopAfter': !exists(json, 'stopAfter') ? undefined : json['stopAfter'],
  };
}

export function CreateFieldRuleRequestToJSON(value?: CreateFieldRuleRequest | null): any {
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
    'actions': ((value.actions as Array<any>).map(CreateFieldRuleRequestActionsItemToJSON)),
    'accountSlot': value.accountSlot,
    'position': value.position,
    'enabled': value.enabled,
    'targetKey': value.targetKey,
    'conditions': CreateFieldRuleRequestConditionsToJSON(value.conditions),
    'stopAfter': value.stopAfter,
  };
}

