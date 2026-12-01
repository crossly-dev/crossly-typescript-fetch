export interface UpdateVaultMarketTodBeneficiaryResponse {
	beneficiaries: number;
	removed: number;
}
export function UpdateVaultMarketTodBeneficiaryResponseFromJSON(json: any): UpdateVaultMarketTodBeneficiaryResponse {
	return UpdateVaultMarketTodBeneficiaryResponseFromJSONTyped(json, false);
}
export function UpdateVaultMarketTodBeneficiaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketTodBeneficiaryResponse {
	if (json == null) return json;
	return {
		'beneficiaries': json['beneficiaries'],
		'removed': json['removed'],
	};
}
export function UpdateVaultMarketTodBeneficiaryResponseToJSON(value?: UpdateVaultMarketTodBeneficiaryResponse | null): any {
	if (value == null) return value;
	return {
		'beneficiaries': value.beneficiaries,
		'removed': value.removed,
	};
}
