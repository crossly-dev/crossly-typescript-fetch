export interface CreateBuyerVaultListResponseData {
	askId: string;
	matched: boolean;
}
export function CreateBuyerVaultListResponseDataFromJSON(json: any): CreateBuyerVaultListResponseData {
	return CreateBuyerVaultListResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerVaultListResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultListResponseData {
	if (json == null) return json;
	return {
		'askId': json['askId'],
		'matched': json['matched'],
	};
}
export function CreateBuyerVaultListResponseDataToJSON(value?: CreateBuyerVaultListResponseData | null): any {
	if (value == null) return value;
	return {
		'askId': value.askId,
		'matched': value.matched,
	};
}
