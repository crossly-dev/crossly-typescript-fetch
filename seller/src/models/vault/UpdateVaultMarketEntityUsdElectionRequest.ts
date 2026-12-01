export interface UpdateVaultMarketEntityUsdElectionRequest {
	usdOnly: boolean;
}
export function UpdateVaultMarketEntityUsdElectionRequestFromJSON(json: any): UpdateVaultMarketEntityUsdElectionRequest {
	return UpdateVaultMarketEntityUsdElectionRequestFromJSONTyped(json, false);
}
export function UpdateVaultMarketEntityUsdElectionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketEntityUsdElectionRequest {
	if (json == null) return json;
	return {
		'usdOnly': json['usdOnly'],
	};
}
export function UpdateVaultMarketEntityUsdElectionRequestToJSON(value?: UpdateVaultMarketEntityUsdElectionRequest | null): any {
	if (value == null) return value;
	return {
		'usdOnly': value.usdOnly,
	};
}
