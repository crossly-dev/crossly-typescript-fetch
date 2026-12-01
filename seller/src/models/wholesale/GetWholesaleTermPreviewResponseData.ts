import { exists, mapValues } from '../../runtime.ts';
import {
  ListWholesaleCatalogItemsItemTerms,
  ListWholesaleCatalogItemsItemTermsFromJSON,
  ListWholesaleCatalogItemsItemTermsFromJSONTyped,
  ListWholesaleCatalogItemsItemTermsToJSON,
} from './ListWholesaleCatalogItemsItemTerms.ts';

export interface GetWholesaleTermPreviewResponseData {
  scope: GetWholesaleTermPreviewResponseDataScopeEnum;
  catalogId?: string | null;
  platformListingId?: string | null;
  storefrontId?: string | null;
  terms: ListWholesaleCatalogItemsItemTerms;
}

export enum GetWholesaleTermPreviewResponseDataScopeEnum {
  Item = 'item',
  Catalog = 'catalog',
  Profile = 'profile'
}

export function GetWholesaleTermPreviewResponseDataFromJSON(json: any): GetWholesaleTermPreviewResponseData {
  return GetWholesaleTermPreviewResponseDataFromJSONTyped(json, false);
}

export function GetWholesaleTermPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleTermPreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scope': json['scope'],
    'catalogId': !exists(json, 'catalogId') ? undefined : json['catalogId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'terms': ListWholesaleCatalogItemsItemTermsFromJSON(json['terms']),
  };
}

export function GetWholesaleTermPreviewResponseDataToJSON(value?: GetWholesaleTermPreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scope': value.scope,
    'catalogId': value.catalogId,
    'platformListingId': value.platformListingId,
    'storefrontId': value.storefrontId,
    'terms': ListWholesaleCatalogItemsItemTermsToJSON(value.terms),
  };
}

