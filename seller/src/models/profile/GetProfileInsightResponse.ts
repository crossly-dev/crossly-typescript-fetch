import { exists, mapValues } from '../../runtime.ts';
import {
  GetProfileInsightResponseData,
  GetProfileInsightResponseDataFromJSON,
  GetProfileInsightResponseDataFromJSONTyped,
  GetProfileInsightResponseDataToJSON,
} from './GetProfileInsightResponseData.ts';

export interface GetProfileInsightResponse {
  data: GetProfileInsightResponseData;
}

export function GetProfileInsightResponseFromJSON(json: any): GetProfileInsightResponse {
  return GetProfileInsightResponseFromJSONTyped(json, false);
}

export function GetProfileInsightResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileInsightResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetProfileInsightResponseDataFromJSON(json['data']),
  };
}

export function GetProfileInsightResponseToJSON(value?: GetProfileInsightResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetProfileInsightResponseDataToJSON(value.data),
  };
}

