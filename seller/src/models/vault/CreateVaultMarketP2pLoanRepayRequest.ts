export interface CreateVaultMarketP2pLoanRepayRequest {
	requestId?: string;
	amountCents?: number | null;
}
export function CreateVaultMarketP2pLoanRepayRequestFromJSON(json: any): CreateVaultMarketP2pLoanRepayRequest {
	return CreateVaultMarketP2pLoanRepayRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketP2pLoanRepayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pLoanRepayRequest {
	if (json == null) return json;
	return {
		'requestId': json['requestId'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
	};
}
export function CreateVaultMarketP2pLoanRepayRequestToJSON(value?: CreateVaultMarketP2pLoanRepayRequest | null): any {
	if (value == null) return value;
	return {
		'requestId': value.requestId,
		'amountCents': value.amountCents,
	};
}
