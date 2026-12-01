import { GetDiscountGiftCardSettingResponseData, GetDiscountGiftCardSettingResponseDataFromJSON, GetDiscountGiftCardSettingResponseDataToJSON } from './GetDiscountGiftCardSettingResponseData.ts';
export interface GetDiscountGiftCardSettingResponse {
	data: GetDiscountGiftCardSettingResponseData;
}
export function GetDiscountGiftCardSettingResponseFromJSON(json: any): GetDiscountGiftCardSettingResponse {
	return GetDiscountGiftCardSettingResponseFromJSONTyped(json, false);
}
export function GetDiscountGiftCardSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountGiftCardSettingResponse {
	if (json == null) return json;
	return {
		'data': GetDiscountGiftCardSettingResponseDataFromJSON(json['data']),
	};
}
export function GetDiscountGiftCardSettingResponseToJSON(value?: GetDiscountGiftCardSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDiscountGiftCardSettingResponseDataToJSON(value.data),
	};
}
