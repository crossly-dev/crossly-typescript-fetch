export interface GetVaultMarketValuationStatementResponseVerify {
	url: string;
	qrDataUrl?: string | null;
}
export function GetVaultMarketValuationStatementResponseVerifyFromJSON(json: any): GetVaultMarketValuationStatementResponseVerify {
	return GetVaultMarketValuationStatementResponseVerifyFromJSONTyped(json, false);
}
export function GetVaultMarketValuationStatementResponseVerifyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementResponseVerify {
	if (json == null) return json;
	return {
		'url': json['url'],
		'qrDataUrl': json['qrDataUrl'] ?? undefined,
	};
}
export function GetVaultMarketValuationStatementResponseVerifyToJSON(value?: GetVaultMarketValuationStatementResponseVerify | null): any {
	if (value == null) return value;
	return {
		'url': value.url,
		'qrDataUrl': value.qrDataUrl,
	};
}
