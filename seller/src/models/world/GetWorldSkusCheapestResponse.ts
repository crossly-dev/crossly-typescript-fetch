import { exists } from '../../runtime.ts';
import { GetWorldSkusCheapestResponseData, GetWorldSkusCheapestResponseDataFromJSON, GetWorldSkusCheapestResponseDataToJSON } from './GetWorldSkusCheapestResponseData.ts';
export interface GetWorldSkusCheapestResponse {
	data?: GetWorldSkusCheapestResponseData | null;
}
export function GetWorldSkusCheapestResponseFromJSON(json: any): GetWorldSkusCheapestResponse {
	return GetWorldSkusCheapestResponseFromJSONTyped(json, false);
}
export function GetWorldSkusCheapestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSkusCheapestResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetWorldSkusCheapestResponseDataFromJSON(json['data']),
	};
}
export function GetWorldSkusCheapestResponseToJSON(value?: GetWorldSkusCheapestResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldSkusCheapestResponseDataToJSON(value.data),
	};
}
