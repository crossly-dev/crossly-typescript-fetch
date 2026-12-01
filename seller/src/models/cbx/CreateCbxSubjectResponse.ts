import { CreateCbxSubjectResponseData, CreateCbxSubjectResponseDataFromJSON, CreateCbxSubjectResponseDataToJSON } from './CreateCbxSubjectResponseData.ts';
export interface CreateCbxSubjectResponse {
	data: CreateCbxSubjectResponseData;
}
export function CreateCbxSubjectResponseFromJSON(json: any): CreateCbxSubjectResponse {
	return CreateCbxSubjectResponseFromJSONTyped(json, false);
}
export function CreateCbxSubjectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxSubjectResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxSubjectResponseToJSON(value?: CreateCbxSubjectResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxSubjectResponseDataToJSON(value.data),
	};
}
