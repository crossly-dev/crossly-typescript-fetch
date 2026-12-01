import { UpdateWorldExperienceGalleryTrailerUrlRequest, UpdateWorldExperienceGalleryTrailerUrlRequestFromJSON, UpdateWorldExperienceGalleryTrailerUrlRequestToJSON } from '../world/UpdateWorldExperienceGalleryTrailerUrlRequest.ts';
export interface IntegrationResponse {
	data: UpdateWorldExperienceGalleryTrailerUrlRequest;
}
export function IntegrationResponseFromJSON(json: any): IntegrationResponse {
	return IntegrationResponseFromJSONTyped(json, false);
}
export function IntegrationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldExperienceGalleryTrailerUrlRequestFromJSON(json['data']),
	};
}
export function IntegrationResponseToJSON(value?: IntegrationResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldExperienceGalleryTrailerUrlRequestToJSON(value.data),
	};
}
