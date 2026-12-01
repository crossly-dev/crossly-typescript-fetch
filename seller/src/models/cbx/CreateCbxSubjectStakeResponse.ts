import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxSubjectStakeResponseData,
  CreateCbxSubjectStakeResponseDataFromJSON,
  CreateCbxSubjectStakeResponseDataFromJSONTyped,
  CreateCbxSubjectStakeResponseDataToJSON,
} from './CreateCbxSubjectStakeResponseData.ts';

export interface CreateCbxSubjectStakeResponse {
  data: CreateCbxSubjectStakeResponseData;
}

export function CreateCbxSubjectStakeResponseFromJSON(json: any): CreateCbxSubjectStakeResponse {
  return CreateCbxSubjectStakeResponseFromJSONTyped(json, false);
}

export function CreateCbxSubjectStakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectStakeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxSubjectStakeResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxSubjectStakeResponseToJSON(value?: CreateCbxSubjectStakeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxSubjectStakeResponseDataToJSON(value.data),
  };
}

