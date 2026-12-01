export interface UpdateWorldExperienceAccessLimitRequest {
	crewOnly?: boolean;
	countryMode?: UpdateWorldExperienceAccessLimitRequestCountryModeEnum;
	countries?: Array<string>;
}
export enum UpdateWorldExperienceAccessLimitRequestCountryModeEnum {
	Allow = 'allow',
	All = 'all',
	Block = 'block'
}
export function UpdateWorldExperienceAccessLimitRequestFromJSON(json: any): UpdateWorldExperienceAccessLimitRequest {
	return UpdateWorldExperienceAccessLimitRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceAccessLimitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceAccessLimitRequest {
	if (json == null) return json;
	return {
		'crewOnly': json['crewOnly'] ?? undefined,
		'countryMode': json['countryMode'] ?? undefined,
		'countries': json['countries'] ?? undefined,
	};
}
export function UpdateWorldExperienceAccessLimitRequestToJSON(value?: UpdateWorldExperienceAccessLimitRequest | null): any {
	if (value == null) return value;
	return {
		'crewOnly': value.crewOnly,
		'countryMode': value.countryMode,
		'countries': value.countries,
	};
}
