import { CreatePayoutPayoutResponseData, CreatePayoutPayoutResponseDataFromJSON, CreatePayoutPayoutResponseDataToJSON } from './CreatePayoutPayoutResponseData.ts';
export interface CreatePayoutPayoutResponse {
	data: CreatePayoutPayoutResponseData;
}
export function CreatePayoutPayoutResponseFromJSON(json: any): CreatePayoutPayoutResponse {
	return CreatePayoutPayoutResponseFromJSONTyped(json, false);
}
export function CreatePayoutPayoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutPayoutResponse {
	if (json == null) return json;
	return {
		'data': CreatePayoutPayoutResponseDataFromJSON(json['data']),
	};
}
export function CreatePayoutPayoutResponseToJSON(value?: CreatePayoutPayoutResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePayoutPayoutResponseDataToJSON(value.data),
	};
}
