export interface GetVaultMarketDcmContractResponseContract {
	symbol: string;
	name?: string | null;
	kind: GetVaultMarketDcmContractResponseContractKindEnum;
	indexSlug?: string | null;
	multiplier?: number | null;
	tick?: number | null;
	expiry?: string | null;
	strike?: number | null;
	optionType?: GetVaultMarketDcmContractResponseContractOptionTypeEnum;
	underlying?: string | null;
	status: string;
	fetchedAt: string;
}
export enum GetVaultMarketDcmContractResponseContractKindEnum {
	Option = 'option',
	Perp = 'perp',
	Future = 'future'
}/**
*/
export enum GetVaultMarketDcmContractResponseContractOptionTypeEnum {
	Put = 'put',
	Call = 'call'
}
export function GetVaultMarketDcmContractResponseContractFromJSON(json: any): GetVaultMarketDcmContractResponseContract {
	return GetVaultMarketDcmContractResponseContractFromJSONTyped(json, false);
}
export function GetVaultMarketDcmContractResponseContractFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractResponseContract {
	if (json == null) return json;
	return {
		'symbol': json['symbol'],
		'name': json['name'] ?? undefined,
		'kind': json['kind'],
		'indexSlug': json['indexSlug'] ?? undefined,
		'multiplier': json['multiplier'] ?? undefined,
		'tick': json['tick'] ?? undefined,
		'expiry': json['expiry'] ?? undefined,
		'strike': json['strike'] ?? undefined,
		'optionType': json['optionType'] ?? undefined,
		'underlying': json['underlying'] ?? undefined,
		'status': json['status'],
		'fetchedAt': json['fetchedAt'],
	};
}
export function GetVaultMarketDcmContractResponseContractToJSON(value?: GetVaultMarketDcmContractResponseContract | null): any {
	if (value == null) return value;
	return {
		'symbol': value.symbol,
		'name': value.name,
		'kind': value.kind,
		'indexSlug': value.indexSlug,
		'multiplier': value.multiplier,
		'tick': value.tick,
		'expiry': value.expiry,
		'strike': value.strike,
		'optionType': value.optionType,
		'underlying': value.underlying,
		'status': value.status,
		'fetchedAt': value.fetchedAt,
	};
}
