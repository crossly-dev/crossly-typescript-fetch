import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticCompareResponseData,
  GetAnalyticCompareResponseDataFromJSON,
  GetAnalyticCompareResponseDataFromJSONTyped,
  GetAnalyticCompareResponseDataToJSON,
} from './GetAnalyticCompareResponseData.ts';

export interface GetAnalyticCompareResponse {
  data: GetAnalyticCompareResponseData;
}

export function GetAnalyticCompareResponseFromJSON(json: any): GetAnalyticCompareResponse {
  return GetAnalyticCompareResponseFromJSONTyped(json, false);
}

export function GetAnalyticCompareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticCompareResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticCompareResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticCompareResponseToJSON(value?: GetAnalyticCompareResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticCompareResponseDataToJSON(value.data),
  };
}

