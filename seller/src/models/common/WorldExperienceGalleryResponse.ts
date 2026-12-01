import { UpdateWorldExperienceGalleryRoleItem, UpdateWorldExperienceGalleryRoleItemFromJSON, UpdateWorldExperienceGalleryRoleItemToJSON } from '../world/UpdateWorldExperienceGalleryRoleItem.ts';
export interface WorldExperienceGalleryResponse {
	data: UpdateWorldExperienceGalleryRoleItem;
}
export function WorldExperienceGalleryResponseFromJSON(json: any): WorldExperienceGalleryResponse {
	return WorldExperienceGalleryResponseFromJSONTyped(json, false);
}
export function WorldExperienceGalleryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceGalleryResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldExperienceGalleryRoleItemFromJSON(json['data']),
	};
}
export function WorldExperienceGalleryResponseToJSON(value?: WorldExperienceGalleryResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldExperienceGalleryRoleItemToJSON(value.data),
	};
}
