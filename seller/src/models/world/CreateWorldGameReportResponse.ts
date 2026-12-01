import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGameReportResponseData,
  CreateWorldGameReportResponseDataFromJSON,
  CreateWorldGameReportResponseDataFromJSONTyped,
  CreateWorldGameReportResponseDataToJSON,
} from './CreateWorldGameReportResponseData.ts';

export interface CreateWorldGameReportResponse {
  data: CreateWorldGameReportResponseData;
}

export function CreateWorldGameReportResponseFromJSON(json: any): CreateWorldGameReportResponse {
  return CreateWorldGameReportResponseFromJSONTyped(json, false);
}

export function CreateWorldGameReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGameReportResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGameReportResponseToJSON(value?: CreateWorldGameReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGameReportResponseDataToJSON(value.data),
  };
}

