import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldReportResponseData,
  CreateWorldReportResponseDataFromJSON,
  CreateWorldReportResponseDataFromJSONTyped,
  CreateWorldReportResponseDataToJSON,
} from './CreateWorldReportResponseData.ts';

export interface CreateWorldReportResponse {
  data: CreateWorldReportResponseData;
}

export function CreateWorldReportResponseFromJSON(json: any): CreateWorldReportResponse {
  return CreateWorldReportResponseFromJSONTyped(json, false);
}

export function CreateWorldReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldReportResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldReportResponseToJSON(value?: CreateWorldReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldReportResponseDataToJSON(value.data),
  };
}

