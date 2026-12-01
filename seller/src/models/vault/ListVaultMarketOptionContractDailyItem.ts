export interface ListVaultMarketOptionContractDailyItem {
	day: string;
	priceCents: number;
	method: string;
	iv?: number | null;
	underlyingCents?: number | null;
	openInterestMilli: number;
	volumeMilli: number;
	hash: string;
}
export function ListVaultMarketOptionContractDailyItemFromJSON(json: any): ListVaultMarketOptionContractDailyItem {
	return ListVaultMarketOptionContractDailyItemFromJSONTyped(json, false);
}
export function ListVaultMarketOptionContractDailyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionContractDailyItem {
	if (json == null) return json;
	return {
		'day': json['day'],
		'priceCents': json['priceCents'],
		'method': json['method'],
		'iv': json['iv'] ?? undefined,
		'underlyingCents': json['underlyingCents'] ?? undefined,
		'openInterestMilli': json['openInterestMilli'],
		'volumeMilli': json['volumeMilli'],
		'hash': json['hash'],
	};
}
export function ListVaultMarketOptionContractDailyItemToJSON(value?: ListVaultMarketOptionContractDailyItem | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'priceCents': value.priceCents,
		'method': value.method,
		'iv': value.iv,
		'underlyingCents': value.underlyingCents,
		'openInterestMilli': value.openInterestMilli,
		'volumeMilli': value.volumeMilli,
		'hash': value.hash,
	};
}
