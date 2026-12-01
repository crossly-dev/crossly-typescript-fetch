import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetPlotQuoteResponseData,
  GetSpatialStreetPlotQuoteResponseDataFromJSON,
  GetSpatialStreetPlotQuoteResponseDataFromJSONTyped,
  GetSpatialStreetPlotQuoteResponseDataToJSON,
} from './GetSpatialStreetPlotQuoteResponseData.ts';

export interface GetSpatialStreetPlotQuoteResponse {
  data: GetSpatialStreetPlotQuoteResponseData;
}

export function GetSpatialStreetPlotQuoteResponseFromJSON(json: any): GetSpatialStreetPlotQuoteResponse {
  return GetSpatialStreetPlotQuoteResponseFromJSONTyped(json, false);
}

export function GetSpatialStreetPlotQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetPlotQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialStreetPlotQuoteResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialStreetPlotQuoteResponseToJSON(value?: GetSpatialStreetPlotQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialStreetPlotQuoteResponseDataToJSON(value.data),
  };
}

