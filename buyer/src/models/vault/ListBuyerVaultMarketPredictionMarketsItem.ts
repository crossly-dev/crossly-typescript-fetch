import { ListBuyerVaultMarketPredictionMarketsItemProbability, ListBuyerVaultMarketPredictionMarketsItemProbabilityFromJSON, ListBuyerVaultMarketPredictionMarketsItemProbabilityToJSON } from './ListBuyerVaultMarketPredictionMarketsItemProbability.ts';
export interface ListBuyerVaultMarketPredictionMarketsItem {
	id: string;
	ticker: string;
	title: string;
	shape: string;
	underlyingKind: ListBuyerVaultMarketPredictionMarketsItemUnderlyingKindEnum;
	bookKey?: string | null;
	indexId?: string | null;
	indexBId?: string | null;
	underlyingName: string;
	underlyingNameB?: string | null;
	strike?: number | null;
	strikeLow?: number | null;
	strikeHigh?: number | null;
	unit: ListBuyerVaultMarketPredictionMarketsItemUnitEnum;
	strikeLabel?: string | null;
	eventId: string;
	seriesId: string;
	proposed: boolean;
	expiryDay: string;
	closesAt: string;
	status: string;
	haltedReason?: string | null;
	yesBidCents?: number | null;
	yesAskCents?: number | null;
	lastYesCents?: number | null;
	volumeContracts: number;
	openInterest: number;
	seriesCode: string;
	probability: ListBuyerVaultMarketPredictionMarketsItemProbability;
}
export enum ListBuyerVaultMarketPredictionMarketsItemUnderlyingKindEnum {
	Index = 'index',
	BookKey = 'book_key',
	CategoryPair = 'category_pair'
}/**
*/
export enum ListBuyerVaultMarketPredictionMarketsItemUnitEnum {
	Cents = 'cents',
	Points = 'points'
}
export function ListBuyerVaultMarketPredictionMarketsItemFromJSON(json: any): ListBuyerVaultMarketPredictionMarketsItem {
	return ListBuyerVaultMarketPredictionMarketsItemFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketPredictionMarketsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionMarketsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'ticker': json['ticker'],
		'title': json['title'],
		'shape': json['shape'],
		'underlyingKind': json['underlyingKind'],
		'bookKey': json['bookKey'] ?? undefined,
		'indexId': json['indexId'] ?? undefined,
		'indexBId': json['indexBId'] ?? undefined,
		'underlyingName': json['underlyingName'],
		'underlyingNameB': json['underlyingNameB'] ?? undefined,
		'strike': json['strike'] ?? undefined,
		'strikeLow': json['strikeLow'] ?? undefined,
		'strikeHigh': json['strikeHigh'] ?? undefined,
		'unit': json['unit'],
		'strikeLabel': json['strikeLabel'] ?? undefined,
		'eventId': json['eventId'],
		'seriesId': json['seriesId'],
		'proposed': json['proposed'],
		'expiryDay': json['expiryDay'],
		'closesAt': json['closesAt'],
		'status': json['status'],
		'haltedReason': json['haltedReason'] ?? undefined,
		'yesBidCents': json['yesBidCents'] ?? undefined,
		'yesAskCents': json['yesAskCents'] ?? undefined,
		'lastYesCents': json['lastYesCents'] ?? undefined,
		'volumeContracts': json['volumeContracts'],
		'openInterest': json['openInterest'],
		'seriesCode': json['seriesCode'],
		'probability': ListBuyerVaultMarketPredictionMarketsItemProbabilityFromJSON(json['probability']),
	};
}
export function ListBuyerVaultMarketPredictionMarketsItemToJSON(value?: ListBuyerVaultMarketPredictionMarketsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'ticker': value.ticker,
		'title': value.title,
		'shape': value.shape,
		'underlyingKind': value.underlyingKind,
		'bookKey': value.bookKey,
		'indexId': value.indexId,
		'indexBId': value.indexBId,
		'underlyingName': value.underlyingName,
		'underlyingNameB': value.underlyingNameB,
		'strike': value.strike,
		'strikeLow': value.strikeLow,
		'strikeHigh': value.strikeHigh,
		'unit': value.unit,
		'strikeLabel': value.strikeLabel,
		'eventId': value.eventId,
		'seriesId': value.seriesId,
		'proposed': value.proposed,
		'expiryDay': value.expiryDay,
		'closesAt': value.closesAt,
		'status': value.status,
		'haltedReason': value.haltedReason,
		'yesBidCents': value.yesBidCents,
		'yesAskCents': value.yesAskCents,
		'lastYesCents': value.lastYesCents,
		'volumeContracts': value.volumeContracts,
		'openInterest': value.openInterest,
		'seriesCode': value.seriesCode,
		'probability': ListBuyerVaultMarketPredictionMarketsItemProbabilityToJSON(value.probability),
	};
}
