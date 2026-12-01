import { GetWorldRatingQuestionnaireResponseDataMatureRulesRegions, GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsFromJSON, GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsToJSON } from './GetWorldRatingQuestionnaireResponseDataMatureRulesRegions.ts';
export interface GetWorldRatingQuestionnaireResponseDataMatureRules {
	requires: Array<string>;
	humanReview: string;
	regions: Array<GetWorldRatingQuestionnaireResponseDataMatureRulesRegions>;
}
export function GetWorldRatingQuestionnaireResponseDataMatureRulesFromJSON(json: any): GetWorldRatingQuestionnaireResponseDataMatureRules {
	return GetWorldRatingQuestionnaireResponseDataMatureRulesFromJSONTyped(json, false);
}
export function GetWorldRatingQuestionnaireResponseDataMatureRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRatingQuestionnaireResponseDataMatureRules {
	if (json == null) return json;
	return {
		'requires': json['requires'],
		'humanReview': json['humanReview'],
		'regions': ((json['regions'] as Array<any>).map(GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsFromJSON)),
	};
}
export function GetWorldRatingQuestionnaireResponseDataMatureRulesToJSON(value?: GetWorldRatingQuestionnaireResponseDataMatureRules | null): any {
	if (value == null) return value;
	return {
		'requires': value.requires,
		'humanReview': value.humanReview,
		'regions': ((value.regions as Array<any>).map(GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsToJSON)),
	};
}
