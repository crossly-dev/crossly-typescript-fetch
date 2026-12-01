export interface CreateDiscountCodePauseAllRequest {
	paused: boolean;
}
export function CreateDiscountCodePauseAllRequestFromJSON(json: any): CreateDiscountCodePauseAllRequest {
	return CreateDiscountCodePauseAllRequestFromJSONTyped(json, false);
}
export function CreateDiscountCodePauseAllRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodePauseAllRequest {
	if (json == null) return json;
	return {
		'paused': json['paused'],
	};
}
export function CreateDiscountCodePauseAllRequestToJSON(value?: CreateDiscountCodePauseAllRequest | null): any {
	if (value == null) return value;
	return {
		'paused': value.paused,
	};
}
