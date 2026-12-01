export interface UpdateWorldExperienceLocalizationRequest {
	locales: { [key: string]: any; };
}
export function UpdateWorldExperienceLocalizationRequestFromJSON(json: any): UpdateWorldExperienceLocalizationRequest {
	return UpdateWorldExperienceLocalizationRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceLocalizationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceLocalizationRequest {
	if (json == null) return json;
	return {
		'locales': json['locales'],
	};
}
export function UpdateWorldExperienceLocalizationRequestToJSON(value?: UpdateWorldExperienceLocalizationRequest | null): any {
	if (value == null) return value;
	return {
		'locales': value.locales,
	};
}
