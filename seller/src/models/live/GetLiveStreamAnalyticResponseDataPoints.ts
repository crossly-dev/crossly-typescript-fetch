export interface GetLiveStreamAnalyticResponseDataPoints {
	/** Minutes since the show started. */
	minute: number;
	/** ISO instant of the minute's start. */
	at: string;
	viewers?: number | null;
	salesCents: number;
	orders: number;
	chatMessages: number;
}
export function GetLiveStreamAnalyticResponseDataPointsFromJSON(json: any): GetLiveStreamAnalyticResponseDataPoints {
	return GetLiveStreamAnalyticResponseDataPointsFromJSONTyped(json, false);
}
export function GetLiveStreamAnalyticResponseDataPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamAnalyticResponseDataPoints {
	if (json == null) return json;
	return {
		'minute': json['minute'],
		'at': json['at'],
		'viewers': json['viewers'] ?? undefined,
		'salesCents': json['salesCents'],
		'orders': json['orders'],
		'chatMessages': json['chatMessages'],
	};
}
export function GetLiveStreamAnalyticResponseDataPointsToJSON(value?: GetLiveStreamAnalyticResponseDataPoints | null): any {
	if (value == null) return value;
	return {
		'minute': value.minute,
		'at': value.at,
		'viewers': value.viewers,
		'salesCents': value.salesCents,
		'orders': value.orders,
		'chatMessages': value.chatMessages,
	};
}
