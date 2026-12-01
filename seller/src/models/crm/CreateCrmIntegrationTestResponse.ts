import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCrmIntegrationTestResponseData,
  CreateCrmIntegrationTestResponseDataFromJSON,
  CreateCrmIntegrationTestResponseDataFromJSONTyped,
  CreateCrmIntegrationTestResponseDataToJSON,
} from './CreateCrmIntegrationTestResponseData.ts';

export interface CreateCrmIntegrationTestResponse {
  data: CreateCrmIntegrationTestResponseData;
}

export function CreateCrmIntegrationTestResponseFromJSON(json: any): CreateCrmIntegrationTestResponse {
  return CreateCrmIntegrationTestResponseFromJSONTyped(json, false);
}

export function CreateCrmIntegrationTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCrmIntegrationTestResponseDataFromJSON(json['data']),
  };
}

export function CreateCrmIntegrationTestResponseToJSON(value?: CreateCrmIntegrationTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCrmIntegrationTestResponseDataToJSON(value.data),
  };
}

