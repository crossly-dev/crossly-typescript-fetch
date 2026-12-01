import { CreatePayoutConnectOnboardResponseData, CreatePayoutConnectOnboardResponseDataFromJSON, CreatePayoutConnectOnboardResponseDataToJSON } from './CreatePayoutConnectOnboardResponseData.ts';
export interface CreatePayoutConnectOnboardResponse {
	data: CreatePayoutConnectOnboardResponseData;
}
export function CreatePayoutConnectOnboardResponseFromJSON(json: any): CreatePayoutConnectOnboardResponse {
	return CreatePayoutConnectOnboardResponseFromJSONTyped(json, false);
}
export function CreatePayoutConnectOnboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutConnectOnboardResponse {
	if (json == null) return json;
	return {
		'data': CreatePayoutConnectOnboardResponseDataFromJSON(json['data']),
	};
}
export function CreatePayoutConnectOnboardResponseToJSON(value?: CreatePayoutConnectOnboardResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePayoutConnectOnboardResponseDataToJSON(value.data),
	};
}
