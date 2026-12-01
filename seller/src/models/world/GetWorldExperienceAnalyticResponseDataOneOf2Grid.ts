export interface GetWorldExperienceAnalyticResponseDataOneOf2Grid {
	cohortDay: string;
	size?: number | null;
	rates: Array<number>;
}
export function GetWorldExperienceAnalyticResponseDataOneOf2GridFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf2Grid {
	return GetWorldExperienceAnalyticResponseDataOneOf2GridFromJSONTyped(json, false);
}
export function GetWorldExperienceAnalyticResponseDataOneOf2GridFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf2Grid {
	if (json == null) return json;
	return {
		'cohortDay': json['cohortDay'],
		'size': json['size'] ?? undefined,
		'rates': json['rates'],
	};
}
export function GetWorldExperienceAnalyticResponseDataOneOf2GridToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf2Grid | null): any {
	if (value == null) return value;
	return {
		'cohortDay': value.cohortDay,
		'size': value.size,
		'rates': value.rates,
	};
}
