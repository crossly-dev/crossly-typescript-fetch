/**
 * Category path — split into [main, sub, sub2] when present. eBay
 * categoryPath is the cleanest source.
 */
export interface CreateMeTemplateRequestCategoryPath {
	main?: string | null;
	sub?: string | null;
	sub2?: string | null;
}
export function CreateMeTemplateRequestCategoryPathFromJSON(json: any): CreateMeTemplateRequestCategoryPath {
	return CreateMeTemplateRequestCategoryPathFromJSONTyped(json, false);
}
export function CreateMeTemplateRequestCategoryPathFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRequestCategoryPath {
	if (json == null) return json;
	return {
		'main': json['main'] ?? undefined,
		'sub': json['sub'] ?? undefined,
		'sub2': json['sub2'] ?? undefined,
	};
}
export function CreateMeTemplateRequestCategoryPathToJSON(value?: CreateMeTemplateRequestCategoryPath | null): any {
	if (value == null) return value;
	return {
		'main': value.main,
		'sub': value.sub,
		'sub2': value.sub2,
	};
}
