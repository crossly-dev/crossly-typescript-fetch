export interface GetVaultMarketTcaByOrderIdResponseImplementationShortfall {
	executedBps?: number | null;
	opportunityBps?: number | null;
	totalBps?: number | null;
	endMarkCents?: number | null;
	note?: string | null;
}
export function GetVaultMarketTcaByOrderIdResponseImplementationShortfallFromJSON(json: any): GetVaultMarketTcaByOrderIdResponseImplementationShortfall {
	return GetVaultMarketTcaByOrderIdResponseImplementationShortfallFromJSONTyped(json, false);
}
export function GetVaultMarketTcaByOrderIdResponseImplementationShortfallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaByOrderIdResponseImplementationShortfall {
	if (json == null) return json;
	return {
		'executedBps': json['executedBps'] ?? undefined,
		'opportunityBps': json['opportunityBps'] ?? undefined,
		'totalBps': json['totalBps'] ?? undefined,
		'endMarkCents': json['endMarkCents'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function GetVaultMarketTcaByOrderIdResponseImplementationShortfallToJSON(value?: GetVaultMarketTcaByOrderIdResponseImplementationShortfall | null): any {
	if (value == null) return value;
	return {
		'executedBps': value.executedBps,
		'opportunityBps': value.opportunityBps,
		'totalBps': value.totalBps,
		'endMarkCents': value.endMarkCents,
		'note': value.note,
	};
}
