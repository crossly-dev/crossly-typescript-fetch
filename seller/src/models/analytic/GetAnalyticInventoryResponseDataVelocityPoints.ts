export interface GetAnalyticInventoryResponseDataVelocityPoints {
	date: string;
	listed: number;
	sold: number;
}
export function GetAnalyticInventoryResponseDataVelocityPointsFromJSON(json: any): GetAnalyticInventoryResponseDataVelocityPoints {
	return GetAnalyticInventoryResponseDataVelocityPointsFromJSONTyped(json, false);
}
export function GetAnalyticInventoryResponseDataVelocityPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataVelocityPoints {
	if (json == null) return json;
	return {
		'date': json['date'],
		'listed': json['listed'],
		'sold': json['sold'],
	};
}
export function GetAnalyticInventoryResponseDataVelocityPointsToJSON(value?: GetAnalyticInventoryResponseDataVelocityPoints | null): any {
	if (value == null) return value;
	return {
		'date': value.date,
		'listed': value.listed,
		'sold': value.sold,
	};
}
