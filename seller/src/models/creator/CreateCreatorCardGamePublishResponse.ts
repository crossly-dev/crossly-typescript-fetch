import { CreateCreatorCardGamePublishResponseData, CreateCreatorCardGamePublishResponseDataFromJSON, CreateCreatorCardGamePublishResponseDataToJSON } from './CreateCreatorCardGamePublishResponseData.ts';
export interface CreateCreatorCardGamePublishResponse {
	data: CreateCreatorCardGamePublishResponseData;
}
export function CreateCreatorCardGamePublishResponseFromJSON(json: any): CreateCreatorCardGamePublishResponse {
	return CreateCreatorCardGamePublishResponseFromJSONTyped(json, false);
}
export function CreateCreatorCardGamePublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardGamePublishResponse {
	if (json == null) return json;
	return {
		'data': CreateCreatorCardGamePublishResponseDataFromJSON(json['data']),
	};
}
export function CreateCreatorCardGamePublishResponseToJSON(value?: CreateCreatorCardGamePublishResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCreatorCardGamePublishResponseDataToJSON(value.data),
	};
}
