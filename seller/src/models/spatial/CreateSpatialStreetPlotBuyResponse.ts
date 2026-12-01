import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialStreetPlotBuyResponseData,
  CreateSpatialStreetPlotBuyResponseDataFromJSON,
  CreateSpatialStreetPlotBuyResponseDataFromJSONTyped,
  CreateSpatialStreetPlotBuyResponseDataToJSON,
} from './CreateSpatialStreetPlotBuyResponseData.ts';

export interface CreateSpatialStreetPlotBuyResponse {
  data: CreateSpatialStreetPlotBuyResponseData;
}

export function CreateSpatialStreetPlotBuyResponseFromJSON(json: any): CreateSpatialStreetPlotBuyResponse {
  return CreateSpatialStreetPlotBuyResponseFromJSONTyped(json, false);
}

export function CreateSpatialStreetPlotBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetPlotBuyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialStreetPlotBuyResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialStreetPlotBuyResponseToJSON(value?: CreateSpatialStreetPlotBuyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialStreetPlotBuyResponseDataToJSON(value.data),
  };
}

