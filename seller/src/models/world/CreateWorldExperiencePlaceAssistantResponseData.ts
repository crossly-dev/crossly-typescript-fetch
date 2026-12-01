import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceAssistantResponseDataAllowance,
  CreateWorldExperiencePlaceAssistantResponseDataAllowanceFromJSON,
  CreateWorldExperiencePlaceAssistantResponseDataAllowanceFromJSONTyped,
  CreateWorldExperiencePlaceAssistantResponseDataAllowanceToJSON,
} from './CreateWorldExperiencePlaceAssistantResponseDataAllowance.ts';
import {
  CreateWorldExperiencePlaceAssistantResponseDataChangesItem,
  CreateWorldExperiencePlaceAssistantResponseDataChangesItemFromJSON,
  CreateWorldExperiencePlaceAssistantResponseDataChangesItemFromJSONTyped,
  CreateWorldExperiencePlaceAssistantResponseDataChangesItemToJSON,
} from './CreateWorldExperiencePlaceAssistantResponseDataChangesItem.ts';
import {
  CreateWorldExperiencePlaceAssistantResponseDataChecked,
  CreateWorldExperiencePlaceAssistantResponseDataCheckedFromJSON,
  CreateWorldExperiencePlaceAssistantResponseDataCheckedFromJSONTyped,
  CreateWorldExperiencePlaceAssistantResponseDataCheckedToJSON,
} from './CreateWorldExperiencePlaceAssistantResponseDataChecked.ts';

export interface CreateWorldExperiencePlaceAssistantResponseData {
  explanation: string;
  /**
   * Path-based changes as proposed (send the accepted ones back to apply).
   */
  changes: Array<CreateWorldExperiencePlaceAssistantResponseDataChangesItem>;
  checked: Array<CreateWorldExperiencePlaceAssistantResponseDataChecked>;
  /**
   * Changes the model returned that were malformed (dropped).
   */
  problems: Array<string>;
  applicable: boolean;
  lintErrors: number;
  model: string;
  /**
   * Whose key paid: Crossly's (counted against the plan) or the creator's own.
   */
  keySource: CreateWorldExperiencePlaceAssistantResponseDataKeySourceEnum;
  allowance?: CreateWorldExperiencePlaceAssistantResponseDataAllowance | null;
}

export enum CreateWorldExperiencePlaceAssistantResponseDataKeySourceEnum {
  Crossly = 'crossly',
  Own = 'own'
}

export function CreateWorldExperiencePlaceAssistantResponseDataFromJSON(json: any): CreateWorldExperiencePlaceAssistantResponseData {
  return CreateWorldExperiencePlaceAssistantResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'explanation': json['explanation'],
    'changes': ((json['changes'] as Array<any>).map(CreateWorldExperiencePlaceAssistantResponseDataChangesItemFromJSON)),
    'checked': ((json['checked'] as Array<any>).map(CreateWorldExperiencePlaceAssistantResponseDataCheckedFromJSON)),
    'problems': json['problems'],
    'applicable': json['applicable'],
    'lintErrors': json['lintErrors'],
    'model': json['model'],
    'keySource': json['keySource'],
    'allowance': !exists(json, 'allowance') ? undefined : CreateWorldExperiencePlaceAssistantResponseDataAllowanceFromJSON(json['allowance']),
  };
}

export function CreateWorldExperiencePlaceAssistantResponseDataToJSON(value?: CreateWorldExperiencePlaceAssistantResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'explanation': value.explanation,
    'changes': ((value.changes as Array<any>).map(CreateWorldExperiencePlaceAssistantResponseDataChangesItemToJSON)),
    'checked': ((value.checked as Array<any>).map(CreateWorldExperiencePlaceAssistantResponseDataCheckedToJSON)),
    'problems': value.problems,
    'applicable': value.applicable,
    'lintErrors': value.lintErrors,
    'model': value.model,
    'keySource': value.keySource,
    'allowance': CreateWorldExperiencePlaceAssistantResponseDataAllowanceToJSON(value.allowance),
  };
}

