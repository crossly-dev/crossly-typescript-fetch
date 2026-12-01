import { CreateProfilePublishResponseData, CreateProfilePublishResponseDataFromJSON, CreateProfilePublishResponseDataToJSON } from './CreateProfilePublishResponseData.ts';
export interface CreateProfilePublishResponse {
	data: CreateProfilePublishResponseData;
}
export function CreateProfilePublishResponseFromJSON(json: any): CreateProfilePublishResponse {
	return CreateProfilePublishResponseFromJSONTyped(json, false);
}
export function CreateProfilePublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfilePublishResponse {
	if (json == null) return json;
	return {
		'data': CreateProfilePublishResponseDataFromJSON(json['data']),
	};
}
export function CreateProfilePublishResponseToJSON(value?: CreateProfilePublishResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateProfilePublishResponseDataToJSON(value.data),
	};
}
