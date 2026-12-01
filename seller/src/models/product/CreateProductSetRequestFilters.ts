import { exists } from '../../runtime.ts';
import { CreateProductSetRequestFiltersStatusesItem, CreateProductSetRequestFiltersStatusesItemFromJSON, CreateProductSetRequestFiltersStatusesItemToJSON } from './CreateProductSetRequestFiltersStatusesItem.ts';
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
	if (json == null) return json;
	return {
		'search': json['search'] ?? undefined,
		'statuses': !exists(json, 'statuses') ? undefined : ((json['statuses'] as Array<any>).map(CreateProductSetRequestFiltersStatusesItemFromJSON)),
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
export function CreateProductSetRequestFiltersToJSON(value?: CreateProductSetRequestFilters | null): any {
	if (value == null) return value;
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
