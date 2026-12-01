import { exists, mapValues } from '../../runtime.ts';
import {
  ListProductSetsItemFiltersStatusesItem,
  ListProductSetsItemFiltersStatusesItemFromJSON,
  ListProductSetsItemFiltersStatusesItemFromJSONTyped,
  ListProductSetsItemFiltersStatusesItemToJSON,
} from './ListProductSetsItemFiltersStatusesItem.ts';

export interface ListProductSetsItemFilters {
  search?: string | null;
  statuses?: Array<ListProductSetsItemFiltersStatusesItem> | null;
  categories?: Array<string> | null;
  brands?: Array<string> | null;
  tags?: Array<string> | null;
  tagsMatch?: ListProductSetsItemFiltersTagsMatchEnum;
  minPrice?: number | null;
  maxPrice?: number | null;
  listedOn?: Array<string> | null;
  notListedOn?: Array<string> | null;
  stock?: ListProductSetsItemFiltersStockEnum;
  minQuantity?: number | null;
  maxQuantity?: number | null;
  minAgeDays?: number | null;
  maxAgeDays?: number | null;
}

export enum ListProductSetsItemFiltersTagsMatchEnum {
  All = 'all',
  Any = 'any'
}/**
*/
export enum ListProductSetsItemFiltersStockEnum {
  InStock = 'in_stock',
  OutOfStock = 'out_of_stock'
}

export function ListProductSetsItemFiltersFromJSON(json: any): ListProductSetsItemFilters {
  return ListProductSetsItemFiltersFromJSONTyped(json, false);
}

export function ListProductSetsItemFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductSetsItemFilters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'search': !exists(json, 'search') ? undefined : json['search'],
    'statuses': !exists(json, 'statuses') ? undefined : (json['statuses'] === null ? null : (json['statuses'] as Array<any>).map(ListProductSetsItemFiltersStatusesItemFromJSON)),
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

export function ListProductSetsItemFiltersToJSON(value?: ListProductSetsItemFilters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'search': value.search,
    'statuses': value.statuses === undefined ? undefined : (value.statuses === null ? null : (value.statuses as Array<any>).map(ListProductSetsItemFiltersStatusesItemToJSON)),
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

