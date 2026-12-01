export interface CreateAiHelpRequestContext {
	title: string;
	slug: string;
	body: string;
}
export function CreateAiHelpRequestContextFromJSON(json: any): CreateAiHelpRequestContext {
	return CreateAiHelpRequestContextFromJSONTyped(json, false);
}
export function CreateAiHelpRequestContextFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiHelpRequestContext {
	if (json == null) return json;
	return {
		'title': json['title'],
		'slug': json['slug'],
		'body': json['body'],
	};
}
export function CreateAiHelpRequestContextToJSON(value?: CreateAiHelpRequestContext | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'slug': value.slug,
		'body': value.body,
	};
}
