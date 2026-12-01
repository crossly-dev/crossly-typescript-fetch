import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldJobAppraisalAnswerResponseData {
  id: string;
  valueCents: number;
}

export function CreateWorldJobAppraisalAnswerResponseDataFromJSON(json: any): CreateWorldJobAppraisalAnswerResponseData {
  return CreateWorldJobAppraisalAnswerResponseDataFromJSONTyped(json, false);
}

export function CreateWorldJobAppraisalAnswerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldJobAppraisalAnswerResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'valueCents': json['valueCents'],
  };
}

export function CreateWorldJobAppraisalAnswerResponseDataToJSON(value?: CreateWorldJobAppraisalAnswerResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'valueCents': value.valueCents,
  };
}

