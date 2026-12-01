import { CreateListingSearchParseResponseFilters, CreateListingSearchParseResponseFiltersFromJSON, CreateListingSearchParseResponseFiltersToJSON } from './CreateListingSearchParseResponseFilters.ts';
export interface CreateListingSearchParseResponse {
	filters: CreateListingSearchParseResponseFilters;
	/** One plain sentence: what the list now shows. */
	summary: string;
	/** A short name for "Save as view". */
	suggestedViewName: string;
	/** Keys the model returned that were invalid or unknown, left out. */
	dropped: Array<string>;
}
export function CreateListingSearchParseResponseFromJSON(json: any): CreateListingSearchParseResponse {
	return CreateListingSearchParseResponseFromJSONTyped(json, false);
}
export function CreateListingSearchParseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingSearchParseResponse {
	if (json == null) return json;
	return {
		'filters': CreateListingSearchParseResponseFiltersFromJSON(json['filters']),
		'summary': json['summary'],
		'suggestedViewName': json['suggestedViewName'],
		'dropped': json['dropped'],
	};
}
export function CreateListingSearchParseResponseToJSON(value?: CreateListingSearchParseResponse | null): any {
	if (value == null) return value;
	return {
		'filters': CreateListingSearchParseResponseFiltersToJSON(value.filters),
		'summary': value.summary,
		'suggestedViewName': value.suggestedViewName,
		'dropped': value.dropped,
	};
}
