import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgDeckResponseData,
  CreateTcgDeckResponseDataFromJSON,
  CreateTcgDeckResponseDataFromJSONTyped,
  CreateTcgDeckResponseDataToJSON,
} from './CreateTcgDeckResponseData.ts';

export interface CreateTcgDeckResponse {
  data: CreateTcgDeckResponseData;
}

export function CreateTcgDeckResponseFromJSON(json: any): CreateTcgDeckResponse {
  return CreateTcgDeckResponseFromJSONTyped(json, false);
}

export function CreateTcgDeckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgDeckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTcgDeckResponseDataFromJSON(json['data']),
  };
}

export function CreateTcgDeckResponseToJSON(value?: CreateTcgDeckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTcgDeckResponseDataToJSON(value.data),
  };
}

