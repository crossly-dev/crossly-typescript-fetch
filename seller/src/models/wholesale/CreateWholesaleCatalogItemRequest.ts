import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleCatalogItemRequestItems,
  CreateWholesaleCatalogItemRequestItemsFromJSON,
  CreateWholesaleCatalogItemRequestItemsFromJSONTyped,
  CreateWholesaleCatalogItemRequestItemsToJSON,
} from './CreateWholesaleCatalogItemRequestItems.ts';

export interface CreateWholesaleCatalogItemRequest {
  items: Array<CreateWholesaleCatalogItemRequestItems>;
}

export function CreateWholesaleCatalogItemRequestFromJSON(json: any): CreateWholesaleCatalogItemRequest {
  return CreateWholesaleCatalogItemRequestFromJSONTyped(json, false);
}

export function CreateWholesaleCatalogItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogItemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(CreateWholesaleCatalogItemRequestItemsFromJSON)),
  };
}

export function CreateWholesaleCatalogItemRequestToJSON(value?: CreateWholesaleCatalogItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(CreateWholesaleCatalogItemRequestItemsToJSON)),
  };
}

