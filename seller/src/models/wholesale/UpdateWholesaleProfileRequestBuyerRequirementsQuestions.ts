import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWholesaleProfileRequestBuyerRequirementsQuestions {
  id: string;
  label: string;
  type: UpdateWholesaleProfileRequestBuyerRequirementsQuestionsTypeEnum;
  options?: Array<string>;
  required?: boolean;
}

export enum UpdateWholesaleProfileRequestBuyerRequirementsQuestionsTypeEnum {
  Number = 'number',
  Select = 'select',
  Text = 'text'
}

export function UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSON(json: any): UpdateWholesaleProfileRequestBuyerRequirementsQuestions {
  return UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSONTyped(json, false);
}

export function UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileRequestBuyerRequirementsQuestions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'type': json['type'],
    'options': !exists(json, 'options') ? undefined : json['options'],
    'required': !exists(json, 'required') ? undefined : json['required'],
  };
}

export function UpdateWholesaleProfileRequestBuyerRequirementsQuestionsToJSON(value?: UpdateWholesaleProfileRequestBuyerRequirementsQuestions | null): any {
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

