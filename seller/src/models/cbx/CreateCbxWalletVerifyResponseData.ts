export interface CreateCbxWalletVerifyResponseData {
	verified: boolean;
}
export function CreateCbxWalletVerifyResponseDataFromJSON(json: any): CreateCbxWalletVerifyResponseData {
	return CreateCbxWalletVerifyResponseDataFromJSONTyped(json, false);
}
export function CreateCbxWalletVerifyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletVerifyResponseData {
	if (json == null) return json;
	return {
		'verified': json['verified'],
	};
}
export function CreateCbxWalletVerifyResponseDataToJSON(value?: CreateCbxWalletVerifyResponseData | null): any {
	if (value == null) return value;
	return {
		'verified': value.verified,
	};
}
