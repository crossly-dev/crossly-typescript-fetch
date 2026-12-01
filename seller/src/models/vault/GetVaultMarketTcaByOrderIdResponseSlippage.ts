export interface GetVaultMarketTcaByOrderIdResponseSlippage {
	vsArrivalMidBps?: number | null;
	vsIntervalVwapBps?: number | null;
	intervalVwapCents?: number | null;
}
export function GetVaultMarketTcaByOrderIdResponseSlippageFromJSON(json: any): GetVaultMarketTcaByOrderIdResponseSlippage {
	return GetVaultMarketTcaByOrderIdResponseSlippageFromJSONTyped(json, false);
}
export function GetVaultMarketTcaByOrderIdResponseSlippageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaByOrderIdResponseSlippage {
	if (json == null) return json;
	return {
		'vsArrivalMidBps': json['vsArrivalMidBps'] ?? undefined,
		'vsIntervalVwapBps': json['vsIntervalVwapBps'] ?? undefined,
		'intervalVwapCents': json['intervalVwapCents'] ?? undefined,
	};
}
export function GetVaultMarketTcaByOrderIdResponseSlippageToJSON(value?: GetVaultMarketTcaByOrderIdResponseSlippage | null): any {
	if (value == null) return value;
	return {
		'vsArrivalMidBps': value.vsArrivalMidBps,
		'vsIntervalVwapBps': value.vsIntervalVwapBps,
		'intervalVwapCents': value.intervalVwapCents,
	};
}
