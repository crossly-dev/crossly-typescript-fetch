import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldHomeAskResponseData,
  CreateWorldHomeAskResponseDataFromJSON,
  CreateWorldHomeAskResponseDataFromJSONTyped,
  CreateWorldHomeAskResponseDataToJSON,
} from './CreateWorldHomeAskResponseData.ts';

export interface CreateWorldHomeAskResponse {
  data: CreateWorldHomeAskResponseData;
}

export function CreateWorldHomeAskResponseFromJSON(json: any): CreateWorldHomeAskResponse {
  return CreateWorldHomeAskResponseFromJSONTyped(json, false);
}

export function CreateWorldHomeAskResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeAskResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldHomeAskResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldHomeAskResponseToJSON(value?: CreateWorldHomeAskResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldHomeAskResponseDataToJSON(value.data),
  };
}

