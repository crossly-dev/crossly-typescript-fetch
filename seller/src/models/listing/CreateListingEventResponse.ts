import { exists } from '../../runtime.ts';
import { CreateListingEventResponseError, CreateListingEventResponseErrorFromJSON, CreateListingEventResponseErrorToJSON } from './CreateListingEventResponseError.ts';
export interface CreateListingEventResponse {
	eventId: string;
	status: CreateListingEventResponseStatusEnum;
	listingId?: string | null;
	/** Set when an item.sold created (or found) a sale. */
	saleId?: string | null;
	error?: CreateListingEventResponseError | null;
}
export enum CreateListingEventResponseStatusEnum {
	Applied = 'applied',
	Rejected = 'rejected',
	Stale = 'stale',
	Duplicate = 'duplicate'
}
export function CreateListingEventResponseFromJSON(json: any): CreateListingEventResponse {
	return CreateListingEventResponseFromJSONTyped(json, false);
}
export function CreateListingEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEventResponse {
	if (json == null) return json;
	return {
		'eventId': json['eventId'],
		'status': json['status'],
		'listingId': json['listingId'] ?? undefined,
		'saleId': json['saleId'] ?? undefined,
		'error': !exists(json, 'error') ? undefined : CreateListingEventResponseErrorFromJSON(json['error']),
	};
}
export function CreateListingEventResponseToJSON(value?: CreateListingEventResponse | null): any {
	if (value == null) return value;
	return {
		'eventId': value.eventId,
		'status': value.status,
		'listingId': value.listingId,
		'saleId': value.saleId,
		'error': CreateListingEventResponseErrorToJSON(value.error),
	};
}
