import { CreateWholesaleBuyerInviteResponseData, CreateWholesaleBuyerInviteResponseDataFromJSON, CreateWholesaleBuyerInviteResponseDataToJSON } from './CreateWholesaleBuyerInviteResponseData.ts';
export interface CreateWholesaleBuyerInviteResponse {
	data: CreateWholesaleBuyerInviteResponseData;
}
export function CreateWholesaleBuyerInviteResponseFromJSON(json: any): CreateWholesaleBuyerInviteResponse {
	return CreateWholesaleBuyerInviteResponseFromJSONTyped(json, false);
}
export function CreateWholesaleBuyerInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleBuyerInviteResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleBuyerInviteResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleBuyerInviteResponseToJSON(value?: CreateWholesaleBuyerInviteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleBuyerInviteResponseDataToJSON(value.data),
	};
}
