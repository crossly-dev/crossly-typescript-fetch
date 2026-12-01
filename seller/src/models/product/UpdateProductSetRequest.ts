import { exists } from '../../runtime.ts';
import { CreateProductSetRequestFilters, CreateProductSetRequestFiltersFromJSON, CreateProductSetRequestFiltersToJSON } from './CreateProductSetRequestFilters.ts';
export interface UpdateProductSetRequest {
	name?: string;
	description?: string | null;
	filters?: CreateProductSetRequestFilters | null;
}
export function UpdateProductSetRequestFromJSON(json: any): UpdateProductSetRequest {
	return UpdateProductSetRequestFromJSONTyped(json, false);
}
export function UpdateProductSetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductSetRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'filters': !exists(json, 'filters') ? undefined : CreateProductSetRequestFiltersFromJSON(json['filters']),
	};
}
export function UpdateProductSetRequestToJSON(value?: UpdateProductSetRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'filters': CreateProductSetRequestFiltersToJSON(value.filters),
	};
}
