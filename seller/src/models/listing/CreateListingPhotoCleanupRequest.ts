export interface CreateListingPhotoCleanupRequest {
	listingIds?: Array<string>;
	bulkBatchId?: string;
	batchItemIds?: Array<string>;
	/** remove_bg, white_bg, color_bg:#rrggbb, auto_crop, square_pad, shadow (one background at most). */
	ops: Array<string>;
	photoScope?: CreateListingPhotoCleanupRequestPhotoScopeEnum;
	pushToMarketplaces?: boolean;
}
export enum CreateListingPhotoCleanupRequestPhotoScopeEnum {
	Cover = 'cover',
	All = 'all'
}
export function CreateListingPhotoCleanupRequestFromJSON(json: any): CreateListingPhotoCleanupRequest {
	return CreateListingPhotoCleanupRequestFromJSONTyped(json, false);
}
export function CreateListingPhotoCleanupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPhotoCleanupRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'] ?? undefined,
		'bulkBatchId': json['bulkBatchId'] ?? undefined,
		'batchItemIds': json['batchItemIds'] ?? undefined,
		'ops': json['ops'],
		'photoScope': json['photoScope'] ?? undefined,
		'pushToMarketplaces': json['pushToMarketplaces'] ?? undefined,
	};
}
export function CreateListingPhotoCleanupRequestToJSON(value?: CreateListingPhotoCleanupRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'bulkBatchId': value.bulkBatchId,
		'batchItemIds': value.batchItemIds,
		'ops': value.ops,
		'photoScope': value.photoScope,
		'pushToMarketplaces': value.pushToMarketplaces,
	};
}
