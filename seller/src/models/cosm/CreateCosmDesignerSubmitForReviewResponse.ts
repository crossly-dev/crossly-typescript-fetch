import { CreateCosmDesignerSubmitForReviewResponseData, CreateCosmDesignerSubmitForReviewResponseDataFromJSON, CreateCosmDesignerSubmitForReviewResponseDataToJSON } from './CreateCosmDesignerSubmitForReviewResponseData.ts';
export interface CreateCosmDesignerSubmitForReviewResponse {
	data: CreateCosmDesignerSubmitForReviewResponseData;
}
export function CreateCosmDesignerSubmitForReviewResponseFromJSON(json: any): CreateCosmDesignerSubmitForReviewResponse {
	return CreateCosmDesignerSubmitForReviewResponseFromJSONTyped(json, false);
}
export function CreateCosmDesignerSubmitForReviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerSubmitForReviewResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmDesignerSubmitForReviewResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmDesignerSubmitForReviewResponseToJSON(value?: CreateCosmDesignerSubmitForReviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmDesignerSubmitForReviewResponseDataToJSON(value.data),
	};
}
