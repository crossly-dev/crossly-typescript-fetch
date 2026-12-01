import { DeleteCustomChannelResponseData, DeleteCustomChannelResponseDataFromJSON, DeleteCustomChannelResponseDataToJSON } from './DeleteCustomChannelResponseData.ts';
export interface DeleteCustomChannelResponse {
	data: DeleteCustomChannelResponseData;
}
export function DeleteCustomChannelResponseFromJSON(json: any): DeleteCustomChannelResponse {
	return DeleteCustomChannelResponseFromJSONTyped(json, false);
}
export function DeleteCustomChannelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCustomChannelResponse {
	if (json == null) return json;
	return {
		'data': DeleteCustomChannelResponseDataFromJSON(json['data']),
	};
}
export function DeleteCustomChannelResponseToJSON(value?: DeleteCustomChannelResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteCustomChannelResponseDataToJSON(value.data),
	};
}
