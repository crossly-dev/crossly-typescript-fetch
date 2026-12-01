export interface TitleDescription {
	title: string;
	description: string;
}
export function TitleDescriptionFromJSON(json: any): TitleDescription {
	return TitleDescriptionFromJSONTyped(json, false);
}
export function TitleDescriptionFromJSONTyped(json: any, ignoreDiscriminator: boolean): TitleDescription {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'],
	};
}
export function TitleDescriptionToJSON(value?: TitleDescription | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
	};
}
