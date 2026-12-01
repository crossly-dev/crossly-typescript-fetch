import { exists, mapValues } from '../../runtime.ts';
import {
  GetEventAnalyticResponseData,
  GetEventAnalyticResponseDataFromJSON,
  GetEventAnalyticResponseDataFromJSONTyped,
  GetEventAnalyticResponseDataToJSON,
} from './GetEventAnalyticResponseData.ts';

export interface GetEventAnalyticResponse {
  data: GetEventAnalyticResponseData;
}

export function GetEventAnalyticResponseFromJSON(json: any): GetEventAnalyticResponse {
  return GetEventAnalyticResponseFromJSONTyped(json, false);
}

export function GetEventAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventAnalyticResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetEventAnalyticResponseDataFromJSON(json['data']),
  };
}

export function GetEventAnalyticResponseToJSON(value?: GetEventAnalyticResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetEventAnalyticResponseDataToJSON(value.data),
  };
}

