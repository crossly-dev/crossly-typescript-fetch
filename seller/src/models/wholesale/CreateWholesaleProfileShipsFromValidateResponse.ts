import { CreateWholesaleProfileShipsFromValidateResponseData, CreateWholesaleProfileShipsFromValidateResponseDataFromJSON, CreateWholesaleProfileShipsFromValidateResponseDataToJSON } from './CreateWholesaleProfileShipsFromValidateResponseData.ts';
export interface CreateWholesaleProfileShipsFromValidateResponse {
	data: CreateWholesaleProfileShipsFromValidateResponseData;
}
export function CreateWholesaleProfileShipsFromValidateResponseFromJSON(json: any): CreateWholesaleProfileShipsFromValidateResponse {
	return CreateWholesaleProfileShipsFromValidateResponseFromJSONTyped(json, false);
}
export function CreateWholesaleProfileShipsFromValidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleProfileShipsFromValidateResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleProfileShipsFromValidateResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleProfileShipsFromValidateResponseToJSON(value?: CreateWholesaleProfileShipsFromValidateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleProfileShipsFromValidateResponseDataToJSON(value.data),
	};
}
