export interface UpdateSponsoredAdBoostRequest {
	platformListingIds: Array<string>;
	upliftBps: number;
}
export function UpdateSponsoredAdBoostRequestFromJSON(json: any): UpdateSponsoredAdBoostRequest {
	return UpdateSponsoredAdBoostRequestFromJSONTyped(json, false);
}
export function UpdateSponsoredAdBoostRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdBoostRequest {
	if (json == null) return json;
	return {
		'platformListingIds': json['platformListingIds'],
		'upliftBps': json['upliftBps'],
	};
}
export function UpdateSponsoredAdBoostRequestToJSON(value?: UpdateSponsoredAdBoostRequest | null): any {
	if (value == null) return value;
	return {
		'platformListingIds': value.platformListingIds,
		'upliftBps': value.upliftBps,
	};
}
