import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPropertyPlotResponseData,
  GetWorldPropertyPlotResponseDataFromJSON,
  GetWorldPropertyPlotResponseDataFromJSONTyped,
  GetWorldPropertyPlotResponseDataToJSON,
} from './GetWorldPropertyPlotResponseData.ts';

export interface GetWorldPropertyPlotResponse {
  data: GetWorldPropertyPlotResponseData;
}

export function GetWorldPropertyPlotResponseFromJSON(json: any): GetWorldPropertyPlotResponse {
  return GetWorldPropertyPlotResponseFromJSONTyped(json, false);
}

export function GetWorldPropertyPlotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyPlotResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPropertyPlotResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPropertyPlotResponseToJSON(value?: GetWorldPropertyPlotResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPropertyPlotResponseDataToJSON(value.data),
  };
}

