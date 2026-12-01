export interface GetBuyerVaultMarketOptionChainResponseRowsCall {
	bidCents?: number | null;
	askCents?: number | null;
	bidQtyMilli?: number | null;
	askQtyMilli?: number | null;
	theoCents?: number | null;
	iv?: number | null;
	ivSource?: string | null;
	greeks?: { [key: string]: any; } | null;
	tradable: boolean;
	id: string;
	symbol: string;
	type: GetBuyerVaultMarketOptionChainResponseRowsCallTypeEnum;
	strikeCents: number;
	expiryDay: string;
	expiresAt: string;
	cycle: GetBuyerVaultMarketOptionChainResponseRowsCallCycleEnum;
	status: GetBuyerVaultMarketOptionChainResponseRowsCallStatusEnum;
	lastPriceCents?: number | null;
	openInterestMilli: number;
	partnerSymbol?: string | null;
	seriesId: string;
	underlyingKind: GetBuyerVaultMarketOptionChainResponseRowsCallUnderlyingKindEnum;
	underlying: string;
	underlyingName: string;
	code: string;
}
export enum GetBuyerVaultMarketOptionChainResponseRowsCallTypeEnum {
	Put = 'put',
	Call = 'call'
}/**
*/
export enum GetBuyerVaultMarketOptionChainResponseRowsCallCycleEnum {
	Weekly = 'weekly',
	Monthly = 'monthly'
}/**
*/
export enum GetBuyerVaultMarketOptionChainResponseRowsCallStatusEnum {
	Expired = 'expired',
	Open = 'open',
	Delisted = 'delisted',
	Settled = 'settled',
	Frozen = 'frozen'
}/**
*/
export enum GetBuyerVaultMarketOptionChainResponseRowsCallUnderlyingKindEnum {
	Key = 'key',
	Share = 'share',
	Index = 'index'
}
export function GetBuyerVaultMarketOptionChainResponseRowsCallFromJSON(json: any): GetBuyerVaultMarketOptionChainResponseRowsCall {
	return GetBuyerVaultMarketOptionChainResponseRowsCallFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionChainResponseRowsCallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionChainResponseRowsCall {
	if (json == null) return json;
	return {
		'bidCents': json['bidCents'] ?? undefined,
		'askCents': json['askCents'] ?? undefined,
		'bidQtyMilli': json['bidQtyMilli'] ?? undefined,
		'askQtyMilli': json['askQtyMilli'] ?? undefined,
		'theoCents': json['theoCents'] ?? undefined,
		'iv': json['iv'] ?? undefined,
		'ivSource': json['ivSource'] ?? undefined,
		'greeks': json['greeks'] ?? undefined,
		'tradable': json['tradable'],
		'id': json['id'],
		'symbol': json['symbol'],
		'type': json['type'],
		'strikeCents': json['strikeCents'],
		'expiryDay': json['expiryDay'],
		'expiresAt': json['expiresAt'],
		'cycle': json['cycle'],
		'status': json['status'],
		'lastPriceCents': json['lastPriceCents'] ?? undefined,
		'openInterestMilli': json['openInterestMilli'],
		'partnerSymbol': json['partnerSymbol'] ?? undefined,
		'seriesId': json['seriesId'],
		'underlyingKind': json['underlyingKind'],
		'underlying': json['underlying'],
		'underlyingName': json['underlyingName'],
		'code': json['code'],
	};
}
export function GetBuyerVaultMarketOptionChainResponseRowsCallToJSON(value?: GetBuyerVaultMarketOptionChainResponseRowsCall | null): any {
	if (value == null) return value;
	return {
		'bidCents': value.bidCents,
		'askCents': value.askCents,
		'bidQtyMilli': value.bidQtyMilli,
		'askQtyMilli': value.askQtyMilli,
		'theoCents': value.theoCents,
		'iv': value.iv,
		'ivSource': value.ivSource,
		'greeks': value.greeks,
		'tradable': value.tradable,
		'id': value.id,
		'symbol': value.symbol,
		'type': value.type,
		'strikeCents': value.strikeCents,
		'expiryDay': value.expiryDay,
		'expiresAt': value.expiresAt,
		'cycle': value.cycle,
		'status': value.status,
		'lastPriceCents': value.lastPriceCents,
		'openInterestMilli': value.openInterestMilli,
		'partnerSymbol': value.partnerSymbol,
		'seriesId': value.seriesId,
		'underlyingKind': value.underlyingKind,
		'underlying': value.underlying,
		'underlyingName': value.underlyingName,
		'code': value.code,
	};
}
