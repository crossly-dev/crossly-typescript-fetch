import { CreateCreatorItemPreviewResponseData, CreateCreatorItemPreviewResponseDataFromJSON, CreateCreatorItemPreviewResponseDataToJSON } from './CreateCreatorItemPreviewResponseData.ts';
export interface CreateCreatorItemPreviewResponse {
	data: CreateCreatorItemPreviewResponseData;
}
export function CreateCreatorItemPreviewResponseFromJSON(json: any): CreateCreatorItemPreviewResponse {
	return CreateCreatorItemPreviewResponseFromJSONTyped(json, false);
}
export function CreateCreatorItemPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemPreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateCreatorItemPreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateCreatorItemPreviewResponseToJSON(value?: CreateCreatorItemPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCreatorItemPreviewResponseDataToJSON(value.data),
	};
}
