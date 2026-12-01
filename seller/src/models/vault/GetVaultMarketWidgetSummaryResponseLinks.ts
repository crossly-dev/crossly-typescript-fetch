export interface GetVaultMarketWidgetSummaryResponseLinks {
	appPath: string;
	webUrl: string;
}
export function GetVaultMarketWidgetSummaryResponseLinksFromJSON(json: any): GetVaultMarketWidgetSummaryResponseLinks {
	return GetVaultMarketWidgetSummaryResponseLinksFromJSONTyped(json, false);
}
export function GetVaultMarketWidgetSummaryResponseLinksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetSummaryResponseLinks {
	if (json == null) return json;
	return {
		'appPath': json['appPath'],
		'webUrl': json['webUrl'],
	};
}
export function GetVaultMarketWidgetSummaryResponseLinksToJSON(value?: GetVaultMarketWidgetSummaryResponseLinks | null): any {
	if (value == null) return value;
	return {
		'appPath': value.appPath,
		'webUrl': value.webUrl,
	};
}
