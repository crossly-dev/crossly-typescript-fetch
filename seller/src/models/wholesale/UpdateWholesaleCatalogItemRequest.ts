import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWholesaleCatalogItemRequestItems,
  UpdateWholesaleCatalogItemRequestItemsFromJSON,
  UpdateWholesaleCatalogItemRequestItemsFromJSONTyped,
  UpdateWholesaleCatalogItemRequestItemsToJSON,
} from './UpdateWholesaleCatalogItemRequestItems.ts';
import {
  UpdateWholesaleCatalogItemRequestSet,
  UpdateWholesaleCatalogItemRequestSetFromJSON,
  UpdateWholesaleCatalogItemRequestSetFromJSONTyped,
  UpdateWholesaleCatalogItemRequestSetToJSON,
} from './UpdateWholesaleCatalogItemRequestSet.ts';

export interface UpdateWholesaleCatalogItemRequest {
  items?: Array<UpdateWholesaleCatalogItemRequestItems>;
  platformListingIds?: Array<string>;
  set?: UpdateWholesaleCatalogItemRequestSet;
}

export function UpdateWholesaleCatalogItemRequestFromJSON(json: any): UpdateWholesaleCatalogItemRequest {
  return UpdateWholesaleCatalogItemRequestFromJSONTyped(json, false);
}

export function UpdateWholesaleCatalogItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': !exists(json, 'items') ? undefined : ((json['items'] as Array<any>).map(UpdateWholesaleCatalogItemRequestItemsFromJSON)),
    'platformListingIds': !exists(json, 'platformListingIds') ? undefined : json['platformListingIds'],
    'set': !exists(json, 'set') ? undefined : UpdateWholesaleCatalogItemRequestSetFromJSON(json['set']),
  };
}

export function UpdateWholesaleCatalogItemRequestToJSON(value?: UpdateWholesaleCatalogItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': value.items === undefined ? undefined : ((value.items as Array<any>).map(UpdateWholesaleCatalogItemRequestItemsToJSON)),
    'platformListingIds': value.platformListingIds,
    'set': UpdateWholesaleCatalogItemRequestSetToJSON(value.set),
  };
}

