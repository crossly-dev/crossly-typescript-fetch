export interface CreateVaultMarketLoanRecallResponse {
	recallDueAt: string;
}
export function CreateVaultMarketLoanRecallResponseFromJSON(json: any): CreateVaultMarketLoanRecallResponse {
	return CreateVaultMarketLoanRecallResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketLoanRecallResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketLoanRecallResponse {
	if (json == null) return json;
	return {
		'recallDueAt': json['recallDueAt'],
	};
}
export function CreateVaultMarketLoanRecallResponseToJSON(value?: CreateVaultMarketLoanRecallResponse | null): any {
	if (value == null) return value;
	return {
		'recallDueAt': value.recallDueAt,
	};
}
