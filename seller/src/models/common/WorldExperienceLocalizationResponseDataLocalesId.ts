export interface WorldExperienceLocalizationResponseDataLocalesId {
	/** The game's name in this language; null = not translated (English shows). Never set for `en`. */
	name?: string | null;
	description?: string | null;
	/** In-game strings: key -> text. */
	strings: { [key: string]: any; };
}
export function WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json: any): WorldExperienceLocalizationResponseDataLocalesId {
	return WorldExperienceLocalizationResponseDataLocalesIdFromJSONTyped(json, false);
}
export function WorldExperienceLocalizationResponseDataLocalesIdFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceLocalizationResponseDataLocalesId {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'strings': json['strings'],
	};
}
export function WorldExperienceLocalizationResponseDataLocalesIdToJSON(value?: WorldExperienceLocalizationResponseDataLocalesId | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'strings': value.strings,
	};
}
