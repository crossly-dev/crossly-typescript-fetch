export interface ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor {
	name?: string | null;
	forecasterId?: string | null;
	holds?: string | null;
}
export function ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSON(json: any): ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor {
	return ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'forecasterId': json['forecasterId'] ?? undefined,
		'holds': json['holds'] ?? undefined,
	};
}
export function ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorToJSON(value?: ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'forecasterId': value.forecasterId,
		'holds': value.holds,
	};
}
