import { GetWorldExperienceGalleryResponseDataLimits, GetWorldExperienceGalleryResponseDataLimitsFromJSON, GetWorldExperienceGalleryResponseDataLimitsToJSON } from './GetWorldExperienceGalleryResponseDataLimits.ts';
import { UpdateWorldExperienceGalleryRoleItem, UpdateWorldExperienceGalleryRoleItemFromJSON, UpdateWorldExperienceGalleryRoleItemToJSON } from './UpdateWorldExperienceGalleryRoleItem.ts';
export interface GetWorldExperienceGalleryResponseData {
	items: Array<UpdateWorldExperienceGalleryRoleItem>;
	limits: GetWorldExperienceGalleryResponseDataLimits;
}
export function GetWorldExperienceGalleryResponseDataFromJSON(json: any): GetWorldExperienceGalleryResponseData {
	return GetWorldExperienceGalleryResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceGalleryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceGalleryResponseData {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(UpdateWorldExperienceGalleryRoleItemFromJSON)),
		'limits': GetWorldExperienceGalleryResponseDataLimitsFromJSON(json['limits']),
	};
}
export function GetWorldExperienceGalleryResponseDataToJSON(value?: GetWorldExperienceGalleryResponseData | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(UpdateWorldExperienceGalleryRoleItemToJSON)),
		'limits': GetWorldExperienceGalleryResponseDataLimitsToJSON(value.limits),
	};
}
