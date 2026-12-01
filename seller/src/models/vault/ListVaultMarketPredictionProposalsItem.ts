export interface ListVaultMarketPredictionProposalsItem {
	earns: string;
	userId?: string | null;
	reviewedBy?: string | null;
	id: string;
	underlyingKind: ListVaultMarketPredictionProposalsItemUnderlyingKindEnum;
	underlyingRef: string;
	underlyingName?: string | null;
	shape: ListVaultMarketPredictionProposalsItemShapeEnum;
	strike?: number | null;
	strikeLow?: number | null;
	strikeHigh?: number | null;
	expiryDay: string;
	note?: string | null;
	referenceValue?: number | null;
	problems: Array<string>;
	status: ListVaultMarketPredictionProposalsItemStatusEnum;
	decisionNote?: string | null;
	reviewedAt?: string | null;
	marketId?: string | null;
	seriesId?: string | null;
	createdAt: string;
}
export enum ListVaultMarketPredictionProposalsItemUnderlyingKindEnum {
	Index = 'index',
	BookKey = 'book_key'
}/**
*/
export enum ListVaultMarketPredictionProposalsItemShapeEnum {
	Range = 'range',
	Bucket = 'bucket',
	CloseAbove = 'close_above',
	CloseBelow = 'close_below',
	Touch = 'touch',
	Outperform = 'outperform'
}/**
*/
export enum ListVaultMarketPredictionProposalsItemStatusEnum {
	Pending = 'pending',
	Listed = 'listed',
	Rejected = 'rejected',
	Approved = 'approved',
	Withdrawn = 'withdrawn'
}
export function ListVaultMarketPredictionProposalsItemFromJSON(json: any): ListVaultMarketPredictionProposalsItem {
	return ListVaultMarketPredictionProposalsItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionProposalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionProposalsItem {
	if (json == null) return json;
	return {
		'earns': json['earns'],
		'userId': json['userId'] ?? undefined,
		'reviewedBy': json['reviewedBy'] ?? undefined,
		'id': json['id'],
		'underlyingKind': json['underlyingKind'],
		'underlyingRef': json['underlyingRef'],
		'underlyingName': json['underlyingName'] ?? undefined,
		'shape': json['shape'],
		'strike': json['strike'] ?? undefined,
		'strikeLow': json['strikeLow'] ?? undefined,
		'strikeHigh': json['strikeHigh'] ?? undefined,
		'expiryDay': json['expiryDay'],
		'note': json['note'] ?? undefined,
		'referenceValue': json['referenceValue'] ?? undefined,
		'problems': json['problems'],
		'status': json['status'],
		'decisionNote': json['decisionNote'] ?? undefined,
		'reviewedAt': json['reviewedAt'] ?? undefined,
		'marketId': json['marketId'] ?? undefined,
		'seriesId': json['seriesId'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListVaultMarketPredictionProposalsItemToJSON(value?: ListVaultMarketPredictionProposalsItem | null): any {
	if (value == null) return value;
	return {
		'earns': value.earns,
		'userId': value.userId,
		'reviewedBy': value.reviewedBy,
		'id': value.id,
		'underlyingKind': value.underlyingKind,
		'underlyingRef': value.underlyingRef,
		'underlyingName': value.underlyingName,
		'shape': value.shape,
		'strike': value.strike,
		'strikeLow': value.strikeLow,
		'strikeHigh': value.strikeHigh,
		'expiryDay': value.expiryDay,
		'note': value.note,
		'referenceValue': value.referenceValue,
		'problems': value.problems,
		'status': value.status,
		'decisionNote': value.decisionNote,
		'reviewedAt': value.reviewedAt,
		'marketId': value.marketId,
		'seriesId': value.seriesId,
		'createdAt': value.createdAt,
	};
}
