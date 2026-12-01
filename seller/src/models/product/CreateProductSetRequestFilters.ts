import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductSetRequestFiltersStatusesItem,
  CreateProductSetRequestFiltersStatusesItemFromJSON,
  CreateProductSetRequestFiltersStatusesItemFromJSONTyped,
  CreateProductSetRequestFiltersStatusesItemToJSON,
} from './CreateProductSetRequestFiltersStatusesItem.ts';

export interface CreateProductSetRequestFilters {
  search?: string;
  statuses?: Array<CreateProductSetRequestFiltersStatusesItem>;
  categories?: Array<string>;
  brands?: Array<string>;
  tags?: Array<string>;
  tagsMatch?: CreateProductSetRequestFiltersTagsMatchEnum;
  minPrice?: number;
  maxPrice?: number;
  listedOn?: Array<string>;
  notListedOn?: Array<string>;
  stock?: CreateProductSetRequestFiltersStockEnum;
  minQuantity?: number;
  maxQuantity?: number;
  minAgeDays?: number;
  maxAgeDays?: number;
}

export enum CreateProductSetRequestFiltersTagsMatchEnum {
  All = 'all',
  Any = 'any'
}/**
*/
export enum CreateProductSetRequestFiltersStockEnum {
  InStock = 'in_stock',
  OutOfStock = 'out_of_stock'
}

export function CreateProductSetRequestFiltersFromJSON(json: any): CreateProductSetRequestFilters {
  return CreateProductSetRequestFiltersFromJSONTyped(json, false);
}

export function CreateProductSetRequestFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductSetRequestFilters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'search': !exists(json, 'search') ? undefined : json['search'],
    'statuses': !exists(json, 'statuses') ? undefined : ((json['statuses'] as Array<any>).map(CreateProductSetRequestFiltersStatusesItemFromJSON)),
    'categories': !exists(json, 'categories') ? undefined : json['categories'],
    'brands': !exists(json, 'brands') ? undefined : json['brands'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'tagsMatch': !exists(json, 'tagsMatch') ? undefined : json['tagsMatch'],
    'minPrice': !exists(json, 'minPrice') ? undefined : json['minPrice'],
    'maxPrice': !exists(json, 'maxPrice') ? undefined : json['maxPrice'],
    'listedOn': !exists(json, 'listedOn') ? undefined : json['listedOn'],
    'notListedOn': !exists(json, 'notListedOn') ? undefined : json['notListedOn'],
    'stock': !exists(json, 'stock') ? undefined : json['stock'],
    'minQuantity': !exists(json, 'minQuantity') ? undefined : json['minQuantity'],
    'maxQuantity': !exists(json, 'maxQuantity') ? undefined : json['maxQuantity'],
    'minAgeDays': !exists(json, 'minAgeDays') ? undefined : json['minAgeDays'],
    'maxAgeDays': !exists(json, 'maxAgeDays') ? undefined : json['maxAgeDays'],
  };
}

export function CreateProductSetRequestFiltersToJSON(value?: CreateProductSetRequestFilters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'search': value.search,
    'statuses': value.statuses === undefined ? undefined : ((value.statuses as Array<any>).map(CreateProductSetRequestFiltersStatusesItemToJSON)),
    'categories': value.categories,
    'brands': value.brands,
    'tags': value.tags,
    'tagsMatch': value.tagsMatch,
    'minPrice': value.minPrice,
    'maxPrice': value.maxPrice,
    'listedOn': value.listedOn,
    'notListedOn': value.notListedOn,
    'stock': value.stock,
    'minQuantity': value.minQuantity,
    'maxQuantity': value.maxQuantity,
    'minAgeDays': value.minAgeDays,
    'maxAgeDays': value.maxAgeDays,
  };
}

