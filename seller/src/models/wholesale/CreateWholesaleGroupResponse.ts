import { CreateWholesaleGroupResponseData, CreateWholesaleGroupResponseDataFromJSON, CreateWholesaleGroupResponseDataToJSON } from './CreateWholesaleGroupResponseData.ts';
export interface CreateWholesaleGroupResponse {
	data: CreateWholesaleGroupResponseData;
}
export function CreateWholesaleGroupResponseFromJSON(json: any): CreateWholesaleGroupResponse {
	return CreateWholesaleGroupResponseFromJSONTyped(json, false);
}
export function CreateWholesaleGroupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleGroupResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleGroupResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleGroupResponseToJSON(value?: CreateWholesaleGroupResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleGroupResponseDataToJSON(value.data),
	};
}
