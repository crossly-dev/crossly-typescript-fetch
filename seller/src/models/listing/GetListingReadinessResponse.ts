import { GetListingReadinessResponsePlatforms, GetListingReadinessResponsePlatformsFromJSON, GetListingReadinessResponsePlatformsToJSON } from './GetListingReadinessResponsePlatforms.ts';
export interface GetListingReadinessResponse {
	ready: boolean;
	platforms: Array<GetListingReadinessResponsePlatforms>;
	listingId: string;
}
export function GetListingReadinessResponseFromJSON(json: any): GetListingReadinessResponse {
	return GetListingReadinessResponseFromJSONTyped(json, false);
}
export function GetListingReadinessResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingReadinessResponse {
	if (json == null) return json;
	return {
		'ready': json['ready'],
		'platforms': ((json['platforms'] as Array<any>).map(GetListingReadinessResponsePlatformsFromJSON)),
		'listingId': json['listingId'],
	};
}
export function GetListingReadinessResponseToJSON(value?: GetListingReadinessResponse | null): any {
	if (value == null) return value;
	return {
		'ready': value.ready,
		'platforms': ((value.platforms as Array<any>).map(GetListingReadinessResponsePlatformsToJSON)),
		'listingId': value.listingId,
	};
}
