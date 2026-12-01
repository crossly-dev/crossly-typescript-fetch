export interface CreateBuyerRentalReturnShippedRequest {
	photos?: Array<string>;
}
export function CreateBuyerRentalReturnShippedRequestFromJSON(json: any): CreateBuyerRentalReturnShippedRequest {
	return CreateBuyerRentalReturnShippedRequestFromJSONTyped(json, false);
}
export function CreateBuyerRentalReturnShippedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalReturnShippedRequest {
	if (json == null) return json;
	return {
		'photos': json['photos'] ?? undefined,
	};
}
export function CreateBuyerRentalReturnShippedRequestToJSON(value?: CreateBuyerRentalReturnShippedRequest | null): any {
	if (value == null) return value;
	return {
		'photos': value.photos,
	};
}
