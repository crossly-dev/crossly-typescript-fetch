import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleTierBulkResponseData,
  CreateWholesaleTierBulkResponseDataFromJSON,
  CreateWholesaleTierBulkResponseDataFromJSONTyped,
  CreateWholesaleTierBulkResponseDataToJSON,
} from './CreateWholesaleTierBulkResponseData.ts';

export interface CreateWholesaleTierBulkResponse {
  data: CreateWholesaleTierBulkResponseData;
}

export function CreateWholesaleTierBulkResponseFromJSON(json: any): CreateWholesaleTierBulkResponse {
  return CreateWholesaleTierBulkResponseFromJSONTyped(json, false);
}

export function CreateWholesaleTierBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleTierBulkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleTierBulkResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleTierBulkResponseToJSON(value?: CreateWholesaleTierBulkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleTierBulkResponseDataToJSON(value.data),
  };
}

