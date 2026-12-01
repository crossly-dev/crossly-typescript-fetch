import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePrintMailJobResponseData,
  CreatePrintMailJobResponseDataFromJSON,
  CreatePrintMailJobResponseDataFromJSONTyped,
  CreatePrintMailJobResponseDataToJSON,
} from './CreatePrintMailJobResponseData.ts';

export interface CreatePrintMailJobResponse {
  data: CreatePrintMailJobResponseData;
}

export function CreatePrintMailJobResponseFromJSON(json: any): CreatePrintMailJobResponse {
  return CreatePrintMailJobResponseFromJSONTyped(json, false);
}

export function CreatePrintMailJobResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePrintMailJobResponseDataFromJSON(json['data']),
  };
}

export function CreatePrintMailJobResponseToJSON(value?: CreatePrintMailJobResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePrintMailJobResponseDataToJSON(value.data),
  };
}

