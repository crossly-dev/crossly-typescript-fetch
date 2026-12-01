export interface GetOrderResponseTrackingHistory {
	status: string;
	statusDetails?: string | null;
	statusDate?: string | null;
	location?: string | null;
}
export function GetOrderResponseTrackingHistoryFromJSON(json: any): GetOrderResponseTrackingHistory {
	return GetOrderResponseTrackingHistoryFromJSONTyped(json, false);
}
export function GetOrderResponseTrackingHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderResponseTrackingHistory {
	if (json == null) return json;
	return {
		'status': json['status'],
		'statusDetails': json['statusDetails'] ?? undefined,
		'statusDate': json['statusDate'] ?? undefined,
		'location': json['location'] ?? undefined,
	};
}
export function GetOrderResponseTrackingHistoryToJSON(value?: GetOrderResponseTrackingHistory | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'statusDetails': value.statusDetails,
		'statusDate': value.statusDate,
		'location': value.location,
	};
}
