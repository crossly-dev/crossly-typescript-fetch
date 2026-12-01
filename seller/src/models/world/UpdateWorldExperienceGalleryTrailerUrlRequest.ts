export interface UpdateWorldExperienceGalleryTrailerUrlRequest {
	url: string;
}
export function UpdateWorldExperienceGalleryTrailerUrlRequestFromJSON(json: any): UpdateWorldExperienceGalleryTrailerUrlRequest {
	return UpdateWorldExperienceGalleryTrailerUrlRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceGalleryTrailerUrlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceGalleryTrailerUrlRequest {
	if (json == null) return json;
	return {
		'url': json['url'],
	};
}
export function UpdateWorldExperienceGalleryTrailerUrlRequestToJSON(value?: UpdateWorldExperienceGalleryTrailerUrlRequest | null): any {
	if (value == null) return value;
	return {
		'url': value.url,
	};
}
