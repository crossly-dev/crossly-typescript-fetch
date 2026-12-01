import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxSubjectStakeUnstakeResponseData,
  CreateCbxSubjectStakeUnstakeResponseDataFromJSON,
  CreateCbxSubjectStakeUnstakeResponseDataFromJSONTyped,
  CreateCbxSubjectStakeUnstakeResponseDataToJSON,
} from './CreateCbxSubjectStakeUnstakeResponseData.ts';

export interface CreateCbxSubjectStakeUnstakeResponse {
  data: CreateCbxSubjectStakeUnstakeResponseData;
}

export function CreateCbxSubjectStakeUnstakeResponseFromJSON(json: any): CreateCbxSubjectStakeUnstakeResponse {
  return CreateCbxSubjectStakeUnstakeResponseFromJSONTyped(json, false);
}

export function CreateCbxSubjectStakeUnstakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectStakeUnstakeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxSubjectStakeUnstakeResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxSubjectStakeUnstakeResponseToJSON(value?: CreateCbxSubjectStakeUnstakeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxSubjectStakeUnstakeResponseDataToJSON(value.data),
  };
}

