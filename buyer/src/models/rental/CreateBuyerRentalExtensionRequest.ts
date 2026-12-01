export interface CreateBuyerRentalExtensionRequest {
	days: number;
}
export function CreateBuyerRentalExtensionRequestFromJSON(json: any): CreateBuyerRentalExtensionRequest {
	return CreateBuyerRentalExtensionRequestFromJSONTyped(json, false);
}
export function CreateBuyerRentalExtensionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionRequest {
	if (json == null) return json;
	return {
		'days': json['days'],
	};
}
export function CreateBuyerRentalExtensionRequestToJSON(value?: CreateBuyerRentalExtensionRequest | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
	};
}
