import { exists } from '../../runtime.ts';
import { UpdateStallBookingRequestAwning, UpdateStallBookingRequestAwningFromJSON, UpdateStallBookingRequestAwningToJSON } from './UpdateStallBookingRequestAwning.ts';
import { UpdateStallBookingRequestBooth, UpdateStallBookingRequestBoothFromJSON, UpdateStallBookingRequestBoothToJSON } from './UpdateStallBookingRequestBooth.ts';
export interface UpdateStallBookingRequest {
	listingIds?: Array<string>;
	awning?: UpdateStallBookingRequestAwning;
	booth?: UpdateStallBookingRequestBooth | null;
	sign?: string | null;
	attendant?: boolean;
}
export function UpdateStallBookingRequestFromJSON(json: any): UpdateStallBookingRequest {
	return UpdateStallBookingRequestFromJSONTyped(json, false);
}
export function UpdateStallBookingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStallBookingRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'] ?? undefined,
		'awning': !exists(json, 'awning') ? undefined : UpdateStallBookingRequestAwningFromJSON(json['awning']),
		'booth': !exists(json, 'booth') ? undefined : UpdateStallBookingRequestBoothFromJSON(json['booth']),
		'sign': json['sign'] ?? undefined,
		'attendant': json['attendant'] ?? undefined,
	};
}
export function UpdateStallBookingRequestToJSON(value?: UpdateStallBookingRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'awning': UpdateStallBookingRequestAwningToJSON(value.awning),
		'booth': UpdateStallBookingRequestBoothToJSON(value.booth),
		'sign': value.sign,
		'attendant': value.attendant,
	};
}
