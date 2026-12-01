import { CreateVariationGroupResponseData, CreateVariationGroupResponseDataFromJSON, CreateVariationGroupResponseDataToJSON } from './CreateVariationGroupResponseData.ts';
export interface CreateVariationGroupResponse {
	data: CreateVariationGroupResponseData;
}
export function CreateVariationGroupResponseFromJSON(json: any): CreateVariationGroupResponse {
	return CreateVariationGroupResponseFromJSONTyped(json, false);
}
export function CreateVariationGroupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupResponse {
	if (json == null) return json;
	return {
		'data': CreateVariationGroupResponseDataFromJSON(json['data']),
	};
}
export function CreateVariationGroupResponseToJSON(value?: CreateVariationGroupResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateVariationGroupResponseDataToJSON(value.data),
	};
}
