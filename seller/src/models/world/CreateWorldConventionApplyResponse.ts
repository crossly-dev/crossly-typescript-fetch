import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldConventionApplyResponseData,
  CreateWorldConventionApplyResponseDataFromJSON,
  CreateWorldConventionApplyResponseDataFromJSONTyped,
  CreateWorldConventionApplyResponseDataToJSON,
} from './CreateWorldConventionApplyResponseData.ts';

export interface CreateWorldConventionApplyResponse {
  data: CreateWorldConventionApplyResponseData;
}

export function CreateWorldConventionApplyResponseFromJSON(json: any): CreateWorldConventionApplyResponse {
  return CreateWorldConventionApplyResponseFromJSONTyped(json, false);
}

export function CreateWorldConventionApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldConventionApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldConventionApplyResponseToJSON(value?: CreateWorldConventionApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldConventionApplyResponseDataToJSON(value.data),
  };
}

