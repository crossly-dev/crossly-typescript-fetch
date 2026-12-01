import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryLabelPrintResponseData,
  CreateInventoryLabelPrintResponseDataFromJSON,
  CreateInventoryLabelPrintResponseDataFromJSONTyped,
  CreateInventoryLabelPrintResponseDataToJSON,
} from './CreateInventoryLabelPrintResponseData.ts';

export interface CreateInventoryLabelPrintResponse {
  data: CreateInventoryLabelPrintResponseData;
}

export function CreateInventoryLabelPrintResponseFromJSON(json: any): CreateInventoryLabelPrintResponse {
  return CreateInventoryLabelPrintResponseFromJSONTyped(json, false);
}

export function CreateInventoryLabelPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryLabelPrintResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateInventoryLabelPrintResponseDataFromJSON(json['data']),
  };
}

export function CreateInventoryLabelPrintResponseToJSON(value?: CreateInventoryLabelPrintResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateInventoryLabelPrintResponseDataToJSON(value.data),
  };
}

