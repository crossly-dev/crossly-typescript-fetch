import { CreateCreatorImportCommitResponseData, CreateCreatorImportCommitResponseDataFromJSON, CreateCreatorImportCommitResponseDataToJSON } from './CreateCreatorImportCommitResponseData.ts';
export interface CreateCreatorImportCommitResponse {
	data: CreateCreatorImportCommitResponseData;
}
export function CreateCreatorImportCommitResponseFromJSON(json: any): CreateCreatorImportCommitResponse {
	return CreateCreatorImportCommitResponseFromJSONTyped(json, false);
}
export function CreateCreatorImportCommitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorImportCommitResponse {
	if (json == null) return json;
	return {
		'data': CreateCreatorImportCommitResponseDataFromJSON(json['data']),
	};
}
export function CreateCreatorImportCommitResponseToJSON(value?: CreateCreatorImportCommitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCreatorImportCommitResponseDataToJSON(value.data),
	};
}
