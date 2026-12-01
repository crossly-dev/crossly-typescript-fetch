import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldMarketPlotRentResponseData,
  CreateWorldMarketPlotRentResponseDataFromJSON,
  CreateWorldMarketPlotRentResponseDataFromJSONTyped,
  CreateWorldMarketPlotRentResponseDataToJSON,
} from './CreateWorldMarketPlotRentResponseData.ts';

export interface CreateWorldMarketPlotRentResponse {
  data: CreateWorldMarketPlotRentResponseData;
}

export function CreateWorldMarketPlotRentResponseFromJSON(json: any): CreateWorldMarketPlotRentResponse {
  return CreateWorldMarketPlotRentResponseFromJSONTyped(json, false);
}

export function CreateWorldMarketPlotRentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketPlotRentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldMarketPlotRentResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldMarketPlotRentResponseToJSON(value?: CreateWorldMarketPlotRentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldMarketPlotRentResponseDataToJSON(value.data),
  };
}

