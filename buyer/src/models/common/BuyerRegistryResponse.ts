import { BuyerRegistryResponseData, BuyerRegistryResponseDataFromJSON, BuyerRegistryResponseDataToJSON } from './BuyerRegistryResponseData.ts';
export interface BuyerRegistryResponse {
	data: BuyerRegistryResponseData;
}
export function BuyerRegistryResponseFromJSON(json: any): BuyerRegistryResponse {
	return BuyerRegistryResponseFromJSONTyped(json, false);
}
export function BuyerRegistryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRegistryResponse {
	if (json == null) return json;
	return {
		'data': BuyerRegistryResponseDataFromJSON(json['data']),
	};
}
export function BuyerRegistryResponseToJSON(value?: BuyerRegistryResponse | null): any {
	if (value == null) return value;
	return {
		'data': BuyerRegistryResponseDataToJSON(value.data),
	};
}
