export interface CreateBuyerOrderInrRequest {
	/** What happened, for the seller. */
	body: string;
	/** Optional evidence image URLs. */
	photoUrls?: Array<string>;
}
export function CreateBuyerOrderInrRequestFromJSON(json: any): CreateBuyerOrderInrRequest {
	return CreateBuyerOrderInrRequestFromJSONTyped(json, false);
}
export function CreateBuyerOrderInrRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderInrRequest {
	if (json == null) return json;
	return {
		'body': json['body'],
		'photoUrls': json['photoUrls'] ?? undefined,
	};
}
export function CreateBuyerOrderInrRequestToJSON(value?: CreateBuyerOrderInrRequest | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
		'photoUrls': value.photoUrls,
	};
}
