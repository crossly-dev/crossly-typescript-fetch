import { CreateListingChangeSetRevertResponseData, CreateListingChangeSetRevertResponseDataFromJSON, CreateListingChangeSetRevertResponseDataToJSON } from './CreateListingChangeSetRevertResponseData.ts';
export interface CreateListingChangeSetRevertResponse {
	data: CreateListingChangeSetRevertResponseData;
}
export function CreateListingChangeSetRevertResponseFromJSON(json: any): CreateListingChangeSetRevertResponse {
	return CreateListingChangeSetRevertResponseFromJSONTyped(json, false);
}
export function CreateListingChangeSetRevertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingChangeSetRevertResponse {
	if (json == null) return json;
	return {
		'data': CreateListingChangeSetRevertResponseDataFromJSON(json['data']),
	};
}
export function CreateListingChangeSetRevertResponseToJSON(value?: CreateListingChangeSetRevertResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingChangeSetRevertResponseDataToJSON(value.data),
	};
}
