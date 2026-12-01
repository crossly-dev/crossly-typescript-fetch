import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVideoRequestAnswerResponseData,
  CreateVideoRequestAnswerResponseDataFromJSON,
  CreateVideoRequestAnswerResponseDataFromJSONTyped,
  CreateVideoRequestAnswerResponseDataToJSON,
} from './CreateVideoRequestAnswerResponseData.ts';

export interface CreateVideoRequestAnswerResponse {
  data: CreateVideoRequestAnswerResponseData;
}

export function CreateVideoRequestAnswerResponseFromJSON(json: any): CreateVideoRequestAnswerResponse {
  return CreateVideoRequestAnswerResponseFromJSONTyped(json, false);
}

export function CreateVideoRequestAnswerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestAnswerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateVideoRequestAnswerResponseDataFromJSON(json['data']),
  };
}

export function CreateVideoRequestAnswerResponseToJSON(value?: CreateVideoRequestAnswerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateVideoRequestAnswerResponseDataToJSON(value.data),
  };
}

