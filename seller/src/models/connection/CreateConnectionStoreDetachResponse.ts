import { CreateConnectionStoreDetachResponseData, CreateConnectionStoreDetachResponseDataFromJSON, CreateConnectionStoreDetachResponseDataToJSON } from './CreateConnectionStoreDetachResponseData.ts';
export interface CreateConnectionStoreDetachResponse {
	data: CreateConnectionStoreDetachResponseData;
}
export function CreateConnectionStoreDetachResponseFromJSON(json: any): CreateConnectionStoreDetachResponse {
	return CreateConnectionStoreDetachResponseFromJSONTyped(json, false);
}
export function CreateConnectionStoreDetachResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreDetachResponse {
	if (json == null) return json;
	return {
		'data': CreateConnectionStoreDetachResponseDataFromJSON(json['data']),
	};
}
export function CreateConnectionStoreDetachResponseToJSON(value?: CreateConnectionStoreDetachResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateConnectionStoreDetachResponseDataToJSON(value.data),
	};
}
