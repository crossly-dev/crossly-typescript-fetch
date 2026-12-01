import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDeveloperAppClientVersionResponseData,
  CreateDeveloperAppClientVersionResponseDataFromJSON,
  CreateDeveloperAppClientVersionResponseDataFromJSONTyped,
  CreateDeveloperAppClientVersionResponseDataToJSON,
} from './CreateDeveloperAppClientVersionResponseData.ts';

export interface CreateDeveloperAppClientVersionResponse {
  data: CreateDeveloperAppClientVersionResponseData;
}

export function CreateDeveloperAppClientVersionResponseFromJSON(json: any): CreateDeveloperAppClientVersionResponse {
  return CreateDeveloperAppClientVersionResponseFromJSONTyped(json, false);
}

export function CreateDeveloperAppClientVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppClientVersionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDeveloperAppClientVersionResponseDataFromJSON(json['data']),
  };
}

export function CreateDeveloperAppClientVersionResponseToJSON(value?: CreateDeveloperAppClientVersionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDeveloperAppClientVersionResponseDataToJSON(value.data),
  };
}

