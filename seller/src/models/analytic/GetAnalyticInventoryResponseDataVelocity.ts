import { GetAnalyticInventoryResponseDataVelocityPoints, GetAnalyticInventoryResponseDataVelocityPointsFromJSON, GetAnalyticInventoryResponseDataVelocityPointsToJSON } from './GetAnalyticInventoryResponseDataVelocityPoints.ts';
export interface GetAnalyticInventoryResponseDataVelocity {
	points: Array<GetAnalyticInventoryResponseDataVelocityPoints>;
}
export function GetAnalyticInventoryResponseDataVelocityFromJSON(json: any): GetAnalyticInventoryResponseDataVelocity {
	return GetAnalyticInventoryResponseDataVelocityFromJSONTyped(json, false);
}
export function GetAnalyticInventoryResponseDataVelocityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataVelocity {
	if (json == null) return json;
	return {
		'points': ((json['points'] as Array<any>).map(GetAnalyticInventoryResponseDataVelocityPointsFromJSON)),
	};
}
export function GetAnalyticInventoryResponseDataVelocityToJSON(value?: GetAnalyticInventoryResponseDataVelocity | null): any {
	if (value == null) return value;
	return {
		'points': ((value.points as Array<any>).map(GetAnalyticInventoryResponseDataVelocityPointsToJSON)),
	};
}
