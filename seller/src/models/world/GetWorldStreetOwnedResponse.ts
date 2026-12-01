import { GetWorldStreetOwnedResponseData, GetWorldStreetOwnedResponseDataFromJSON, GetWorldStreetOwnedResponseDataToJSON } from './GetWorldStreetOwnedResponseData.ts';
export interface GetWorldStreetOwnedResponse {
	data: GetWorldStreetOwnedResponseData;
}
export function GetWorldStreetOwnedResponseFromJSON(json: any): GetWorldStreetOwnedResponse {
	return GetWorldStreetOwnedResponseFromJSONTyped(json, false);
}
export function GetWorldStreetOwnedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponse {
	if (json == null) return json;
	return {
		'data': GetWorldStreetOwnedResponseDataFromJSON(json['data']),
	};
}
export function GetWorldStreetOwnedResponseToJSON(value?: GetWorldStreetOwnedResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldStreetOwnedResponseDataToJSON(value.data),
	};
}
