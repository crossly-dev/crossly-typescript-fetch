import { GetBuyerCollectionSetResponseData, GetBuyerCollectionSetResponseDataFromJSON, GetBuyerCollectionSetResponseDataToJSON } from './GetBuyerCollectionSetResponseData.ts';
export interface GetBuyerCollectionSetResponse {
	data: GetBuyerCollectionSetResponseData;
}
export function GetBuyerCollectionSetResponseFromJSON(json: any): GetBuyerCollectionSetResponse {
	return GetBuyerCollectionSetResponseFromJSONTyped(json, false);
}
export function GetBuyerCollectionSetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionSetResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerCollectionSetResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerCollectionSetResponseToJSON(value?: GetBuyerCollectionSetResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerCollectionSetResponseDataToJSON(value.data),
	};
}
