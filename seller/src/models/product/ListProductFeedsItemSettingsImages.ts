/** Image choice. */
export interface ListProductFeedsItemSettingsImages {
	/** Which photo (0-based) is the main image; falls back to the first when the listing has fewer. */
	primaryIndex?: number | null;
	/** How many more photos to send (the channel's own maximum caps it). */
	maxAdditional?: number | null;
	/** Leave video files out of the image links. */
	skipVideos?: boolean | null;
}
export function ListProductFeedsItemSettingsImagesFromJSON(json: any): ListProductFeedsItemSettingsImages {
	return ListProductFeedsItemSettingsImagesFromJSONTyped(json, false);
}
export function ListProductFeedsItemSettingsImagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemSettingsImages {
	if (json == null) return json;
	return {
		'primaryIndex': json['primaryIndex'] ?? undefined,
		'maxAdditional': json['maxAdditional'] ?? undefined,
		'skipVideos': json['skipVideos'] ?? undefined,
	};
}
export function ListProductFeedsItemSettingsImagesToJSON(value?: ListProductFeedsItemSettingsImages | null): any {
	if (value == null) return value;
	return {
		'primaryIndex': value.primaryIndex,
		'maxAdditional': value.maxAdditional,
		'skipVideos': value.skipVideos,
	};
}
