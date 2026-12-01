/** The game's own name and description (Details): what the translations translate. */
export interface WorldExperienceLocalizationResponseDataSource {
	name: string;
	description: string;
}
export function WorldExperienceLocalizationResponseDataSourceFromJSON(json: any): WorldExperienceLocalizationResponseDataSource {
	return WorldExperienceLocalizationResponseDataSourceFromJSONTyped(json, false);
}
export function WorldExperienceLocalizationResponseDataSourceFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceLocalizationResponseDataSource {
	if (json == null) return json;
	return {
		'name': json['name'],
		'description': json['description'],
	};
}
export function WorldExperienceLocalizationResponseDataSourceToJSON(value?: WorldExperienceLocalizationResponseDataSource | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
	};
}
