import { CreateCbxSubjectStakeResponseData, CreateCbxSubjectStakeResponseDataFromJSON, CreateCbxSubjectStakeResponseDataToJSON } from './CreateCbxSubjectStakeResponseData.ts';
export interface CreateCbxSubjectStakeResponse {
	data: CreateCbxSubjectStakeResponseData;
}
export function CreateCbxSubjectStakeResponseFromJSON(json: any): CreateCbxSubjectStakeResponse {
	return CreateCbxSubjectStakeResponseFromJSONTyped(json, false);
}
export function CreateCbxSubjectStakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectStakeResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxSubjectStakeResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxSubjectStakeResponseToJSON(value?: CreateCbxSubjectStakeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxSubjectStakeResponseDataToJSON(value.data),
	};
}
