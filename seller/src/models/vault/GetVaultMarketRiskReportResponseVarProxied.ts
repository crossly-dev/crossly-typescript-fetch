export interface GetVaultMarketRiskReportResponseVarProxied {
	bookKey: string;
	title: string;
	ownDays: number;
	index?: string | null;
}
export function GetVaultMarketRiskReportResponseVarProxiedFromJSON(json: any): GetVaultMarketRiskReportResponseVarProxied {
	return GetVaultMarketRiskReportResponseVarProxiedFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseVarProxiedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseVarProxied {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'title': json['title'],
		'ownDays': json['ownDays'],
		'index': json['index'] ?? undefined,
	};
}
export function GetVaultMarketRiskReportResponseVarProxiedToJSON(value?: GetVaultMarketRiskReportResponseVarProxied | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'title': value.title,
		'ownDays': value.ownDays,
		'index': value.index,
	};
}
