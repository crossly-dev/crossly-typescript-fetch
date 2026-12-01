import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldJobAppraisalAnswerRequest {
  valueCents: number;
  note?: string | null;
}

export function CreateWorldJobAppraisalAnswerRequestFromJSON(json: any): CreateWorldJobAppraisalAnswerRequest {
  return CreateWorldJobAppraisalAnswerRequestFromJSONTyped(json, false);
}

export function CreateWorldJobAppraisalAnswerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldJobAppraisalAnswerRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'valueCents': json['valueCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateWorldJobAppraisalAnswerRequestToJSON(value?: CreateWorldJobAppraisalAnswerRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'valueCents': value.valueCents,
    'note': value.note,
  };
}

