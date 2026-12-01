export interface GetBuyerVaultMarketShareSeryHistoryResponseAppraisals {
	id: string;
	cents: number;
	source: string;
	appraiser?: string | null;
	statementId?: string | null;
	hash?: string | null;
	note?: string | null;
	appraisedAt: string;
}
export function GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSON(json: any): GetBuyerVaultMarketShareSeryHistoryResponseAppraisals {
	return GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryHistoryResponseAppraisals {
	if (json == null) return json;
	return {
		'id': json['id'],
		'cents': json['cents'],
		'source': json['source'],
		'appraiser': json['appraiser'] ?? undefined,
		'statementId': json['statementId'] ?? undefined,
		'hash': json['hash'] ?? undefined,
		'note': json['note'] ?? undefined,
		'appraisedAt': json['appraisedAt'],
	};
}
export function GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsToJSON(value?: GetBuyerVaultMarketShareSeryHistoryResponseAppraisals | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'cents': value.cents,
		'source': value.source,
		'appraiser': value.appraiser,
		'statementId': value.statementId,
		'hash': value.hash,
		'note': value.note,
		'appraisedAt': value.appraisedAt,
	};
}
