export interface CreateVaultMarketP2pOfferTakeRequest {
	vaultItemId: string;
	requestId?: string;
}
export function CreateVaultMarketP2pOfferTakeRequestFromJSON(json: any): CreateVaultMarketP2pOfferTakeRequest {
	return CreateVaultMarketP2pOfferTakeRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketP2pOfferTakeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pOfferTakeRequest {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'requestId': json['requestId'] ?? undefined,
	};
}
export function CreateVaultMarketP2pOfferTakeRequestToJSON(value?: CreateVaultMarketP2pOfferTakeRequest | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'requestId': value.requestId,
	};
}
