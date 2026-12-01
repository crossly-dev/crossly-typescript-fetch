import { exists } from '../../runtime.ts';
import { CreateProductSetRequestFilters, CreateProductSetRequestFiltersFromJSON, CreateProductSetRequestFiltersToJSON } from './CreateProductSetRequestFilters.ts';
export interface CreateProductSetRequest {
	name: string;
	description?: string | null;
	filters?: CreateProductSetRequestFilters | null;
	/** Explicit picks added on create. */
	listingIds?: Array<string>;
}
export function CreateProductSetRequestFromJSON(json: any): CreateProductSetRequest {
	return CreateProductSetRequestFromJSONTyped(json, false);
}
export function CreateProductSetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductSetRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'filters': !exists(json, 'filters') ? undefined : CreateProductSetRequestFiltersFromJSON(json['filters']),
		'listingIds': json['listingIds'] ?? undefined,
	};
}
export function CreateProductSetRequestToJSON(value?: CreateProductSetRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'filters': CreateProductSetRequestFiltersToJSON(value.filters),
		'listingIds': value.listingIds,
	};
}
