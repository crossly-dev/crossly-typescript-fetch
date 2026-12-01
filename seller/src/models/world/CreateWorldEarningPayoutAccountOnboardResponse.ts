import { CreateWorldEarningPayoutAccountOnboardResponseData, CreateWorldEarningPayoutAccountOnboardResponseDataFromJSON, CreateWorldEarningPayoutAccountOnboardResponseDataToJSON } from './CreateWorldEarningPayoutAccountOnboardResponseData.ts';
export interface CreateWorldEarningPayoutAccountOnboardResponse {
	data: CreateWorldEarningPayoutAccountOnboardResponseData;
}
export function CreateWorldEarningPayoutAccountOnboardResponseFromJSON(json: any): CreateWorldEarningPayoutAccountOnboardResponse {
	return CreateWorldEarningPayoutAccountOnboardResponseFromJSONTyped(json, false);
}
export function CreateWorldEarningPayoutAccountOnboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldEarningPayoutAccountOnboardResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldEarningPayoutAccountOnboardResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldEarningPayoutAccountOnboardResponseToJSON(value?: CreateWorldEarningPayoutAccountOnboardResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldEarningPayoutAccountOnboardResponseDataToJSON(value.data),
	};
}
