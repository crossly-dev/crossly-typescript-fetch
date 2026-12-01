export interface CreateVaultMarketPartnerBatchResponseCreated {
	depositId: string;
	vaultItemId: string;
	bookKey: string;
}
export function CreateVaultMarketPartnerBatchResponseCreatedFromJSON(json: any): CreateVaultMarketPartnerBatchResponseCreated {
	return CreateVaultMarketPartnerBatchResponseCreatedFromJSONTyped(json, false);
}
export function CreateVaultMarketPartnerBatchResponseCreatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPartnerBatchResponseCreated {
	if (json == null) return json;
	return {
		'depositId': json['depositId'],
		'vaultItemId': json['vaultItemId'],
		'bookKey': json['bookKey'],
	};
}
export function CreateVaultMarketPartnerBatchResponseCreatedToJSON(value?: CreateVaultMarketPartnerBatchResponseCreated | null): any {
	if (value == null) return value;
	return {
		'depositId': value.depositId,
		'vaultItemId': value.vaultItemId,
		'bookKey': value.bookKey,
	};
}
