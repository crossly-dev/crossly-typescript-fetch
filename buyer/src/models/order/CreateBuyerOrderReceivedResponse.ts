import { CreateBuyerOrderReceivedResponseData, CreateBuyerOrderReceivedResponseDataFromJSON, CreateBuyerOrderReceivedResponseDataToJSON } from './CreateBuyerOrderReceivedResponseData.ts';
export interface CreateBuyerOrderReceivedResponse {
	data: CreateBuyerOrderReceivedResponseData;
}
export function CreateBuyerOrderReceivedResponseFromJSON(json: any): CreateBuyerOrderReceivedResponse {
	return CreateBuyerOrderReceivedResponseFromJSONTyped(json, false);
}
export function CreateBuyerOrderReceivedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderReceivedResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerOrderReceivedResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerOrderReceivedResponseToJSON(value?: CreateBuyerOrderReceivedResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerOrderReceivedResponseDataToJSON(value.data),
	};
}
