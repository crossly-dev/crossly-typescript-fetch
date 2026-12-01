import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgPackOpenResponseData,
  CreateTcgPackOpenResponseDataFromJSON,
  CreateTcgPackOpenResponseDataFromJSONTyped,
  CreateTcgPackOpenResponseDataToJSON,
} from './CreateTcgPackOpenResponseData.ts';

export interface CreateTcgPackOpenResponse {
  data: CreateTcgPackOpenResponseData;
}

export function CreateTcgPackOpenResponseFromJSON(json: any): CreateTcgPackOpenResponse {
  return CreateTcgPackOpenResponseFromJSONTyped(json, false);
}

export function CreateTcgPackOpenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgPackOpenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTcgPackOpenResponseDataFromJSON(json['data']),
  };
}

export function CreateTcgPackOpenResponseToJSON(value?: CreateTcgPackOpenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTcgPackOpenResponseDataToJSON(value.data),
  };
}

