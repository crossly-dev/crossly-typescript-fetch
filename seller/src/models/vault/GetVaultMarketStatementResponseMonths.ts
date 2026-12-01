export interface GetVaultMarketStatementResponseMonths {
	month: string;
	frozen: boolean;
	hash?: string | null;
	current: boolean;
}
export function GetVaultMarketStatementResponseMonthsFromJSON(json: any): GetVaultMarketStatementResponseMonths {
	return GetVaultMarketStatementResponseMonthsFromJSONTyped(json, false);
}
export function GetVaultMarketStatementResponseMonthsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementResponseMonths {
	if (json == null) return json;
	return {
		'month': json['month'],
		'frozen': json['frozen'],
		'hash': json['hash'] ?? undefined,
		'current': json['current'],
	};
}
export function GetVaultMarketStatementResponseMonthsToJSON(value?: GetVaultMarketStatementResponseMonths | null): any {
	if (value == null) return value;
	return {
		'month': value.month,
		'frozen': value.frozen,
		'hash': value.hash,
		'current': value.current,
	};
}
