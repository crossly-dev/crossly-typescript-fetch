import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxSubjectStakeResponseData,
  GetCbxSubjectStakeResponseDataFromJSON,
  GetCbxSubjectStakeResponseDataFromJSONTyped,
  GetCbxSubjectStakeResponseDataToJSON,
} from './GetCbxSubjectStakeResponseData.ts';

export interface GetCbxSubjectStakeResponse {
  data: GetCbxSubjectStakeResponseData;
}

export function GetCbxSubjectStakeResponseFromJSON(json: any): GetCbxSubjectStakeResponse {
  return GetCbxSubjectStakeResponseFromJSONTyped(json, false);
}

export function GetCbxSubjectStakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectStakeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxSubjectStakeResponseDataFromJSON(json['data']),
  };
}

export function GetCbxSubjectStakeResponseToJSON(value?: GetCbxSubjectStakeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxSubjectStakeResponseDataToJSON(value.data),
  };
}

