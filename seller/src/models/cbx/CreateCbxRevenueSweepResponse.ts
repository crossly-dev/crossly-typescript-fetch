import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxRevenueSweepResponseData,
  CreateCbxRevenueSweepResponseDataFromJSON,
  CreateCbxRevenueSweepResponseDataFromJSONTyped,
  CreateCbxRevenueSweepResponseDataToJSON,
} from './CreateCbxRevenueSweepResponseData.ts';

export interface CreateCbxRevenueSweepResponse {
  data: CreateCbxRevenueSweepResponseData;
}

export function CreateCbxRevenueSweepResponseFromJSON(json: any): CreateCbxRevenueSweepResponse {
  return CreateCbxRevenueSweepResponseFromJSONTyped(json, false);
}

export function CreateCbxRevenueSweepResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRevenueSweepResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxRevenueSweepResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxRevenueSweepResponseToJSON(value?: CreateCbxRevenueSweepResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxRevenueSweepResponseDataToJSON(value.data),
  };
}

