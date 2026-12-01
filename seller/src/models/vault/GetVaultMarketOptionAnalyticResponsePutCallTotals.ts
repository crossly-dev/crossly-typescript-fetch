export interface GetVaultMarketOptionAnalyticResponsePutCallTotals {
	callOi: number;
	putOi: number;
	callVol: number;
	putVol: number;
}
export function GetVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON(json: any): GetVaultMarketOptionAnalyticResponsePutCallTotals {
	return GetVaultMarketOptionAnalyticResponsePutCallTotalsFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponsePutCallTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponsePutCallTotals {
	if (json == null) return json;
	return {
		'callOi': json['callOi'],
		'putOi': json['putOi'],
		'callVol': json['callVol'],
		'putVol': json['putVol'],
	};
}
export function GetVaultMarketOptionAnalyticResponsePutCallTotalsToJSON(value?: GetVaultMarketOptionAnalyticResponsePutCallTotals | null): any {
	if (value == null) return value;
	return {
		'callOi': value.callOi,
		'putOi': value.putOi,
		'callVol': value.callVol,
		'putVol': value.putVol,
	};
}
