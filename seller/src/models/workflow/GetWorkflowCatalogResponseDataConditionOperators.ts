import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItem,
  GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItemFromJSON,
  GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItemFromJSONTyped,
  GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItemToJSON,
} from './GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItem.ts';

export interface GetWorkflowCatalogResponseDataConditionOperators {
  op: GetWorkflowCatalogResponseDataConditionOperatorsOpEnum;
  label: string;
  /**
   * Value kinds the operator applies to, for the builder's operator menu.
   */
  appliesTo: Array<GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItem>;
}

export enum GetWorkflowCatalogResponseDataConditionOperatorsOpEnum {
  In = 'in',
  Matches = 'matches',
  Before = 'before',
  Eq = 'eq',
  Neq = 'neq',
  Gt = 'gt',
  Gte = 'gte',
  Lt = 'lt',
  Lte = 'lte',
  Exists = 'exists',
  Between = 'between',
  Contains = 'contains',
  NotContains = 'not_contains',
  StartsWith = 'starts_with',
  EndsWith = 'ends_with',
  NotIn = 'not_in',
  NotExists = 'not_exists',
  IsEmpty = 'is_empty',
  NotEmpty = 'not_empty',
  IsTrue = 'is_true',
  IsFalse = 'is_false',
  After = 'after',
  WithinLast = 'within_last',
  OlderThan = 'older_than'
}

export function GetWorkflowCatalogResponseDataConditionOperatorsFromJSON(json: any): GetWorkflowCatalogResponseDataConditionOperators {
  return GetWorkflowCatalogResponseDataConditionOperatorsFromJSONTyped(json, false);
}

export function GetWorkflowCatalogResponseDataConditionOperatorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowCatalogResponseDataConditionOperators {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'op': json['op'],
    'label': json['label'],
    'appliesTo': ((json['appliesTo'] as Array<any>).map(GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItemFromJSON)),
  };
}

export function GetWorkflowCatalogResponseDataConditionOperatorsToJSON(value?: GetWorkflowCatalogResponseDataConditionOperators | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'op': value.op,
    'label': value.label,
    'appliesTo': ((value.appliesTo as Array<any>).map(GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItemToJSON)),
  };
}

