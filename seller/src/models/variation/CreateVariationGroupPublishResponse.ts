import { CreateVariationGroupPublishResponseData, CreateVariationGroupPublishResponseDataFromJSON, CreateVariationGroupPublishResponseDataToJSON } from './CreateVariationGroupPublishResponseData.ts';
export interface CreateVariationGroupPublishResponse {
	data: CreateVariationGroupPublishResponseData;
}
export function CreateVariationGroupPublishResponseFromJSON(json: any): CreateVariationGroupPublishResponse {
	return CreateVariationGroupPublishResponseFromJSONTyped(json, false);
}
export function CreateVariationGroupPublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupPublishResponse {
	if (json == null) return json;
	return {
		'data': CreateVariationGroupPublishResponseDataFromJSON(json['data']),
	};
}
export function CreateVariationGroupPublishResponseToJSON(value?: CreateVariationGroupPublishResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateVariationGroupPublishResponseDataToJSON(value.data),
	};
}
