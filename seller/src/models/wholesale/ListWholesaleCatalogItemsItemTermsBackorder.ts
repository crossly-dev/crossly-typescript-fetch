import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleCatalogItemsItemTermsBackorder {
  value: ListWholesaleCatalogItemsItemTermsBackorderValueEnum;
  source: ListWholesaleCatalogItemsItemTermsBackorderSourceEnum;
}

export enum ListWholesaleCatalogItemsItemTermsBackorderValueEnum {
  Allow = 'allow',
  No = 'no',
  Preorder = 'preorder'
}/**
*/
export enum ListWholesaleCatalogItemsItemTermsBackorderSourceEnum {
  Default = 'default',
  Item = 'item',
  Catalog = 'catalog',
  Profile = 'profile'
}

export function ListWholesaleCatalogItemsItemTermsBackorderFromJSON(json: any): ListWholesaleCatalogItemsItemTermsBackorder {
  return ListWholesaleCatalogItemsItemTermsBackorderFromJSONTyped(json, false);
}

export function ListWholesaleCatalogItemsItemTermsBackorderFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsItemTermsBackorder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'source': json['source'],
  };
}

export function ListWholesaleCatalogItemsItemTermsBackorderToJSON(value?: ListWholesaleCatalogItemsItemTermsBackorder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'source': value.source,
  };
}

