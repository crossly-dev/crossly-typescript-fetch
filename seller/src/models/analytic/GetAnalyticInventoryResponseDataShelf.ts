import { GetAnalyticInventoryResponseDataShelfPoints, GetAnalyticInventoryResponseDataShelfPointsFromJSON, GetAnalyticInventoryResponseDataShelfPointsToJSON } from './GetAnalyticInventoryResponseDataShelfPoints.ts';
export interface GetAnalyticInventoryResponseDataShelf {
	points: Array<GetAnalyticInventoryResponseDataShelfPoints>;
	since?: string | null;
}
export function GetAnalyticInventoryResponseDataShelfFromJSON(json: any): GetAnalyticInventoryResponseDataShelf {
	return GetAnalyticInventoryResponseDataShelfFromJSONTyped(json, false);
}
export function GetAnalyticInventoryResponseDataShelfFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataShelf {
	if (json == null) return json;
	return {
		'points': ((json['points'] as Array<any>).map(GetAnalyticInventoryResponseDataShelfPointsFromJSON)),
		'since': json['since'] ?? undefined,
	};
}
export function GetAnalyticInventoryResponseDataShelfToJSON(value?: GetAnalyticInventoryResponseDataShelf | null): any {
	if (value == null) return value;
	return {
		'points': ((value.points as Array<any>).map(GetAnalyticInventoryResponseDataShelfPointsToJSON)),
		'since': value.since,
	};
}
