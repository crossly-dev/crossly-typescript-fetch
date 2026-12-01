import { GetWorldExperienceGalleryResponseData, GetWorldExperienceGalleryResponseDataFromJSON, GetWorldExperienceGalleryResponseDataToJSON } from './GetWorldExperienceGalleryResponseData.ts';
export interface GetWorldExperienceGalleryResponse {
	data: GetWorldExperienceGalleryResponseData;
}
export function GetWorldExperienceGalleryResponseFromJSON(json: any): GetWorldExperienceGalleryResponse {
	return GetWorldExperienceGalleryResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceGalleryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceGalleryResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceGalleryResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceGalleryResponseToJSON(value?: GetWorldExperienceGalleryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceGalleryResponseDataToJSON(value.data),
	};
}
