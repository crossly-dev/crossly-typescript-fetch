import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleCatalogAccessResendResponseData,
  CreateWholesaleCatalogAccessResendResponseDataFromJSON,
  CreateWholesaleCatalogAccessResendResponseDataFromJSONTyped,
  CreateWholesaleCatalogAccessResendResponseDataToJSON,
} from './CreateWholesaleCatalogAccessResendResponseData.ts';

export interface CreateWholesaleCatalogAccessResendResponse {
  data: CreateWholesaleCatalogAccessResendResponseData;
}

export function CreateWholesaleCatalogAccessResendResponseFromJSON(json: any): CreateWholesaleCatalogAccessResendResponse {
  return CreateWholesaleCatalogAccessResendResponseFromJSONTyped(json, false);
}

export function CreateWholesaleCatalogAccessResendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogAccessResendResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleCatalogAccessResendResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleCatalogAccessResendResponseToJSON(value?: CreateWholesaleCatalogAccessResendResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleCatalogAccessResendResponseDataToJSON(value.data),
  };
}

