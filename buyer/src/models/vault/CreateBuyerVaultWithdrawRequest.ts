export interface CreateBuyerVaultWithdrawRequest {
	speed?: CreateBuyerVaultWithdrawRequestSpeedEnum;
}
export enum CreateBuyerVaultWithdrawRequestSpeedEnum {
	Standard = 'standard',
	Expedited = 'expedited'
}
export function CreateBuyerVaultWithdrawRequestFromJSON(json: any): CreateBuyerVaultWithdrawRequest {
	return CreateBuyerVaultWithdrawRequestFromJSONTyped(json, false);
}
export function CreateBuyerVaultWithdrawRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultWithdrawRequest {
	if (json == null) return json;
	return {
		'speed': json['speed'] ?? undefined,
	};
}
export function CreateBuyerVaultWithdrawRequestToJSON(value?: CreateBuyerVaultWithdrawRequest | null): any {
	if (value == null) return value;
	return {
		'speed': value.speed,
	};
}
