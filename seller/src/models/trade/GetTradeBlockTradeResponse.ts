export interface GetTradeBlockTradeResponse {
	trades: Array<any>;
}
export function GetTradeBlockTradeResponseFromJSON(json: any): GetTradeBlockTradeResponse {
	return GetTradeBlockTradeResponseFromJSONTyped(json, false);
}
export function GetTradeBlockTradeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTradeBlockTradeResponse {
	if (json == null) return json;
	return {
		'trades': json['trades'],
	};
}
export function GetTradeBlockTradeResponseToJSON(value?: GetTradeBlockTradeResponse | null): any {
	if (value == null) return value;
	return {
		'trades': value.trades,
	};
}
