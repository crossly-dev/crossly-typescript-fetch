import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAdOffsiteResumeResponseData,
  CreateAdOffsiteResumeResponseDataFromJSON,
  CreateAdOffsiteResumeResponseDataFromJSONTyped,
  CreateAdOffsiteResumeResponseDataToJSON,
} from './CreateAdOffsiteResumeResponseData.ts';

export interface CreateAdOffsiteResumeResponse {
  data: CreateAdOffsiteResumeResponseData;
}

export function CreateAdOffsiteResumeResponseFromJSON(json: any): CreateAdOffsiteResumeResponse {
  return CreateAdOffsiteResumeResponseFromJSONTyped(json, false);
}

export function CreateAdOffsiteResumeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAdOffsiteResumeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateAdOffsiteResumeResponseDataFromJSON(json['data']),
  };
}

export function CreateAdOffsiteResumeResponseToJSON(value?: CreateAdOffsiteResumeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateAdOffsiteResumeResponseDataToJSON(value.data),
  };
}

