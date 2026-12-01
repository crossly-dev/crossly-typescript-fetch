import { CreateCreatorCardSetPublishResponseData, CreateCreatorCardSetPublishResponseDataFromJSON, CreateCreatorCardSetPublishResponseDataToJSON } from './CreateCreatorCardSetPublishResponseData.ts';
export interface CreateCreatorCardSetPublishResponse {
	data: CreateCreatorCardSetPublishResponseData;
}
export function CreateCreatorCardSetPublishResponseFromJSON(json: any): CreateCreatorCardSetPublishResponse {
	return CreateCreatorCardSetPublishResponseFromJSONTyped(json, false);
}
export function CreateCreatorCardSetPublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardSetPublishResponse {
	if (json == null) return json;
	return {
		'data': CreateCreatorCardSetPublishResponseDataFromJSON(json['data']),
	};
}
export function CreateCreatorCardSetPublishResponseToJSON(value?: CreateCreatorCardSetPublishResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCreatorCardSetPublishResponseDataToJSON(value.data),
	};
}
