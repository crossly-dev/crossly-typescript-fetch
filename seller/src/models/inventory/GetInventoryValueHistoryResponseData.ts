import { GetInventoryValueHistoryResponseDataPoints, GetInventoryValueHistoryResponseDataPointsFromJSON, GetInventoryValueHistoryResponseDataPointsToJSON } from './GetInventoryValueHistoryResponseDataPoints.ts';
export interface GetInventoryValueHistoryResponseData {
	points: Array<GetInventoryValueHistoryResponseDataPoints>;
	collectingSince?: string | null;
}
export function GetInventoryValueHistoryResponseDataFromJSON(json: any): GetInventoryValueHistoryResponseData {
	return GetInventoryValueHistoryResponseDataFromJSONTyped(json, false);
}
export function GetInventoryValueHistoryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryValueHistoryResponseData {
	if (json == null) return json;
	return {
		'points': ((json['points'] as Array<any>).map(GetInventoryValueHistoryResponseDataPointsFromJSON)),
		'collectingSince': json['collectingSince'] ?? undefined,
	};
}
export function GetInventoryValueHistoryResponseDataToJSON(value?: GetInventoryValueHistoryResponseData | null): any {
	if (value == null) return value;
	return {
		'points': ((value.points as Array<any>).map(GetInventoryValueHistoryResponseDataPointsToJSON)),
		'collectingSince': value.collectingSince,
	};
}
