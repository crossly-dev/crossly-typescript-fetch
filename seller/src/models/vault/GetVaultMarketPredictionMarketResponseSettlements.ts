export interface GetVaultMarketPredictionMarketResponseSettlements {
	id: string;
	marketId: string;
	outcome: GetVaultMarketPredictionMarketResponseSettlementsOutcomeEnum;
	value?: number | null;
	reason: string;
	source: { [key: string]: any; };
	rulesHash: string;
	supersedes?: string | null;
	computedBy: string;
	prevHash: string;
	hash: string;
	at: string;
	review?: string | null;
	disputeUntil?: string | null;
	disputeReason?: string | null;
	decisionNote?: string | null;
}
export enum GetVaultMarketPredictionMarketResponseSettlementsOutcomeEnum {
	Void = 'void',
	No = 'no',
	Yes = 'yes'
}
export function GetVaultMarketPredictionMarketResponseSettlementsFromJSON(json: any): GetVaultMarketPredictionMarketResponseSettlements {
	return GetVaultMarketPredictionMarketResponseSettlementsFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionMarketResponseSettlementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketResponseSettlements {
	if (json == null) return json;
	return {
		'id': json['id'],
		'marketId': json['marketId'],
		'outcome': json['outcome'],
		'value': json['value'] ?? undefined,
		'reason': json['reason'],
		'source': json['source'],
		'rulesHash': json['rulesHash'],
		'supersedes': json['supersedes'] ?? undefined,
		'computedBy': json['computedBy'],
		'prevHash': json['prevHash'],
		'hash': json['hash'],
		'at': json['at'],
		'review': json['review'] ?? undefined,
		'disputeUntil': json['disputeUntil'] ?? undefined,
		'disputeReason': json['disputeReason'] ?? undefined,
		'decisionNote': json['decisionNote'] ?? undefined,
	};
}
export function GetVaultMarketPredictionMarketResponseSettlementsToJSON(value?: GetVaultMarketPredictionMarketResponseSettlements | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'marketId': value.marketId,
		'outcome': value.outcome,
		'value': value.value,
		'reason': value.reason,
		'source': value.source,
		'rulesHash': value.rulesHash,
		'supersedes': value.supersedes,
		'computedBy': value.computedBy,
		'prevHash': value.prevHash,
		'hash': value.hash,
		'at': value.at,
		'review': value.review,
		'disputeUntil': value.disputeUntil,
		'disputeReason': value.disputeReason,
		'decisionNote': value.decisionNote,
	};
}
