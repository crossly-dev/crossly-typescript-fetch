import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleCatalogResponseData,
  CreateWholesaleCatalogResponseDataFromJSON,
  CreateWholesaleCatalogResponseDataFromJSONTyped,
  CreateWholesaleCatalogResponseDataToJSON,
} from './CreateWholesaleCatalogResponseData.ts';

export interface CreateWholesaleCatalogResponse {
  data: CreateWholesaleCatalogResponseData;
}

export function CreateWholesaleCatalogResponseFromJSON(json: any): CreateWholesaleCatalogResponse {
  return CreateWholesaleCatalogResponseFromJSONTyped(json, false);
}

export function CreateWholesaleCatalogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleCatalogResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleCatalogResponseToJSON(value?: CreateWholesaleCatalogResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleCatalogResponseDataToJSON(value.data),
  };
}

