/** The owner's plan cap (null = unlimited); invites count. */
export interface GetWorldExperienceTeamResponseDataLimit {
	max?: number | null;
	used: number;
}
export function GetWorldExperienceTeamResponseDataLimitFromJSON(json: any): GetWorldExperienceTeamResponseDataLimit {
	return GetWorldExperienceTeamResponseDataLimitFromJSONTyped(json, false);
}
export function GetWorldExperienceTeamResponseDataLimitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceTeamResponseDataLimit {
	if (json == null) return json;
	return {
		'max': json['max'] ?? undefined,
		'used': json['used'],
	};
}
export function GetWorldExperienceTeamResponseDataLimitToJSON(value?: GetWorldExperienceTeamResponseDataLimit | null): any {
	if (value == null) return value;
	return {
		'max': value.max,
		'used': value.used,
	};
}
