import { UpdateListingCustomChannelResponseData, UpdateListingCustomChannelResponseDataFromJSON, UpdateListingCustomChannelResponseDataToJSON } from './UpdateListingCustomChannelResponseData.ts';
export interface UpdateListingCustomChannelResponse {
	data: UpdateListingCustomChannelResponseData;
}
export function UpdateListingCustomChannelResponseFromJSON(json: any): UpdateListingCustomChannelResponse {
	return UpdateListingCustomChannelResponseFromJSONTyped(json, false);
}
export function UpdateListingCustomChannelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomChannelResponse {
	if (json == null) return json;
	return {
		'data': UpdateListingCustomChannelResponseDataFromJSON(json['data']),
	};
}
export function UpdateListingCustomChannelResponseToJSON(value?: UpdateListingCustomChannelResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateListingCustomChannelResponseDataToJSON(value.data),
	};
}
