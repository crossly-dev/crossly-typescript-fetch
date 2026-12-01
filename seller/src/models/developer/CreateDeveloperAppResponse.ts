import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDeveloperAppResponseData,
  CreateDeveloperAppResponseDataFromJSON,
  CreateDeveloperAppResponseDataFromJSONTyped,
  CreateDeveloperAppResponseDataToJSON,
} from './CreateDeveloperAppResponseData.ts';

export interface CreateDeveloperAppResponse {
  data: CreateDeveloperAppResponseData;
}

export function CreateDeveloperAppResponseFromJSON(json: any): CreateDeveloperAppResponse {
  return CreateDeveloperAppResponseFromJSONTyped(json, false);
}

export function CreateDeveloperAppResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDeveloperAppResponseDataFromJSON(json['data']),
  };
}

export function CreateDeveloperAppResponseToJSON(value?: CreateDeveloperAppResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDeveloperAppResponseDataToJSON(value.data),
  };
}

