export interface CreateLookbookRequest {
	title: string;
	description?: string | null;
	templateId?: string;
	isPublished?: boolean;
}
export function CreateLookbookRequestFromJSON(json: any): CreateLookbookRequest {
	return CreateLookbookRequestFromJSONTyped(json, false);
}
export function CreateLookbookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookRequest {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'templateId': json['templateId'] ?? undefined,
		'isPublished': json['isPublished'] ?? undefined,
	};
}
export function CreateLookbookRequestToJSON(value?: CreateLookbookRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'templateId': value.templateId,
		'isPublished': value.isPublished,
	};
}
