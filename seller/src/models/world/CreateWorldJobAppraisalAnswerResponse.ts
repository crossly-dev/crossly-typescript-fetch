import { CreateWorldJobAppraisalAnswerResponseData, CreateWorldJobAppraisalAnswerResponseDataFromJSON, CreateWorldJobAppraisalAnswerResponseDataToJSON } from './CreateWorldJobAppraisalAnswerResponseData.ts';
export interface CreateWorldJobAppraisalAnswerResponse {
	data: CreateWorldJobAppraisalAnswerResponseData;
}
export function CreateWorldJobAppraisalAnswerResponseFromJSON(json: any): CreateWorldJobAppraisalAnswerResponse {
	return CreateWorldJobAppraisalAnswerResponseFromJSONTyped(json, false);
}
export function CreateWorldJobAppraisalAnswerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldJobAppraisalAnswerResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldJobAppraisalAnswerResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldJobAppraisalAnswerResponseToJSON(value?: CreateWorldJobAppraisalAnswerResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldJobAppraisalAnswerResponseDataToJSON(value.data),
	};
}
