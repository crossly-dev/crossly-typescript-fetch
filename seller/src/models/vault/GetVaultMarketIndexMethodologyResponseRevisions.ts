export interface GetVaultMarketIndexMethodologyResponseRevisions {
	provisionalWeeks: number;
	restateOverBps: number;
	settlementSeries: string;
}
export function GetVaultMarketIndexMethodologyResponseRevisionsFromJSON(json: any): GetVaultMarketIndexMethodologyResponseRevisions {
	return GetVaultMarketIndexMethodologyResponseRevisionsFromJSONTyped(json, false);
}
export function GetVaultMarketIndexMethodologyResponseRevisionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponseRevisions {
	if (json == null) return json;
	return {
		'provisionalWeeks': json['provisionalWeeks'],
		'restateOverBps': json['restateOverBps'],
		'settlementSeries': json['settlementSeries'],
	};
}
export function GetVaultMarketIndexMethodologyResponseRevisionsToJSON(value?: GetVaultMarketIndexMethodologyResponseRevisions | null): any {
	if (value == null) return value;
	return {
		'provisionalWeeks': value.provisionalWeeks,
		'restateOverBps': value.restateOverBps,
		'settlementSeries': value.settlementSeries,
	};
}
