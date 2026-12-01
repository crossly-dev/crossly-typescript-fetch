import { UpdateWorldStallBookingBoothResponseData, UpdateWorldStallBookingBoothResponseDataFromJSON, UpdateWorldStallBookingBoothResponseDataToJSON } from './UpdateWorldStallBookingBoothResponseData.ts';
export interface UpdateWorldStallBookingBoothResponse {
	data: UpdateWorldStallBookingBoothResponseData;
}
export function UpdateWorldStallBookingBoothResponseFromJSON(json: any): UpdateWorldStallBookingBoothResponse {
	return UpdateWorldStallBookingBoothResponseFromJSONTyped(json, false);
}
export function UpdateWorldStallBookingBoothResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldStallBookingBoothResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldStallBookingBoothResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldStallBookingBoothResponseToJSON(value?: UpdateWorldStallBookingBoothResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldStallBookingBoothResponseDataToJSON(value.data),
	};
}
