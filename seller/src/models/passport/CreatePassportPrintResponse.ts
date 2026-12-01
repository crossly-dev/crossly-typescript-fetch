import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePassportPrintResponseData,
  CreatePassportPrintResponseDataFromJSON,
  CreatePassportPrintResponseDataFromJSONTyped,
  CreatePassportPrintResponseDataToJSON,
} from './CreatePassportPrintResponseData.ts';

export interface CreatePassportPrintResponse {
  data: CreatePassportPrintResponseData;
}

export function CreatePassportPrintResponseFromJSON(json: any): CreatePassportPrintResponse {
  return CreatePassportPrintResponseFromJSONTyped(json, false);
}

export function CreatePassportPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportPrintResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePassportPrintResponseDataFromJSON(json['data']),
  };
}

export function CreatePassportPrintResponseToJSON(value?: CreatePassportPrintResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePassportPrintResponseDataToJSON(value.data),
  };
}

