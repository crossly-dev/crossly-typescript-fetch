import { exists, mapValues } from '../../runtime.ts';
import {
  GetPrintMailEstimateResponseData,
  GetPrintMailEstimateResponseDataFromJSON,
  GetPrintMailEstimateResponseDataFromJSONTyped,
  GetPrintMailEstimateResponseDataToJSON,
} from './GetPrintMailEstimateResponseData.ts';

export interface GetPrintMailEstimateResponse {
  data: GetPrintMailEstimateResponseData;
}

export function GetPrintMailEstimateResponseFromJSON(json: any): GetPrintMailEstimateResponse {
  return GetPrintMailEstimateResponseFromJSONTyped(json, false);
}

export function GetPrintMailEstimateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPrintMailEstimateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPrintMailEstimateResponseDataFromJSON(json['data']),
  };
}

export function GetPrintMailEstimateResponseToJSON(value?: GetPrintMailEstimateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPrintMailEstimateResponseDataToJSON(value.data),
  };
}

