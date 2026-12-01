import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryUnitLookupResponseData,
  CreateInventoryUnitLookupResponseDataFromJSON,
  CreateInventoryUnitLookupResponseDataFromJSONTyped,
  CreateInventoryUnitLookupResponseDataToJSON,
} from './CreateInventoryUnitLookupResponseData.ts';

export interface CreateInventoryUnitLookupResponse {
  data: CreateInventoryUnitLookupResponseData;
}

export function CreateInventoryUnitLookupResponseFromJSON(json: any): CreateInventoryUnitLookupResponse {
  return CreateInventoryUnitLookupResponseFromJSONTyped(json, false);
}

export function CreateInventoryUnitLookupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryUnitLookupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateInventoryUnitLookupResponseDataFromJSON(json['data']),
  };
}

export function CreateInventoryUnitLookupResponseToJSON(value?: CreateInventoryUnitLookupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateInventoryUnitLookupResponseDataToJSON(value.data),
  };
}

