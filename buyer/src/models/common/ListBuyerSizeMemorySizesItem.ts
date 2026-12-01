import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerSizeMemorySizesItem {
  domain: ListBuyerSizeMemorySizesItemDomainEnum;
  department?: ListBuyerSizeMemorySizesItemDepartmentEnum;
  size: string;
  basis: number;
}

export enum ListBuyerSizeMemorySizesItemDomainEnum {
  Outerwear = 'outerwear',
  Shoes = 'shoes',
  Dresses = 'dresses',
  Bottoms = 'bottoms',
  Tops = 'tops'
}/**
*/
export enum ListBuyerSizeMemorySizesItemDepartmentEnum {
  Unisex = 'unisex',
  Men = 'men',
  Women = 'women',
  Kids = 'kids'
}

export function ListBuyerSizeMemorySizesItemFromJSON(json: any): ListBuyerSizeMemorySizesItem {
  return ListBuyerSizeMemorySizesItemFromJSONTyped(json, false);
}

export function ListBuyerSizeMemorySizesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerSizeMemorySizesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'domain': json['domain'],
    'department': !exists(json, 'department') ? undefined : json['department'],
    'size': json['size'],
    'basis': json['basis'],
  };
}

export function ListBuyerSizeMemorySizesItemToJSON(value?: ListBuyerSizeMemorySizesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'domain': value.domain,
    'department': value.department,
    'size': value.size,
    'basis': value.basis,
  };
}

