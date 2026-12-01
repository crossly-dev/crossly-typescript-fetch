export interface GetVaultMarketPopReportResponseProvider {
	connected: boolean;
}
export function GetVaultMarketPopReportResponseProviderFromJSON(json: any): GetVaultMarketPopReportResponseProvider {
	return GetVaultMarketPopReportResponseProviderFromJSONTyped(json, false);
}
export function GetVaultMarketPopReportResponseProviderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPopReportResponseProvider {
	if (json == null) return json;
	return {
		'connected': json['connected'],
	};
}
export function GetVaultMarketPopReportResponseProviderToJSON(value?: GetVaultMarketPopReportResponseProvider | null): any {
	if (value == null) return value;
	return {
		'connected': value.connected,
	};
}
