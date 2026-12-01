export interface GetWorldExperienceExperimentResponseDataSampleSize {
	mde: number;
	perVariant?: number | null;
}
export function GetWorldExperienceExperimentResponseDataSampleSizeFromJSON(json: any): GetWorldExperienceExperimentResponseDataSampleSize {
	return GetWorldExperienceExperimentResponseDataSampleSizeFromJSONTyped(json, false);
}
export function GetWorldExperienceExperimentResponseDataSampleSizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceExperimentResponseDataSampleSize {
	if (json == null) return json;
	return {
		'mde': json['mde'],
		'perVariant': json['perVariant'] ?? undefined,
	};
}
export function GetWorldExperienceExperimentResponseDataSampleSizeToJSON(value?: GetWorldExperienceExperimentResponseDataSampleSize | null): any {
	if (value == null) return value;
	return {
		'mde': value.mde,
		'perVariant': value.perVariant,
	};
}
