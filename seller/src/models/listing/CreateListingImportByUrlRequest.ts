export interface CreateListingImportByUrlRequest {
	platform: string;
	url: string;
	accountSlot?: number;
}
export function CreateListingImportByUrlRequestFromJSON(json: any): CreateListingImportByUrlRequest {
	return CreateListingImportByUrlRequestFromJSONTyped(json, false);
}
export function CreateListingImportByUrlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingImportByUrlRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'url': json['url'],
		'accountSlot': json['accountSlot'] ?? undefined,
	};
}
export function CreateListingImportByUrlRequestToJSON(value?: CreateListingImportByUrlRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'url': value.url,
		'accountSlot': value.accountSlot,
	};
}
