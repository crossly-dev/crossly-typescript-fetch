import { CreateStorefrontReviewImportResponseData, CreateStorefrontReviewImportResponseDataFromJSON, CreateStorefrontReviewImportResponseDataToJSON } from './CreateStorefrontReviewImportResponseData.ts';
export interface CreateStorefrontReviewImportResponse {
	data: Array<CreateStorefrontReviewImportResponseData>;
}
export function CreateStorefrontReviewImportResponseFromJSON(json: any): CreateStorefrontReviewImportResponse {
	return CreateStorefrontReviewImportResponseFromJSONTyped(json, false);
}
export function CreateStorefrontReviewImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewImportResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(CreateStorefrontReviewImportResponseDataFromJSON)),
	};
}
export function CreateStorefrontReviewImportResponseToJSON(value?: CreateStorefrontReviewImportResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(CreateStorefrontReviewImportResponseDataToJSON)),
	};
}
