export interface UpdateWorldExperienceGalleryRequest {
	caption?: string;
}
export function UpdateWorldExperienceGalleryRequestFromJSON(json: any): UpdateWorldExperienceGalleryRequest {
	return UpdateWorldExperienceGalleryRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceGalleryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceGalleryRequest {
	if (json == null) return json;
	return {
		'caption': json['caption'] ?? undefined,
	};
}
export function UpdateWorldExperienceGalleryRequestToJSON(value?: UpdateWorldExperienceGalleryRequest | null): any {
	if (value == null) return value;
	return {
		'caption': value.caption,
	};
}
