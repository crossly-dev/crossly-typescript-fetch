import { CreateSpatialInviteAcceptResponseData, CreateSpatialInviteAcceptResponseDataFromJSON, CreateSpatialInviteAcceptResponseDataToJSON } from './CreateSpatialInviteAcceptResponseData.ts';
export interface CreateSpatialInviteAcceptResponse {
	data: CreateSpatialInviteAcceptResponseData;
}
export function CreateSpatialInviteAcceptResponseFromJSON(json: any): CreateSpatialInviteAcceptResponse {
	return CreateSpatialInviteAcceptResponseFromJSONTyped(json, false);
}
export function CreateSpatialInviteAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialInviteAcceptResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialInviteAcceptResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialInviteAcceptResponseToJSON(value?: CreateSpatialInviteAcceptResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialInviteAcceptResponseDataToJSON(value.data),
	};
}
