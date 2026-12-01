import { CreateWorldStreetOwnedUpkeepPayResponseData, CreateWorldStreetOwnedUpkeepPayResponseDataFromJSON, CreateWorldStreetOwnedUpkeepPayResponseDataToJSON } from './CreateWorldStreetOwnedUpkeepPayResponseData.ts';
export interface CreateWorldStreetOwnedUpkeepPayResponse {
	data: CreateWorldStreetOwnedUpkeepPayResponseData;
}
export function CreateWorldStreetOwnedUpkeepPayResponseFromJSON(json: any): CreateWorldStreetOwnedUpkeepPayResponse {
	return CreateWorldStreetOwnedUpkeepPayResponseFromJSONTyped(json, false);
}
export function CreateWorldStreetOwnedUpkeepPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStreetOwnedUpkeepPayResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldStreetOwnedUpkeepPayResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldStreetOwnedUpkeepPayResponseToJSON(value?: CreateWorldStreetOwnedUpkeepPayResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldStreetOwnedUpkeepPayResponseDataToJSON(value.data),
	};
}
