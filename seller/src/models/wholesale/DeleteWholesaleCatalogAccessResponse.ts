import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWholesaleCatalogAccessResponseData,
  DeleteWholesaleCatalogAccessResponseDataFromJSON,
  DeleteWholesaleCatalogAccessResponseDataFromJSONTyped,
  DeleteWholesaleCatalogAccessResponseDataToJSON,
} from './DeleteWholesaleCatalogAccessResponseData.ts';

export interface DeleteWholesaleCatalogAccessResponse {
  data: DeleteWholesaleCatalogAccessResponseData;
}

export function DeleteWholesaleCatalogAccessResponseFromJSON(json: any): DeleteWholesaleCatalogAccessResponse {
  return DeleteWholesaleCatalogAccessResponseFromJSONTyped(json, false);
}

export function DeleteWholesaleCatalogAccessResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWholesaleCatalogAccessResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWholesaleCatalogAccessResponseDataFromJSON(json['data']),
  };
}

export function DeleteWholesaleCatalogAccessResponseToJSON(value?: DeleteWholesaleCatalogAccessResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWholesaleCatalogAccessResponseDataToJSON(value.data),
  };
}

