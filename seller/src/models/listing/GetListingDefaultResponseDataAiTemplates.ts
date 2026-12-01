export interface GetListingDefaultResponseDataAiTemplates {
	id: string;
	name: string;
	prompt: string;
}
export function GetListingDefaultResponseDataAiTemplatesFromJSON(json: any): GetListingDefaultResponseDataAiTemplates {
	return GetListingDefaultResponseDataAiTemplatesFromJSONTyped(json, false);
}
export function GetListingDefaultResponseDataAiTemplatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingDefaultResponseDataAiTemplates {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'prompt': json['prompt'],
	};
}
export function GetListingDefaultResponseDataAiTemplatesToJSON(value?: GetListingDefaultResponseDataAiTemplates | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'prompt': value.prompt,
	};
}
