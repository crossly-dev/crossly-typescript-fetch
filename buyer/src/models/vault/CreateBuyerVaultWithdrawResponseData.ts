export interface CreateBuyerVaultWithdrawResponseData {
	ok: boolean;
	feeCents: number;
}
export function CreateBuyerVaultWithdrawResponseDataFromJSON(json: any): CreateBuyerVaultWithdrawResponseData {
	return CreateBuyerVaultWithdrawResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerVaultWithdrawResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultWithdrawResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'feeCents': json['feeCents'],
	};
}
export function CreateBuyerVaultWithdrawResponseDataToJSON(value?: CreateBuyerVaultWithdrawResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'feeCents': value.feeCents,
	};
}
