import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldJobAppraisalAnswerResponseData,
  CreateWorldJobAppraisalAnswerResponseDataFromJSON,
  CreateWorldJobAppraisalAnswerResponseDataFromJSONTyped,
  CreateWorldJobAppraisalAnswerResponseDataToJSON,
} from './CreateWorldJobAppraisalAnswerResponseData.ts';

export interface CreateWorldJobAppraisalAnswerResponse {
  data: CreateWorldJobAppraisalAnswerResponseData;
}

export function CreateWorldJobAppraisalAnswerResponseFromJSON(json: any): CreateWorldJobAppraisalAnswerResponse {
  return CreateWorldJobAppraisalAnswerResponseFromJSONTyped(json, false);
}

export function CreateWorldJobAppraisalAnswerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldJobAppraisalAnswerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldJobAppraisalAnswerResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldJobAppraisalAnswerResponseToJSON(value?: CreateWorldJobAppraisalAnswerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldJobAppraisalAnswerResponseDataToJSON(value.data),
  };
}

