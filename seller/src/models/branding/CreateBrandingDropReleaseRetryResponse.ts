import { CreateBrandingDropReleaseRetryResponseData, CreateBrandingDropReleaseRetryResponseDataFromJSON, CreateBrandingDropReleaseRetryResponseDataToJSON } from './CreateBrandingDropReleaseRetryResponseData.ts';
export interface CreateBrandingDropReleaseRetryResponse {
	data: CreateBrandingDropReleaseRetryResponseData;
}
export function CreateBrandingDropReleaseRetryResponseFromJSON(json: any): CreateBrandingDropReleaseRetryResponse {
	return CreateBrandingDropReleaseRetryResponseFromJSONTyped(json, false);
}
export function CreateBrandingDropReleaseRetryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropReleaseRetryResponse {
	if (json == null) return json;
	return {
		'data': CreateBrandingDropReleaseRetryResponseDataFromJSON(json['data']),
	};
}
export function CreateBrandingDropReleaseRetryResponseToJSON(value?: CreateBrandingDropReleaseRetryResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBrandingDropReleaseRetryResponseDataToJSON(value.data),
	};
}
