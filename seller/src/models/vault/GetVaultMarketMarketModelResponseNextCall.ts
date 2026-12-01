export interface GetVaultMarketMarketModelResponseNextCall {
	kind: GetVaultMarketMarketModelResponseNextCallKindEnum;
	closesAt: string;
}
export enum GetVaultMarketMarketModelResponseNextCallKindEnum {
	Daily = 'daily',
	Open = 'open',
	BuyIn = 'buy_in',
	SellOff = 'sell_off',
	Reopen = 'reopen',
	Periodic = 'periodic'
}
export function GetVaultMarketMarketModelResponseNextCallFromJSON(json: any): GetVaultMarketMarketModelResponseNextCall {
	return GetVaultMarketMarketModelResponseNextCallFromJSONTyped(json, false);
}
export function GetVaultMarketMarketModelResponseNextCallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketModelResponseNextCall {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'closesAt': json['closesAt'],
	};
}
export function GetVaultMarketMarketModelResponseNextCallToJSON(value?: GetVaultMarketMarketModelResponseNextCall | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'closesAt': value.closesAt,
	};
}
