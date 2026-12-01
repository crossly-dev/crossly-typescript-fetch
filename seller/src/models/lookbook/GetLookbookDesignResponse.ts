import { GetLookbookDesignResponseData, GetLookbookDesignResponseDataFromJSON, GetLookbookDesignResponseDataToJSON } from './GetLookbookDesignResponseData.ts';
export interface GetLookbookDesignResponse {
	data: GetLookbookDesignResponseData;
}
export function GetLookbookDesignResponseFromJSON(json: any): GetLookbookDesignResponse {
	return GetLookbookDesignResponseFromJSONTyped(json, false);
}
export function GetLookbookDesignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLookbookDesignResponse {
	if (json == null) return json;
	return {
		'data': GetLookbookDesignResponseDataFromJSON(json['data']),
	};
}
export function GetLookbookDesignResponseToJSON(value?: GetLookbookDesignResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLookbookDesignResponseDataToJSON(value.data),
	};
}
