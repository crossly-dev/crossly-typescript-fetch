import { CreateWorldStaffApplicationDecideResponseData, CreateWorldStaffApplicationDecideResponseDataFromJSON, CreateWorldStaffApplicationDecideResponseDataToJSON } from './CreateWorldStaffApplicationDecideResponseData.ts';
export interface CreateWorldStaffApplicationDecideResponse {
	data: CreateWorldStaffApplicationDecideResponseData;
}
export function CreateWorldStaffApplicationDecideResponseFromJSON(json: any): CreateWorldStaffApplicationDecideResponse {
	return CreateWorldStaffApplicationDecideResponseFromJSONTyped(json, false);
}
export function CreateWorldStaffApplicationDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffApplicationDecideResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldStaffApplicationDecideResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldStaffApplicationDecideResponseToJSON(value?: CreateWorldStaffApplicationDecideResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldStaffApplicationDecideResponseDataToJSON(value.data),
	};
}
