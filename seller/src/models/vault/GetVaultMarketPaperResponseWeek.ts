export interface GetVaultMarketPaperResponseWeek {
	week: string;
	startEquityCents: number;
	fills: number;
	resetInWeek: boolean;
	returnBps?: number | null;
}
export function GetVaultMarketPaperResponseWeekFromJSON(json: any): GetVaultMarketPaperResponseWeek {
	return GetVaultMarketPaperResponseWeekFromJSONTyped(json, false);
}
export function GetVaultMarketPaperResponseWeekFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperResponseWeek {
	if (json == null) return json;
	return {
		'week': json['week'],
		'startEquityCents': json['startEquityCents'],
		'fills': json['fills'],
		'resetInWeek': json['resetInWeek'],
		'returnBps': json['returnBps'] ?? undefined,
	};
}
export function GetVaultMarketPaperResponseWeekToJSON(value?: GetVaultMarketPaperResponseWeek | null): any {
	if (value == null) return value;
	return {
		'week': value.week,
		'startEquityCents': value.startEquityCents,
		'fills': value.fills,
		'resetInWeek': value.resetInWeek,
		'returnBps': value.returnBps,
	};
}
