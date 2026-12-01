import { exists, mapValues } from '../../runtime.ts';
import {
  CreateConnectionStoreCopyResponseData,
  CreateConnectionStoreCopyResponseDataFromJSON,
  CreateConnectionStoreCopyResponseDataFromJSONTyped,
  CreateConnectionStoreCopyResponseDataToJSON,
} from './CreateConnectionStoreCopyResponseData.ts';

export interface CreateConnectionStoreCopyResponse {
  data: CreateConnectionStoreCopyResponseData;
}

export function CreateConnectionStoreCopyResponseFromJSON(json: any): CreateConnectionStoreCopyResponse {
  return CreateConnectionStoreCopyResponseFromJSONTyped(json, false);
}

export function CreateConnectionStoreCopyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreCopyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateConnectionStoreCopyResponseDataFromJSON(json['data']),
  };
}

export function CreateConnectionStoreCopyResponseToJSON(value?: CreateConnectionStoreCopyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateConnectionStoreCopyResponseDataToJSON(value.data),
  };
}

