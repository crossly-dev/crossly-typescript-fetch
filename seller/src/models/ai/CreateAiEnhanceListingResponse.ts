export interface CreateAiEnhanceListingResponse {
	title: string;
	description: string;
	tags: Array<string>;
}
export function CreateAiEnhanceListingResponseFromJSON(json: any): CreateAiEnhanceListingResponse {
	return CreateAiEnhanceListingResponseFromJSONTyped(json, false);
}
export function CreateAiEnhanceListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceListingResponse {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'],
		'tags': json['tags'],
	};
}
export function CreateAiEnhanceListingResponseToJSON(value?: CreateAiEnhanceListingResponse | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'tags': value.tags,
	};
}
