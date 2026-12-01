import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleRequestDecideResponseData,
  CreateWholesaleRequestDecideResponseDataFromJSON,
  CreateWholesaleRequestDecideResponseDataFromJSONTyped,
  CreateWholesaleRequestDecideResponseDataToJSON,
} from './CreateWholesaleRequestDecideResponseData.ts';

export interface CreateWholesaleRequestDecideResponse {
  data: CreateWholesaleRequestDecideResponseData;
}

export function CreateWholesaleRequestDecideResponseFromJSON(json: any): CreateWholesaleRequestDecideResponse {
  return CreateWholesaleRequestDecideResponseFromJSONTyped(json, false);
}

export function CreateWholesaleRequestDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleRequestDecideResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleRequestDecideResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleRequestDecideResponseToJSON(value?: CreateWholesaleRequestDecideResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleRequestDecideResponseDataToJSON(value.data),
  };
}

