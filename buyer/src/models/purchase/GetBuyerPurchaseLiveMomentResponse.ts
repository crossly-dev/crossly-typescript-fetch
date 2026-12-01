import { exists } from '../../runtime.ts';
import { GetBuyerPurchaseLiveMomentResponseData, GetBuyerPurchaseLiveMomentResponseDataFromJSON, GetBuyerPurchaseLiveMomentResponseDataToJSON } from './GetBuyerPurchaseLiveMomentResponseData.ts';
export interface GetBuyerPurchaseLiveMomentResponse {
	data?: GetBuyerPurchaseLiveMomentResponseData | null;
}
export function GetBuyerPurchaseLiveMomentResponseFromJSON(json: any): GetBuyerPurchaseLiveMomentResponse {
	return GetBuyerPurchaseLiveMomentResponseFromJSONTyped(json, false);
}
export function GetBuyerPurchaseLiveMomentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseLiveMomentResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerPurchaseLiveMomentResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerPurchaseLiveMomentResponseToJSON(value?: GetBuyerPurchaseLiveMomentResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerPurchaseLiveMomentResponseDataToJSON(value.data),
	};
}
