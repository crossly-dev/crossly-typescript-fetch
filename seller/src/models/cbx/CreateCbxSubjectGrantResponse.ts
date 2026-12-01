import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxSubjectGrantResponseData,
  CreateCbxSubjectGrantResponseDataFromJSON,
  CreateCbxSubjectGrantResponseDataFromJSONTyped,
  CreateCbxSubjectGrantResponseDataToJSON,
} from './CreateCbxSubjectGrantResponseData.ts';

export interface CreateCbxSubjectGrantResponse {
  data: CreateCbxSubjectGrantResponseData;
}

export function CreateCbxSubjectGrantResponseFromJSON(json: any): CreateCbxSubjectGrantResponse {
  return CreateCbxSubjectGrantResponseFromJSONTyped(json, false);
}

export function CreateCbxSubjectGrantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectGrantResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxSubjectGrantResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxSubjectGrantResponseToJSON(value?: CreateCbxSubjectGrantResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxSubjectGrantResponseDataToJSON(value.data),
  };
}

