export interface CreateFundingPayVaultFeeRequest {
	vaultItemId: string;
	speed?: CreateFundingPayVaultFeeRequestSpeedEnum;
}
export enum CreateFundingPayVaultFeeRequestSpeedEnum {
	Standard = 'standard',
	Expedited = 'expedited'
}
export function CreateFundingPayVaultFeeRequestFromJSON(json: any): CreateFundingPayVaultFeeRequest {
	return CreateFundingPayVaultFeeRequestFromJSONTyped(json, false);
}
export function CreateFundingPayVaultFeeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayVaultFeeRequest {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'speed': json['speed'] ?? undefined,
	};
}
export function CreateFundingPayVaultFeeRequestToJSON(value?: CreateFundingPayVaultFeeRequest | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'speed': value.speed,
	};
}
