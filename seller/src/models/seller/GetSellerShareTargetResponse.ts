import { GetSellerShareTargetResponseData, GetSellerShareTargetResponseDataFromJSON, GetSellerShareTargetResponseDataToJSON } from './GetSellerShareTargetResponseData.ts';
export interface GetSellerShareTargetResponse {
	data: GetSellerShareTargetResponseData;
}
export function GetSellerShareTargetResponseFromJSON(json: any): GetSellerShareTargetResponse {
	return GetSellerShareTargetResponseFromJSONTyped(json, false);
}
export function GetSellerShareTargetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerShareTargetResponse {
	if (json == null) return json;
	return {
		'data': GetSellerShareTargetResponseDataFromJSON(json['data']),
	};
}
export function GetSellerShareTargetResponseToJSON(value?: GetSellerShareTargetResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSellerShareTargetResponseDataToJSON(value.data),
	};
}
