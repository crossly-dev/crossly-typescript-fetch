import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticSegmentByKeyResponseData,
  GetAnalyticSegmentByKeyResponseDataFromJSON,
  GetAnalyticSegmentByKeyResponseDataFromJSONTyped,
  GetAnalyticSegmentByKeyResponseDataToJSON,
} from './GetAnalyticSegmentByKeyResponseData.ts';

export interface GetAnalyticSegmentByKeyResponse {
  data: GetAnalyticSegmentByKeyResponseData;
}

export function GetAnalyticSegmentByKeyResponseFromJSON(json: any): GetAnalyticSegmentByKeyResponse {
  return GetAnalyticSegmentByKeyResponseFromJSONTyped(json, false);
}

export function GetAnalyticSegmentByKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentByKeyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticSegmentByKeyResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticSegmentByKeyResponseToJSON(value?: GetAnalyticSegmentByKeyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticSegmentByKeyResponseDataToJSON(value.data),
  };
}

