import { CreateStallBookResponseBooking, CreateStallBookResponseBookingFromJSON, CreateStallBookResponseBookingToJSON } from './CreateStallBookResponseBooking.ts';
export interface CreateStallBookResponse {
	booking: CreateStallBookResponseBooking;
}
export function CreateStallBookResponseFromJSON(json: any): CreateStallBookResponse {
	return CreateStallBookResponseFromJSONTyped(json, false);
}
export function CreateStallBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponse {
	if (json == null) return json;
	return {
		'booking': CreateStallBookResponseBookingFromJSON(json['booking']),
	};
}
export function CreateStallBookResponseToJSON(value?: CreateStallBookResponse | null): any {
	if (value == null) return value;
	return {
		'booking': CreateStallBookResponseBookingToJSON(value.booking),
	};
}
