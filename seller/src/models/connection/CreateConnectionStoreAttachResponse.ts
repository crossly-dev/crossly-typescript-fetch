import { CreateConnectionStoreAttachResponseData, CreateConnectionStoreAttachResponseDataFromJSON, CreateConnectionStoreAttachResponseDataToJSON } from './CreateConnectionStoreAttachResponseData.ts';
export interface CreateConnectionStoreAttachResponse {
	data: CreateConnectionStoreAttachResponseData;
}
export function CreateConnectionStoreAttachResponseFromJSON(json: any): CreateConnectionStoreAttachResponse {
	return CreateConnectionStoreAttachResponseFromJSONTyped(json, false);
}
export function CreateConnectionStoreAttachResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreAttachResponse {
	if (json == null) return json;
	return {
		'data': CreateConnectionStoreAttachResponseDataFromJSON(json['data']),
	};
}
export function CreateConnectionStoreAttachResponseToJSON(value?: CreateConnectionStoreAttachResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateConnectionStoreAttachResponseDataToJSON(value.data),
	};
}
