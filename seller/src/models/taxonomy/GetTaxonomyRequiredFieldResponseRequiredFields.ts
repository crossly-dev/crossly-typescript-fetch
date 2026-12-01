import { exists, mapValues } from '../../runtime.ts';
export interface GetTaxonomyRequiredFieldResponseRequiredFields {
  dataType: GetTaxonomyRequiredFieldResponseRequiredFieldsDataTypeEnum;
  enumValues?: Array<string> | null;
  label: string;
  key: string;
  hint?: string | null;
  required: boolean;
  master: boolean;
  selectionOnly: boolean;
}

export enum GetTaxonomyRequiredFieldResponseRequiredFieldsDataTypeEnum {
  String = 'STRING',
  Number = 'NUMBER',
  Boolean = 'BOOLEAN'
}

export function GetTaxonomyRequiredFieldResponseRequiredFieldsFromJSON(json: any): GetTaxonomyRequiredFieldResponseRequiredFields {
  return GetTaxonomyRequiredFieldResponseRequiredFieldsFromJSONTyped(json, false);
}

export function GetTaxonomyRequiredFieldResponseRequiredFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyRequiredFieldResponseRequiredFields {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dataType': json['dataType'],
    'enumValues': !exists(json, 'enumValues') ? undefined : json['enumValues'],
    'label': json['label'],
    'key': json['key'],
    'hint': !exists(json, 'hint') ? undefined : json['hint'],
    'required': json['required'],
    'master': json['master'],
    'selectionOnly': json['selectionOnly'],
  };
}

export function GetTaxonomyRequiredFieldResponseRequiredFieldsToJSON(value?: GetTaxonomyRequiredFieldResponseRequiredFields | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dataType': value.dataType,
    'enumValues': value.enumValues,
    'label': value.label,
    'key': value.key,
    'hint': value.hint,
    'required': value.required,
    'master': value.master,
    'selectionOnly': value.selectionOnly,
  };
}

