export interface CreateVaultMarketP2pLoanRefinanceRequest {
	requestId?: string;
	maxPayoffCents?: number | null;
}
export function CreateVaultMarketP2pLoanRefinanceRequestFromJSON(json: any): CreateVaultMarketP2pLoanRefinanceRequest {
	return CreateVaultMarketP2pLoanRefinanceRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketP2pLoanRefinanceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pLoanRefinanceRequest {
	if (json == null) return json;
	return {
		'requestId': json['requestId'] ?? undefined,
		'maxPayoffCents': json['maxPayoffCents'] ?? undefined,
	};
}
export function CreateVaultMarketP2pLoanRefinanceRequestToJSON(value?: CreateVaultMarketP2pLoanRefinanceRequest | null): any {
	if (value == null) return value;
	return {
		'requestId': value.requestId,
		'maxPayoffCents': value.maxPayoffCents,
	};
}
