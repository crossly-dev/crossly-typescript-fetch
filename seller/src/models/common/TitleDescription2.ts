/** ≤ 70 / ≤ 200. */
export interface TitleDescription2 {
	title?: string | null;
	description?: string | null;
}
export function TitleDescription2FromJSON(json: any): TitleDescription2 {
	return TitleDescription2FromJSONTyped(json, false);
}
export function TitleDescription2FromJSONTyped(json: any, ignoreDiscriminator: boolean): TitleDescription2 {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
	};
}
export function TitleDescription2ToJSON(value?: TitleDescription2 | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
	};
}
