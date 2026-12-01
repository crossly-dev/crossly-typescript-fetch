import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxSubjectResponseData,
  CreateCbxSubjectResponseDataFromJSON,
  CreateCbxSubjectResponseDataFromJSONTyped,
  CreateCbxSubjectResponseDataToJSON,
} from './CreateCbxSubjectResponseData.ts';

export interface CreateCbxSubjectResponse {
  data: CreateCbxSubjectResponseData;
}

export function CreateCbxSubjectResponseFromJSON(json: any): CreateCbxSubjectResponse {
  return CreateCbxSubjectResponseFromJSONTyped(json, false);
}

export function CreateCbxSubjectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxSubjectResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxSubjectResponseToJSON(value?: CreateCbxSubjectResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxSubjectResponseDataToJSON(value.data),
  };
}

