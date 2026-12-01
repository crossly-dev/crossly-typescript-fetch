import { GetWorldInteractiveDesignResponseData, GetWorldInteractiveDesignResponseDataFromJSON, GetWorldInteractiveDesignResponseDataToJSON } from './GetWorldInteractiveDesignResponseData.ts';
export interface GetWorldInteractiveDesignResponse {
	data: GetWorldInteractiveDesignResponseData;
}
export function GetWorldInteractiveDesignResponseFromJSON(json: any): GetWorldInteractiveDesignResponse {
	return GetWorldInteractiveDesignResponseFromJSONTyped(json, false);
}
export function GetWorldInteractiveDesignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponse {
	if (json == null) return json;
	return {
		'data': GetWorldInteractiveDesignResponseDataFromJSON(json['data']),
	};
}
export function GetWorldInteractiveDesignResponseToJSON(value?: GetWorldInteractiveDesignResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldInteractiveDesignResponseDataToJSON(value.data),
	};
}
