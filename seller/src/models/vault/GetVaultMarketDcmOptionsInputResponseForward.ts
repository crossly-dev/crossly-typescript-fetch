export interface GetVaultMarketDcmOptionsInputResponseForward {
	value?: number | null;
	source: GetVaultMarketDcmOptionsInputResponseForwardSourceEnum;
	symbol?: string | null;
}
export enum GetVaultMarketDcmOptionsInputResponseForwardSourceEnum {
	None = 'none',
	PartnerMark = 'partner_mark',
	CrosslyClose = 'crossly_close'
}
export function GetVaultMarketDcmOptionsInputResponseForwardFromJSON(json: any): GetVaultMarketDcmOptionsInputResponseForward {
	return GetVaultMarketDcmOptionsInputResponseForwardFromJSONTyped(json, false);
}
export function GetVaultMarketDcmOptionsInputResponseForwardFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmOptionsInputResponseForward {
	if (json == null) return json;
	return {
		'value': json['value'] ?? undefined,
		'source': json['source'],
		'symbol': json['symbol'] ?? undefined,
	};
}
export function GetVaultMarketDcmOptionsInputResponseForwardToJSON(value?: GetVaultMarketDcmOptionsInputResponseForward | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'source': value.source,
		'symbol': value.symbol,
	};
}
