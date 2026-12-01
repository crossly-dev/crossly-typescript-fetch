import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDeveloperAppConformanceRunAbortResponseData,
  CreateDeveloperAppConformanceRunAbortResponseDataFromJSON,
  CreateDeveloperAppConformanceRunAbortResponseDataFromJSONTyped,
  CreateDeveloperAppConformanceRunAbortResponseDataToJSON,
} from './CreateDeveloperAppConformanceRunAbortResponseData.ts';

export interface CreateDeveloperAppConformanceRunAbortResponse {
  data: CreateDeveloperAppConformanceRunAbortResponseData;
}

export function CreateDeveloperAppConformanceRunAbortResponseFromJSON(json: any): CreateDeveloperAppConformanceRunAbortResponse {
  return CreateDeveloperAppConformanceRunAbortResponseFromJSONTyped(json, false);
}

export function CreateDeveloperAppConformanceRunAbortResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppConformanceRunAbortResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDeveloperAppConformanceRunAbortResponseDataFromJSON(json['data']),
  };
}

export function CreateDeveloperAppConformanceRunAbortResponseToJSON(value?: CreateDeveloperAppConformanceRunAbortResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDeveloperAppConformanceRunAbortResponseDataToJSON(value.data),
  };
}

