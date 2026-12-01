import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryMoveResponseData,
  CreateInventoryMoveResponseDataFromJSON,
  CreateInventoryMoveResponseDataFromJSONTyped,
  CreateInventoryMoveResponseDataToJSON,
} from './CreateInventoryMoveResponseData.ts';

export interface CreateInventoryMoveResponse {
  data: CreateInventoryMoveResponseData;
}

export function CreateInventoryMoveResponseFromJSON(json: any): CreateInventoryMoveResponse {
  return CreateInventoryMoveResponseFromJSONTyped(json, false);
}

export function CreateInventoryMoveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryMoveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateInventoryMoveResponseDataFromJSON(json['data']),
  };
}

export function CreateInventoryMoveResponseToJSON(value?: CreateInventoryMoveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateInventoryMoveResponseDataToJSON(value.data),
  };
}

