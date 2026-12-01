import { CreateBuyerCartQuoteResponseData, CreateBuyerCartQuoteResponseDataFromJSON, CreateBuyerCartQuoteResponseDataToJSON } from './CreateBuyerCartQuoteResponseData.ts';
import { CreateBuyerCartQuoteResponseMeta, CreateBuyerCartQuoteResponseMetaFromJSON, CreateBuyerCartQuoteResponseMetaToJSON } from './CreateBuyerCartQuoteResponseMeta.ts';
export interface CreateBuyerCartQuoteResponse {
	data: CreateBuyerCartQuoteResponseData;
	meta: CreateBuyerCartQuoteResponseMeta;
}
export function CreateBuyerCartQuoteResponseFromJSON(json: any): CreateBuyerCartQuoteResponse {
	return CreateBuyerCartQuoteResponseFromJSONTyped(json, false);
}
export function CreateBuyerCartQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartQuoteResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerCartQuoteResponseDataFromJSON(json['data']),
		'meta': CreateBuyerCartQuoteResponseMetaFromJSON(json['meta']),
	};
}
export function CreateBuyerCartQuoteResponseToJSON(value?: CreateBuyerCartQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerCartQuoteResponseDataToJSON(value.data),
		'meta': CreateBuyerCartQuoteResponseMetaToJSON(value.meta),
	};
}
