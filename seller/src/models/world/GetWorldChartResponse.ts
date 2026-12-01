import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldChartResponseData,
  GetWorldChartResponseDataFromJSON,
  GetWorldChartResponseDataFromJSONTyped,
  GetWorldChartResponseDataToJSON,
} from './GetWorldChartResponseData.ts';

export interface GetWorldChartResponse {
  data: GetWorldChartResponseData;
}

export function GetWorldChartResponseFromJSON(json: any): GetWorldChartResponse {
  return GetWorldChartResponseFromJSONTyped(json, false);
}

export function GetWorldChartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldChartResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldChartResponseDataFromJSON(json['data']),
  };
}

export function GetWorldChartResponseToJSON(value?: GetWorldChartResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldChartResponseDataToJSON(value.data),
  };
}

