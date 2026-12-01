export interface CreateVaultMarketPredictionCommentResponseAuthor {
	name?: string | null;
	forecasterId?: string | null;
	holds?: string | null;
}
export function CreateVaultMarketPredictionCommentResponseAuthorFromJSON(json: any): CreateVaultMarketPredictionCommentResponseAuthor {
	return CreateVaultMarketPredictionCommentResponseAuthorFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionCommentResponseAuthorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionCommentResponseAuthor {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'forecasterId': json['forecasterId'] ?? undefined,
		'holds': json['holds'] ?? undefined,
	};
}
export function CreateVaultMarketPredictionCommentResponseAuthorToJSON(value?: CreateVaultMarketPredictionCommentResponseAuthor | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'forecasterId': value.forecasterId,
		'holds': value.holds,
	};
}
