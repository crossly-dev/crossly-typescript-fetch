import { UpdateDesignToolResponseData, UpdateDesignToolResponseDataFromJSON, UpdateDesignToolResponseDataToJSON } from './UpdateDesignToolResponseData.ts';
export interface UpdateDesignToolResponse {
	data: UpdateDesignToolResponseData;
}
export function UpdateDesignToolResponseFromJSON(json: any): UpdateDesignToolResponse {
	return UpdateDesignToolResponseFromJSONTyped(json, false);
}
export function UpdateDesignToolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDesignToolResponse {
	if (json == null) return json;
	return {
		'data': UpdateDesignToolResponseDataFromJSON(json['data']),
	};
}
export function UpdateDesignToolResponseToJSON(value?: UpdateDesignToolResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateDesignToolResponseDataToJSON(value.data),
	};
}
