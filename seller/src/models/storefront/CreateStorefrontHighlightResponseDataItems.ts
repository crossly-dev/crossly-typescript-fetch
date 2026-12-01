export interface CreateStorefrontHighlightResponseDataItems {
	caption?: string | null;
	fit: CreateStorefrontHighlightResponseDataItemsFitEnum;
	mediaTransform: { [key: string]: any; };
	/** The tie-in, resolved (null when `listingId` is null or the listing is no longer live). */
	listing?: { [key: string]: any; } | null;
	/** Every product the slide's stickers name, resolved, so a sticker on the slide is tappable too. */
	stickerListings: Array<{ [key: string]: any; }>;
	/** Owner reads only: the story it was copied from (the picker marks those as already added). */
	sourceStoryId?: string | null;
	id: string;
	mediaUrl: string;
	mediaType: CreateStorefrontHighlightResponseDataItemsMediaTypeEnum;
	/** Optional product tie-in (tap → the listing). */
	listingId?: string | null;
	durationMs: number;
	/** When the original story was posted. */
	postedAt: string;
}
export enum CreateStorefrontHighlightResponseDataItemsFitEnum {
	Cover = 'cover',
	Contain = 'contain'
}/**
*/
export enum CreateStorefrontHighlightResponseDataItemsMediaTypeEnum {
	Image = 'image',
	Video = 'video'
}
export function CreateStorefrontHighlightResponseDataItemsFromJSON(json: any): CreateStorefrontHighlightResponseDataItems {
	return CreateStorefrontHighlightResponseDataItemsFromJSONTyped(json, false);
}
export function CreateStorefrontHighlightResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontHighlightResponseDataItems {
	if (json == null) return json;
	return {
		'caption': json['caption'] ?? undefined,
		'fit': json['fit'],
		'mediaTransform': json['mediaTransform'],
		'listing': json['listing'] ?? undefined,
		'stickerListings': json['stickerListings'],
		'sourceStoryId': json['sourceStoryId'] ?? undefined,
		'id': json['id'],
		'mediaUrl': json['mediaUrl'],
		'mediaType': json['mediaType'],
		'listingId': json['listingId'] ?? undefined,
		'durationMs': json['durationMs'],
		'postedAt': json['postedAt'],
	};
}
export function CreateStorefrontHighlightResponseDataItemsToJSON(value?: CreateStorefrontHighlightResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'caption': value.caption,
		'fit': value.fit,
		'mediaTransform': value.mediaTransform,
		'listing': value.listing,
		'stickerListings': value.stickerListings,
		'sourceStoryId': value.sourceStoryId,
		'id': value.id,
		'mediaUrl': value.mediaUrl,
		'mediaType': value.mediaType,
		'listingId': value.listingId,
		'durationMs': value.durationMs,
		'postedAt': value.postedAt,
	};
}
