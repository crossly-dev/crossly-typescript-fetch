export interface GetMarketProductRelatedResponseDataBreadcrumb {
	name: string;
	path: string;
}
export function GetMarketProductRelatedResponseDataBreadcrumbFromJSON(json: any): GetMarketProductRelatedResponseDataBreadcrumb {
	return GetMarketProductRelatedResponseDataBreadcrumbFromJSONTyped(json, false);
}
export function GetMarketProductRelatedResponseDataBreadcrumbFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponseDataBreadcrumb {
	if (json == null) return json;
	return {
		'name': json['name'],
		'path': json['path'],
	};
}
export function GetMarketProductRelatedResponseDataBreadcrumbToJSON(value?: GetMarketProductRelatedResponseDataBreadcrumb | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'path': value.path,
	};
}
