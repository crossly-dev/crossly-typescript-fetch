export interface GetVaultMarketTaxResponseSharesSales {
	acquiredAt?: string | null;
	disposedAt: string;
	seriesId: string;
	code: string;
	how: GetVaultMarketTaxResponseSharesSalesHowEnum;
	shares: number;
	proceedsCents: number;
	basisCents?: number | null;
	gainCents?: number | null;
	term?: GetVaultMarketTaxResponseSharesSalesTermEnum;
}
export enum GetVaultMarketTaxResponseSharesSalesHowEnum {
	Buy = 'buy',
	Sell = 'sell',
	GiftIn = 'gift_in',
	GiftOut = 'gift_out',
	Subscribe = 'subscribe',
	Retained = 'retained',
	TodIn = 'tod_in',
	Exit = 'exit',
	TodOut = 'tod_out'
}/**
*/
export enum GetVaultMarketTaxResponseSharesSalesTermEnum {
	Short = 'short',
	Long = 'long'
}
export function GetVaultMarketTaxResponseSharesSalesFromJSON(json: any): GetVaultMarketTaxResponseSharesSales {
	return GetVaultMarketTaxResponseSharesSalesFromJSONTyped(json, false);
}
export function GetVaultMarketTaxResponseSharesSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseSharesSales {
	if (json == null) return json;
	return {
		'acquiredAt': json['acquiredAt'] ?? undefined,
		'disposedAt': json['disposedAt'],
		'seriesId': json['seriesId'],
		'code': json['code'],
		'how': json['how'],
		'shares': json['shares'],
		'proceedsCents': json['proceedsCents'],
		'basisCents': json['basisCents'] ?? undefined,
		'gainCents': json['gainCents'] ?? undefined,
		'term': json['term'] ?? undefined,
	};
}
export function GetVaultMarketTaxResponseSharesSalesToJSON(value?: GetVaultMarketTaxResponseSharesSales | null): any {
	if (value == null) return value;
	return {
		'acquiredAt': value.acquiredAt,
		'disposedAt': value.disposedAt,
		'seriesId': value.seriesId,
		'code': value.code,
		'how': value.how,
		'shares': value.shares,
		'proceedsCents': value.proceedsCents,
		'basisCents': value.basisCents,
		'gainCents': value.gainCents,
		'term': value.term,
	};
}
