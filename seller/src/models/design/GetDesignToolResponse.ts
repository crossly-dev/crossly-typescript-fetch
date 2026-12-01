import { GetDesignToolResponseData, GetDesignToolResponseDataFromJSON, GetDesignToolResponseDataToJSON } from './GetDesignToolResponseData.ts';
export interface GetDesignToolResponse {
	data: GetDesignToolResponseData;
}
export function GetDesignToolResponseFromJSON(json: any): GetDesignToolResponse {
	return GetDesignToolResponseFromJSONTyped(json, false);
}
export function GetDesignToolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDesignToolResponse {
	if (json == null) return json;
	return {
		'data': GetDesignToolResponseDataFromJSON(json['data']),
	};
}
export function GetDesignToolResponseToJSON(value?: GetDesignToolResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDesignToolResponseDataToJSON(value.data),
	};
}
