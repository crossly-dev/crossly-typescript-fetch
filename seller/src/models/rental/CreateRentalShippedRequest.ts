export interface CreateRentalShippedRequest {
	photos?: Array<string>;
}
export function CreateRentalShippedRequestFromJSON(json: any): CreateRentalShippedRequest {
	return CreateRentalShippedRequestFromJSONTyped(json, false);
}
export function CreateRentalShippedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalShippedRequest {
	if (json == null) return json;
	return {
		'photos': json['photos'] ?? undefined,
	};
}
export function CreateRentalShippedRequestToJSON(value?: CreateRentalShippedRequest | null): any {
	if (value == null) return value;
	return {
		'photos': value.photos,
	};
}
