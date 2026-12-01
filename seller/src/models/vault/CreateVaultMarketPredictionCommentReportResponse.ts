export interface CreateVaultMarketPredictionCommentReportResponse {
	ok: boolean;
	reported: boolean;
}
export function CreateVaultMarketPredictionCommentReportResponseFromJSON(json: any): CreateVaultMarketPredictionCommentReportResponse {
	return CreateVaultMarketPredictionCommentReportResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionCommentReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionCommentReportResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'reported': json['reported'],
	};
}
export function CreateVaultMarketPredictionCommentReportResponseToJSON(value?: CreateVaultMarketPredictionCommentReportResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'reported': value.reported,
	};
}
