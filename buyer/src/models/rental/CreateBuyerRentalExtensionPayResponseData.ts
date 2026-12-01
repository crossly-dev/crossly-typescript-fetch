export interface CreateBuyerRentalExtensionPayResponseData {
	clientSecret?: string | null;
	cents: number;
}
export function CreateBuyerRentalExtensionPayResponseDataFromJSON(json: any): CreateBuyerRentalExtensionPayResponseData {
	return CreateBuyerRentalExtensionPayResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerRentalExtensionPayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionPayResponseData {
	if (json == null) return json;
	return {
		'clientSecret': json['clientSecret'] ?? undefined,
		'cents': json['cents'],
	};
}
export function CreateBuyerRentalExtensionPayResponseDataToJSON(value?: CreateBuyerRentalExtensionPayResponseData | null): any {
	if (value == null) return value;
	return {
		'clientSecret': value.clientSecret,
		'cents': value.cents,
	};
}
