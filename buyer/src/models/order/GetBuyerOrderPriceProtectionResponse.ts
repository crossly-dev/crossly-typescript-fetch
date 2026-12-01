import { exists } from '../../runtime.ts';
import { GetBuyerOrderPriceProtectionResponseData, GetBuyerOrderPriceProtectionResponseDataFromJSON, GetBuyerOrderPriceProtectionResponseDataToJSON } from './GetBuyerOrderPriceProtectionResponseData.ts';
export interface GetBuyerOrderPriceProtectionResponse {
	data?: GetBuyerOrderPriceProtectionResponseData | null;
}
export function GetBuyerOrderPriceProtectionResponseFromJSON(json: any): GetBuyerOrderPriceProtectionResponse {
	return GetBuyerOrderPriceProtectionResponseFromJSONTyped(json, false);
}
export function GetBuyerOrderPriceProtectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderPriceProtectionResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerOrderPriceProtectionResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerOrderPriceProtectionResponseToJSON(value?: GetBuyerOrderPriceProtectionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerOrderPriceProtectionResponseDataToJSON(value.data),
	};
}
