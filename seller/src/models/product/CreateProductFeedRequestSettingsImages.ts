export interface CreateProductFeedRequestSettingsImages {
	primaryIndex?: number;
	maxAdditional?: number;
	skipVideos?: boolean;
}
export function CreateProductFeedRequestSettingsImagesFromJSON(json: any): CreateProductFeedRequestSettingsImages {
	return CreateProductFeedRequestSettingsImagesFromJSONTyped(json, false);
}
export function CreateProductFeedRequestSettingsImagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestSettingsImages {
	if (json == null) return json;
	return {
		'primaryIndex': json['primaryIndex'] ?? undefined,
		'maxAdditional': json['maxAdditional'] ?? undefined,
		'skipVideos': json['skipVideos'] ?? undefined,
	};
}
export function CreateProductFeedRequestSettingsImagesToJSON(value?: CreateProductFeedRequestSettingsImages | null): any {
	if (value == null) return value;
	return {
		'primaryIndex': value.primaryIndex,
		'maxAdditional': value.maxAdditional,
		'skipVideos': value.skipVideos,
	};
}
