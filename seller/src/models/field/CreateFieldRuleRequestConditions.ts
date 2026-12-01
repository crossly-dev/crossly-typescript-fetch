import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFieldRuleRequestConditionsItems,
  CreateFieldRuleRequestConditionsItemsFromJSON,
  CreateFieldRuleRequestConditionsItemsFromJSONTyped,
  CreateFieldRuleRequestConditionsItemsToJSON,
} from './CreateFieldRuleRequestConditionsItems.ts';

export interface CreateFieldRuleRequestConditions {
  match?: CreateFieldRuleRequestConditionsMatchEnum;
  items?: Array<CreateFieldRuleRequestConditionsItems>;
}

export enum CreateFieldRuleRequestConditionsMatchEnum {
  All = 'all',
  Any = 'any'
}

export function CreateFieldRuleRequestConditionsFromJSON(json: any): CreateFieldRuleRequestConditions {
  return CreateFieldRuleRequestConditionsFromJSONTyped(json, false);
}

export function CreateFieldRuleRequestConditionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleRequestConditions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'match': !exists(json, 'match') ? undefined : json['match'],
    'items': !exists(json, 'items') ? undefined : ((json['items'] as Array<any>).map(CreateFieldRuleRequestConditionsItemsFromJSON)),
  };
}

export function CreateFieldRuleRequestConditionsToJSON(value?: CreateFieldRuleRequestConditions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'match': value.match,
    'items': value.items === undefined ? undefined : ((value.items as Array<any>).map(CreateFieldRuleRequestConditionsItemsToJSON)),
  };
}

