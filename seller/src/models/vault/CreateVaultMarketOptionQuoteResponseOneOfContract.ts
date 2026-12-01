export interface CreateVaultMarketOptionQuoteResponseOneOfContract {
	id: string;
	symbol: string;
	type: CreateVaultMarketOptionQuoteResponseOneOfContractTypeEnum;
	strikeCents: number;
	expiryDay: string;
	expiresAt: string;
	cycle: CreateVaultMarketOptionQuoteResponseOneOfContractCycleEnum;
	status: CreateVaultMarketOptionQuoteResponseOneOfContractStatusEnum;
	lastPriceCents?: number | null;
	openInterestMilli: number;
	partnerSymbol?: string | null;
	seriesId: string;
	underlyingKind: CreateVaultMarketOptionQuoteResponseOneOfContractUnderlyingKindEnum;
	underlying: string;
	underlyingName: string;
	code: string;
}
export enum CreateVaultMarketOptionQuoteResponseOneOfContractTypeEnum {
	Put = 'put',
	Call = 'call'
}/**
*/
export enum CreateVaultMarketOptionQuoteResponseOneOfContractCycleEnum {
	Weekly = 'weekly',
	Monthly = 'monthly'
}/**
*/
export enum CreateVaultMarketOptionQuoteResponseOneOfContractStatusEnum {
	Expired = 'expired',
	Open = 'open',
	Delisted = 'delisted',
	Settled = 'settled',
	Frozen = 'frozen'
}/**
*/
export enum CreateVaultMarketOptionQuoteResponseOneOfContractUnderlyingKindEnum {
	Key = 'key',
	Share = 'share',
	Index = 'index'
}
export function CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON(json: any): CreateVaultMarketOptionQuoteResponseOneOfContract {
	return CreateVaultMarketOptionQuoteResponseOneOfContractFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionQuoteResponseOneOfContractFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionQuoteResponseOneOfContract {
	if (json == null) return json;
	return {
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
export function CreateVaultMarketOptionQuoteResponseOneOfContractToJSON(value?: CreateVaultMarketOptionQuoteResponseOneOfContract | null): any {
	if (value == null) return value;
	return {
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
