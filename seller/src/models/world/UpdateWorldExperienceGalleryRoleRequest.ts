export interface UpdateWorldExperienceGalleryRoleRequest {
	role: UpdateWorldExperienceGalleryRoleRequestRoleEnum;
}
export enum UpdateWorldExperienceGalleryRoleRequestRoleEnum {
	Trailer = 'trailer',
	Thumbnail = 'thumbnail',
	Icon = 'icon',
	Gallery = 'gallery'
}
export function UpdateWorldExperienceGalleryRoleRequestFromJSON(json: any): UpdateWorldExperienceGalleryRoleRequest {
	return UpdateWorldExperienceGalleryRoleRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceGalleryRoleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceGalleryRoleRequest {
	if (json == null) return json;
	return {
		'role': json['role'],
	};
}
export function UpdateWorldExperienceGalleryRoleRequestToJSON(value?: UpdateWorldExperienceGalleryRoleRequest | null): any {
	if (value == null) return value;
	return {
		'role': value.role,
	};
}
