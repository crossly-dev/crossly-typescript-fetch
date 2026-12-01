import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFieldRulePreviewResponseDataFields,
  CreateFieldRulePreviewResponseDataFieldsFromJSON,
  CreateFieldRulePreviewResponseDataFieldsFromJSONTyped,
  CreateFieldRulePreviewResponseDataFieldsToJSON,
} from './CreateFieldRulePreviewResponseDataFields.ts';
import {
  CreateFieldRulePreviewResponseDataTrace,
  CreateFieldRulePreviewResponseDataTraceFromJSON,
  CreateFieldRulePreviewResponseDataTraceFromJSONTyped,
  CreateFieldRulePreviewResponseDataTraceToJSON,
} from './CreateFieldRulePreviewResponseDataTrace.ts';

export interface CreateFieldRulePreviewResponseData {
  fields: CreateFieldRulePreviewResponseDataFields;
  /**
   * Field keys (see RuleTrace.field) a rule actually changed.
   */
  changed: Array<string>;
  /**
   * Field keys that were cut to the platform's length limit after the rules ran.
   */
  trimmed: Array<string>;
  trace: Array<CreateFieldRulePreviewResponseDataTrace>;
}

export function CreateFieldRulePreviewResponseDataFromJSON(json: any): CreateFieldRulePreviewResponseData {
  return CreateFieldRulePreviewResponseDataFromJSONTyped(json, false);
}

export function CreateFieldRulePreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fields': CreateFieldRulePreviewResponseDataFieldsFromJSON(json['fields']),
    'changed': json['changed'],
    'trimmed': json['trimmed'],
    'trace': ((json['trace'] as Array<any>).map(CreateFieldRulePreviewResponseDataTraceFromJSON)),
  };
}

export function CreateFieldRulePreviewResponseDataToJSON(value?: CreateFieldRulePreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fields': CreateFieldRulePreviewResponseDataFieldsToJSON(value.fields),
    'changed': value.changed,
    'trimmed': value.trimmed,
    'trace': ((value.trace as Array<any>).map(CreateFieldRulePreviewResponseDataTraceToJSON)),
  };
}

