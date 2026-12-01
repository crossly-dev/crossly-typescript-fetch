import { exists } from '../../runtime.ts';
import { BuyerCompanyResponseData, BuyerCompanyResponseDataFromJSON, BuyerCompanyResponseDataToJSON } from './BuyerCompanyResponseData.ts';
export interface BuyerCompanyResponse {
	data?: BuyerCompanyResponseData | null;
}
export function BuyerCompanyResponseFromJSON(json: any): BuyerCompanyResponse {
	return BuyerCompanyResponseFromJSONTyped(json, false);
}
export function BuyerCompanyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerCompanyResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : BuyerCompanyResponseDataFromJSON(json['data']),
	};
}
export function BuyerCompanyResponseToJSON(value?: BuyerCompanyResponse | null): any {
	if (value == null) return value;
	return {
		'data': BuyerCompanyResponseDataToJSON(value.data),
	};
}
