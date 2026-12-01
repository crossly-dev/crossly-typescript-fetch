import { GetTaxonomyCategoryChildrenResponseChildren, GetTaxonomyCategoryChildrenResponseChildrenFromJSON, GetTaxonomyCategoryChildrenResponseChildrenToJSON } from './GetTaxonomyCategoryChildrenResponseChildren.ts';
export interface GetTaxonomyCategoryChildrenResponse {
	children: Array<GetTaxonomyCategoryChildrenResponseChildren>;
}
export function GetTaxonomyCategoryChildrenResponseFromJSON(json: any): GetTaxonomyCategoryChildrenResponse {
	return GetTaxonomyCategoryChildrenResponseFromJSONTyped(json, false);
}
export function GetTaxonomyCategoryChildrenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyCategoryChildrenResponse {
	if (json == null) return json;
	return {
		'children': ((json['children'] as Array<any>).map(GetTaxonomyCategoryChildrenResponseChildrenFromJSON)),
	};
}
export function GetTaxonomyCategoryChildrenResponseToJSON(value?: GetTaxonomyCategoryChildrenResponse | null): any {
	if (value == null) return value;
	return {
		'children': ((value.children as Array<any>).map(GetTaxonomyCategoryChildrenResponseChildrenToJSON)),
	};
}
