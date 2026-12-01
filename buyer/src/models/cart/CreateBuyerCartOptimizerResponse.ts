import { CreateBuyerCartOptimizerResponseData, CreateBuyerCartOptimizerResponseDataFromJSON, CreateBuyerCartOptimizerResponseDataToJSON } from './CreateBuyerCartOptimizerResponseData.ts';
export interface CreateBuyerCartOptimizerResponse {
	data: CreateBuyerCartOptimizerResponseData;
}
export function CreateBuyerCartOptimizerResponseFromJSON(json: any): CreateBuyerCartOptimizerResponse {
	return CreateBuyerCartOptimizerResponseFromJSONTyped(json, false);
}
export function CreateBuyerCartOptimizerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerCartOptimizerResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerCartOptimizerResponseToJSON(value?: CreateBuyerCartOptimizerResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerCartOptimizerResponseDataToJSON(value.data),
	};
}
