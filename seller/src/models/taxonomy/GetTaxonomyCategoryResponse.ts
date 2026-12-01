import { GetTaxonomyCategoryChildrenResponseChildren, GetTaxonomyCategoryChildrenResponseChildrenFromJSON, GetTaxonomyCategoryChildrenResponseChildrenToJSON } from './GetTaxonomyCategoryChildrenResponseChildren.ts';
export interface GetTaxonomyCategoryResponse {
	categories: Array<GetTaxonomyCategoryChildrenResponseChildren>;
}
export function GetTaxonomyCategoryResponseFromJSON(json: any): GetTaxonomyCategoryResponse {
	return GetTaxonomyCategoryResponseFromJSONTyped(json, false);
}
export function GetTaxonomyCategoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyCategoryResponse {
	if (json == null) return json;
	return {
		'categories': ((json['categories'] as Array<any>).map(GetTaxonomyCategoryChildrenResponseChildrenFromJSON)),
	};
}
export function GetTaxonomyCategoryResponseToJSON(value?: GetTaxonomyCategoryResponse | null): any {
	if (value == null) return value;
	return {
		'categories': ((value.categories as Array<any>).map(GetTaxonomyCategoryChildrenResponseChildrenToJSON)),
	};
}
