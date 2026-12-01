import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxAccrualResponseData,
  CreateCbxAccrualResponseDataFromJSON,
  CreateCbxAccrualResponseDataFromJSONTyped,
  CreateCbxAccrualResponseDataToJSON,
} from './CreateCbxAccrualResponseData.ts';

export interface CreateCbxAccrualResponse {
  data: CreateCbxAccrualResponseData;
}

export function CreateCbxAccrualResponseFromJSON(json: any): CreateCbxAccrualResponse {
  return CreateCbxAccrualResponseFromJSONTyped(json, false);
}

export function CreateCbxAccrualResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxAccrualResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxAccrualResponseToJSON(value?: CreateCbxAccrualResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxAccrualResponseDataToJSON(value.data),
  };
}

