import { CreateAdOffsiteResumeResponseData, CreateAdOffsiteResumeResponseDataFromJSON, CreateAdOffsiteResumeResponseDataToJSON } from './CreateAdOffsiteResumeResponseData.ts';
export interface CreateAdOffsiteResumeResponse {
	data: CreateAdOffsiteResumeResponseData;
}
export function CreateAdOffsiteResumeResponseFromJSON(json: any): CreateAdOffsiteResumeResponse {
	return CreateAdOffsiteResumeResponseFromJSONTyped(json, false);
}
export function CreateAdOffsiteResumeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAdOffsiteResumeResponse {
	if (json == null) return json;
	return {
		'data': CreateAdOffsiteResumeResponseDataFromJSON(json['data']),
	};
}
export function CreateAdOffsiteResumeResponseToJSON(value?: CreateAdOffsiteResumeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateAdOffsiteResumeResponseDataToJSON(value.data),
	};
}
