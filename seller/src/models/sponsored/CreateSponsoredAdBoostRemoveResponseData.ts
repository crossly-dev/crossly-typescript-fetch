export interface CreateSponsoredAdBoostRemoveResponseData {
	cleared: number;
}
export function CreateSponsoredAdBoostRemoveResponseDataFromJSON(json: any): CreateSponsoredAdBoostRemoveResponseData {
	return CreateSponsoredAdBoostRemoveResponseDataFromJSONTyped(json, false);
}
export function CreateSponsoredAdBoostRemoveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBoostRemoveResponseData {
	if (json == null) return json;
	return {
		'cleared': json['cleared'],
	};
}
export function CreateSponsoredAdBoostRemoveResponseDataToJSON(value?: CreateSponsoredAdBoostRemoveResponseData | null): any {
	if (value == null) return value;
	return {
		'cleared': value.cleared,
	};
}
