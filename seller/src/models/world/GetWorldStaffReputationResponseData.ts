import { GetWorldStaffReputationResponseDataDimensions, GetWorldStaffReputationResponseDataDimensionsFromJSON, GetWorldStaffReputationResponseDataDimensionsToJSON } from './GetWorldStaffReputationResponseDataDimensions.ts';
import { GetWorldStaffReputationResponseDataRatings, GetWorldStaffReputationResponseDataRatingsFromJSON, GetWorldStaffReputationResponseDataRatingsToJSON } from './GetWorldStaffReputationResponseDataRatings.ts';
import { GetWorldStaffReputationResponseDataScore, GetWorldStaffReputationResponseDataScoreFromJSON, GetWorldStaffReputationResponseDataScoreToJSON } from './GetWorldStaffReputationResponseDataScore.ts';
export interface GetWorldStaffReputationResponseData {
	score: GetWorldStaffReputationResponseDataScore;
	dimensions: GetWorldStaffReputationResponseDataDimensions;
	ratings: Array<GetWorldStaffReputationResponseDataRatings>;
}
export function GetWorldStaffReputationResponseDataFromJSON(json: any): GetWorldStaffReputationResponseData {
	return GetWorldStaffReputationResponseDataFromJSONTyped(json, false);
}
export function GetWorldStaffReputationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStaffReputationResponseData {
	if (json == null) return json;
	return {
		'score': GetWorldStaffReputationResponseDataScoreFromJSON(json['score']),
		'dimensions': GetWorldStaffReputationResponseDataDimensionsFromJSON(json['dimensions']),
		'ratings': ((json['ratings'] as Array<any>).map(GetWorldStaffReputationResponseDataRatingsFromJSON)),
	};
}
export function GetWorldStaffReputationResponseDataToJSON(value?: GetWorldStaffReputationResponseData | null): any {
	if (value == null) return value;
	return {
		'score': GetWorldStaffReputationResponseDataScoreToJSON(value.score),
		'dimensions': GetWorldStaffReputationResponseDataDimensionsToJSON(value.dimensions),
		'ratings': ((value.ratings as Array<any>).map(GetWorldStaffReputationResponseDataRatingsToJSON)),
	};
}
