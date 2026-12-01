export interface CreateSpatialStreetInviteRequest {
	shopSlug: string;
}
export function CreateSpatialStreetInviteRequestFromJSON(json: any): CreateSpatialStreetInviteRequest {
	return CreateSpatialStreetInviteRequestFromJSONTyped(json, false);
}
export function CreateSpatialStreetInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetInviteRequest {
	if (json == null) return json;
	return {
		'shopSlug': json['shopSlug'],
	};
}
export function CreateSpatialStreetInviteRequestToJSON(value?: CreateSpatialStreetInviteRequest | null): any {
	if (value == null) return value;
	return {
		'shopSlug': value.shopSlug,
	};
}
