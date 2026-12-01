export interface CreateListingByIdRequest {
	ids: Array<string>;
}
export function CreateListingByIdRequestFromJSON(json: any): CreateListingByIdRequest {
	return CreateListingByIdRequestFromJSONTyped(json, false);
}
export function CreateListingByIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingByIdRequest {
	if (json == null) return json;
	return {
		'ids': json['ids'],
	};
}
export function CreateListingByIdRequestToJSON(value?: CreateListingByIdRequest | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
	};
}
