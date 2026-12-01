export interface CreateSponsoredAdBoostRemoveRequest {
	platformListingIds: Array<string>;
}
export function CreateSponsoredAdBoostRemoveRequestFromJSON(json: any): CreateSponsoredAdBoostRemoveRequest {
	return CreateSponsoredAdBoostRemoveRequestFromJSONTyped(json, false);
}
export function CreateSponsoredAdBoostRemoveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBoostRemoveRequest {
	if (json == null) return json;
	return {
		'platformListingIds': json['platformListingIds'],
	};
}
export function CreateSponsoredAdBoostRemoveRequestToJSON(value?: CreateSponsoredAdBoostRemoveRequest | null): any {
	if (value == null) return value;
	return {
		'platformListingIds': value.platformListingIds,
	};
}
