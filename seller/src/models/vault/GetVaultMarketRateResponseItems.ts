export interface GetVaultMarketRateResponseItems {
	day: string;
	borrowAprBps?: number | null;
	lendUtilBps?: number | null;
	lentUnits?: number | null;
	stockUnits?: number | null;
	poolAprBps: number;
	poolUtilBps: number;
}
export function GetVaultMarketRateResponseItemsFromJSON(json: any): GetVaultMarketRateResponseItems {
	return GetVaultMarketRateResponseItemsFromJSONTyped(json, false);
}
export function GetVaultMarketRateResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRateResponseItems {
	if (json == null) return json;
	return {
		'day': json['day'],
		'borrowAprBps': json['borrowAprBps'] ?? undefined,
		'lendUtilBps': json['lendUtilBps'] ?? undefined,
		'lentUnits': json['lentUnits'] ?? undefined,
		'stockUnits': json['stockUnits'] ?? undefined,
		'poolAprBps': json['poolAprBps'],
		'poolUtilBps': json['poolUtilBps'],
	};
}
export function GetVaultMarketRateResponseItemsToJSON(value?: GetVaultMarketRateResponseItems | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'borrowAprBps': value.borrowAprBps,
		'lendUtilBps': value.lendUtilBps,
		'lentUnits': value.lentUnits,
		'stockUnits': value.stockUnits,
		'poolAprBps': value.poolAprBps,
		'poolUtilBps': value.poolUtilBps,
	};
}
