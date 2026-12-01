import { CreateCreatorCreationSubmitResponseData, CreateCreatorCreationSubmitResponseDataFromJSON, CreateCreatorCreationSubmitResponseDataToJSON } from './CreateCreatorCreationSubmitResponseData.ts';
export interface CreateCreatorCreationSubmitResponse {
	data: CreateCreatorCreationSubmitResponseData;
}
export function CreateCreatorCreationSubmitResponseFromJSON(json: any): CreateCreatorCreationSubmitResponse {
	return CreateCreatorCreationSubmitResponseFromJSONTyped(json, false);
}
export function CreateCreatorCreationSubmitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCreationSubmitResponse {
	if (json == null) return json;
	return {
		'data': CreateCreatorCreationSubmitResponseDataFromJSON(json['data']),
	};
}
export function CreateCreatorCreationSubmitResponseToJSON(value?: CreateCreatorCreationSubmitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCreatorCreationSubmitResponseDataToJSON(value.data),
	};
}
