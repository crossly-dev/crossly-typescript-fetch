import { GetPublicCreatorRewardReconciliationResponseData, GetPublicCreatorRewardReconciliationResponseDataFromJSON, GetPublicCreatorRewardReconciliationResponseDataToJSON } from './GetPublicCreatorRewardReconciliationResponseData.ts';
export interface GetPublicCreatorRewardReconciliationResponse {
	data: GetPublicCreatorRewardReconciliationResponseData;
}
export function GetPublicCreatorRewardReconciliationResponseFromJSON(json: any): GetPublicCreatorRewardReconciliationResponse {
	return GetPublicCreatorRewardReconciliationResponseFromJSONTyped(json, false);
}
export function GetPublicCreatorRewardReconciliationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicCreatorRewardReconciliationResponse {
	if (json == null) return json;
	return {
		'data': GetPublicCreatorRewardReconciliationResponseDataFromJSON(json['data']),
	};
}
export function GetPublicCreatorRewardReconciliationResponseToJSON(value?: GetPublicCreatorRewardReconciliationResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPublicCreatorRewardReconciliationResponseDataToJSON(value.data),
	};
}
