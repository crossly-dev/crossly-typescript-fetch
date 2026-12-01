import { UpdateWorldExperienceGalleryTrailerUrlRequest, UpdateWorldExperienceGalleryTrailerUrlRequestFromJSON, UpdateWorldExperienceGalleryTrailerUrlRequestToJSON } from '../world/UpdateWorldExperienceGalleryTrailerUrlRequest.ts';
export interface CreateDesignToolImportResponseData {
	images: Array<UpdateWorldExperienceGalleryTrailerUrlRequest>;
}
export function CreateDesignToolImportResponseDataFromJSON(json: any): CreateDesignToolImportResponseData {
	return CreateDesignToolImportResponseDataFromJSONTyped(json, false);
}
export function CreateDesignToolImportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDesignToolImportResponseData {
	if (json == null) return json;
	return {
		'images': ((json['images'] as Array<any>).map(UpdateWorldExperienceGalleryTrailerUrlRequestFromJSON)),
	};
}
export function CreateDesignToolImportResponseDataToJSON(value?: CreateDesignToolImportResponseData | null): any {
	if (value == null) return value;
	return {
		'images': ((value.images as Array<any>).map(UpdateWorldExperienceGalleryTrailerUrlRequestToJSON)),
	};
}
