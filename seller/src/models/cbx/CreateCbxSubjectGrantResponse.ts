import { CreateCbxSubjectGrantResponseData, CreateCbxSubjectGrantResponseDataFromJSON, CreateCbxSubjectGrantResponseDataToJSON } from './CreateCbxSubjectGrantResponseData.ts';
export interface CreateCbxSubjectGrantResponse {
	data: CreateCbxSubjectGrantResponseData;
}
export function CreateCbxSubjectGrantResponseFromJSON(json: any): CreateCbxSubjectGrantResponse {
	return CreateCbxSubjectGrantResponseFromJSONTyped(json, false);
}
export function CreateCbxSubjectGrantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectGrantResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxSubjectGrantResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxSubjectGrantResponseToJSON(value?: CreateCbxSubjectGrantResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxSubjectGrantResponseDataToJSON(value.data),
	};
}
