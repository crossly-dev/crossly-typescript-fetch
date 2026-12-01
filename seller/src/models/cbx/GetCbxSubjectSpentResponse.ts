import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxSubjectSpentResponseData,
  GetCbxSubjectSpentResponseDataFromJSON,
  GetCbxSubjectSpentResponseDataFromJSONTyped,
  GetCbxSubjectSpentResponseDataToJSON,
} from './GetCbxSubjectSpentResponseData.ts';

export interface GetCbxSubjectSpentResponse {
  data: GetCbxSubjectSpentResponseData;
}

export function GetCbxSubjectSpentResponseFromJSON(json: any): GetCbxSubjectSpentResponse {
  return GetCbxSubjectSpentResponseFromJSONTyped(json, false);
}

export function GetCbxSubjectSpentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectSpentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxSubjectSpentResponseDataFromJSON(json['data']),
  };
}

export function GetCbxSubjectSpentResponseToJSON(value?: GetCbxSubjectSpentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxSubjectSpentResponseDataToJSON(value.data),
  };
}

