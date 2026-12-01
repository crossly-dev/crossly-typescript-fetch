import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldConventionAcceptResponseData,
  CreateWorldConventionAcceptResponseDataFromJSON,
  CreateWorldConventionAcceptResponseDataFromJSONTyped,
  CreateWorldConventionAcceptResponseDataToJSON,
} from './CreateWorldConventionAcceptResponseData.ts';

export interface CreateWorldConventionAcceptResponse {
  data: CreateWorldConventionAcceptResponseData;
}

export function CreateWorldConventionAcceptResponseFromJSON(json: any): CreateWorldConventionAcceptResponse {
  return CreateWorldConventionAcceptResponseFromJSONTyped(json, false);
}

export function CreateWorldConventionAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldConventionAcceptResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldConventionAcceptResponseToJSON(value?: CreateWorldConventionAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldConventionAcceptResponseDataToJSON(value.data),
  };
}

