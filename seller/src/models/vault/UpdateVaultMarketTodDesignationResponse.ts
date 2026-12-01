export interface UpdateVaultMarketTodDesignationResponse {
	vaultItemId: string;
	beneficiaryId?: string | null;
}
export function UpdateVaultMarketTodDesignationResponseFromJSON(json: any): UpdateVaultMarketTodDesignationResponse {
	return UpdateVaultMarketTodDesignationResponseFromJSONTyped(json, false);
}
export function UpdateVaultMarketTodDesignationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketTodDesignationResponse {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'beneficiaryId': json['beneficiaryId'] ?? undefined,
	};
}
export function UpdateVaultMarketTodDesignationResponseToJSON(value?: UpdateVaultMarketTodDesignationResponse | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'beneficiaryId': value.beneficiaryId,
	};
}
