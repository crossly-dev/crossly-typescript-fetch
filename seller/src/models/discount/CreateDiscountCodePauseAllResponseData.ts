export interface CreateDiscountCodePauseAllResponseData {
	changed: number;
}
export function CreateDiscountCodePauseAllResponseDataFromJSON(json: any): CreateDiscountCodePauseAllResponseData {
	return CreateDiscountCodePauseAllResponseDataFromJSONTyped(json, false);
}
export function CreateDiscountCodePauseAllResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodePauseAllResponseData {
	if (json == null) return json;
	return {
		'changed': json['changed'],
	};
}
export function CreateDiscountCodePauseAllResponseDataToJSON(value?: CreateDiscountCodePauseAllResponseData | null): any {
	if (value == null) return value;
	return {
		'changed': value.changed,
	};
}
