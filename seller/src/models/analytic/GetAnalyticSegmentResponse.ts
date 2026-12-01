import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticSegmentResponseData,
  GetAnalyticSegmentResponseDataFromJSON,
  GetAnalyticSegmentResponseDataFromJSONTyped,
  GetAnalyticSegmentResponseDataToJSON,
} from './GetAnalyticSegmentResponseData.ts';

export interface GetAnalyticSegmentResponse {
  data: GetAnalyticSegmentResponseData;
}

export function GetAnalyticSegmentResponseFromJSON(json: any): GetAnalyticSegmentResponse {
  return GetAnalyticSegmentResponseFromJSONTyped(json, false);
}

export function GetAnalyticSegmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticSegmentResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticSegmentResponseToJSON(value?: GetAnalyticSegmentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticSegmentResponseDataToJSON(value.data),
  };
}

