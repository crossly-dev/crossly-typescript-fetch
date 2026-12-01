import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleCatalogItemsItemTermsMoq {
  value: number;
  source: ListWholesaleCatalogItemsItemTermsMoqSourceEnum;
}

export enum ListWholesaleCatalogItemsItemTermsMoqSourceEnum {
  Default = 'default',
  Item = 'item',
  Catalog = 'catalog',
  Profile = 'profile'
}

export function ListWholesaleCatalogItemsItemTermsMoqFromJSON(json: any): ListWholesaleCatalogItemsItemTermsMoq {
  return ListWholesaleCatalogItemsItemTermsMoqFromJSONTyped(json, false);
}

export function ListWholesaleCatalogItemsItemTermsMoqFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsItemTermsMoq {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'source': json['source'],
  };
}

export function ListWholesaleCatalogItemsItemTermsMoqToJSON(value?: ListWholesaleCatalogItemsItemTermsMoq | null): any {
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

