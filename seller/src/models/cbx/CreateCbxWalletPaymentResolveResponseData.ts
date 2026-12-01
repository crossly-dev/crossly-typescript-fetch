export interface CreateCbxWalletPaymentResolveResponseData {
	resolved: boolean;
}
export function CreateCbxWalletPaymentResolveResponseDataFromJSON(json: any): CreateCbxWalletPaymentResolveResponseData {
	return CreateCbxWalletPaymentResolveResponseDataFromJSONTyped(json, false);
}
export function CreateCbxWalletPaymentResolveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentResolveResponseData {
	if (json == null) return json;
	return {
		'resolved': json['resolved'],
	};
}
export function CreateCbxWalletPaymentResolveResponseDataToJSON(value?: CreateCbxWalletPaymentResolveResponseData | null): any {
	if (value == null) return value;
	return {
		'resolved': value.resolved,
	};
}
