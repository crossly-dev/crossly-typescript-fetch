export interface GetVaultMarketRateResponsePool {
	day: string;
	poolAprBps: number;
	poolUtilBps: number;
}
export function GetVaultMarketRateResponsePoolFromJSON(json: any): GetVaultMarketRateResponsePool {
	return GetVaultMarketRateResponsePoolFromJSONTyped(json, false);
}
export function GetVaultMarketRateResponsePoolFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRateResponsePool {
	if (json == null) return json;
	return {
		'day': json['day'],
		'poolAprBps': json['poolAprBps'],
		'poolUtilBps': json['poolUtilBps'],
	};
}
export function GetVaultMarketRateResponsePoolToJSON(value?: GetVaultMarketRateResponsePool | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'poolAprBps': value.poolAprBps,
		'poolUtilBps': value.poolUtilBps,
	};
}
