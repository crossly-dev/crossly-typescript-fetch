export interface CreateVaultMarketPredictionProposalCheckResponse {
	ok: boolean;
	problems: Array<string>;
	underlyingName?: string | null;
	referenceValue?: number | null;
}
export function CreateVaultMarketPredictionProposalCheckResponseFromJSON(json: any): CreateVaultMarketPredictionProposalCheckResponse {
	return CreateVaultMarketPredictionProposalCheckResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionProposalCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionProposalCheckResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'problems': json['problems'],
		'underlyingName': json['underlyingName'] ?? undefined,
		'referenceValue': json['referenceValue'] ?? undefined,
	};
}
export function CreateVaultMarketPredictionProposalCheckResponseToJSON(value?: CreateVaultMarketPredictionProposalCheckResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'problems': value.problems,
		'underlyingName': value.underlyingName,
		'referenceValue': value.referenceValue,
	};
}
