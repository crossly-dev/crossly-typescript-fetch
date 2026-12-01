import { exists } from '../../runtime.ts';
import { ListProductSetsItemFiltersStatusesItem, ListProductSetsItemFiltersStatusesItemFromJSON, ListProductSetsItemFiltersStatusesItemToJSON } from './ListProductSetsItemFiltersStatusesItem.ts';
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
	if (json == null) return json;
	return {
		'search': json['search'] ?? undefined,
		'statuses': !exists(json, 'statuses') ? undefined : (json['statuses'] === null ? null : (json['statuses'] as Array<any>).map(ListProductSetsItemFiltersStatusesItemFromJSON)),
		'categories': json['categories'] ?? undefined,
		'brands': json['brands'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'tagsMatch': json['tagsMatch'] ?? undefined,
		'minPrice': json['minPrice'] ?? undefined,
		'maxPrice': json['maxPrice'] ?? undefined,
		'listedOn': json['listedOn'] ?? undefined,
		'notListedOn': json['notListedOn'] ?? undefined,
		'stock': json['stock'] ?? undefined,
		'minQuantity': json['minQuantity'] ?? undefined,
		'maxQuantity': json['maxQuantity'] ?? undefined,
		'minAgeDays': json['minAgeDays'] ?? undefined,
		'maxAgeDays': json['maxAgeDays'] ?? undefined,
	};
}
export function ListProductSetsItemFiltersToJSON(value?: ListProductSetsItemFilters | null): any {
	if (value == null) return value;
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
