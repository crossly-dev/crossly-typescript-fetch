import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestions {
  id: string;
  label: string;
  type: GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsTypeEnum;
  options?: Array<string> | null;
  required: boolean;
}

export enum GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsTypeEnum {
  Number = 'number',
  Select = 'select',
  Text = 'text'
}

export function GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsFromJSON(json: any): GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestions {
  return GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'type': json['type'],
    'options': !exists(json, 'options') ? undefined : json['options'],
    'required': json['required'],
  };
}

export function GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsToJSON(value?: GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'type': value.type,
    'options': value.options,
    'required': value.required,
  };
}

