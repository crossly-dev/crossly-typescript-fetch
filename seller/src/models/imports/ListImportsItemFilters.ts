export interface ListImportsItemFilters {
	listedAfter?: string | null;
	listedBefore?: string | null;
	minPrice?: number | null;
	maxPrice?: number | null;
	conditionIncludes?: Array<string> | null;
	maxImport?: number | null;
}
export function ListImportsItemFiltersFromJSON(json: any): ListImportsItemFilters {
	return ListImportsItemFiltersFromJSONTyped(json, false);
}
export function ListImportsItemFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListImportsItemFilters {
	if (json == null) return json;
	return {
		'listedAfter': json['listedAfter'] ?? undefined,
		'listedBefore': json['listedBefore'] ?? undefined,
		'minPrice': json['minPrice'] ?? undefined,
		'maxPrice': json['maxPrice'] ?? undefined,
		'conditionIncludes': json['conditionIncludes'] ?? undefined,
		'maxImport': json['maxImport'] ?? undefined,
	};
}
export function ListImportsItemFiltersToJSON(value?: ListImportsItemFilters | null): any {
	if (value == null) return value;
	return {
		'listedAfter': value.listedAfter,
		'listedBefore': value.listedBefore,
		'minPrice': value.minPrice,
		'maxPrice': value.maxPrice,
		'conditionIncludes': value.conditionIncludes,
		'maxImport': value.maxImport,
	};
}
