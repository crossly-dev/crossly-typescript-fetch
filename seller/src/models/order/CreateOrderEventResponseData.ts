import { exists } from '../../runtime.ts';
import { CreateListingEventResponseError, CreateListingEventResponseErrorFromJSON, CreateListingEventResponseErrorToJSON } from '../listing/CreateListingEventResponseError.ts';
export interface CreateOrderEventResponseData {
	eventId: string;
	status: CreateOrderEventResponseDataStatusEnum;
	orderId?: string | null;
	/** The open command this event completed, when there was one. */
	completedCommandId?: string | null;
	error?: CreateListingEventResponseError | null;
}
export enum CreateOrderEventResponseDataStatusEnum {
	Applied = 'applied',
	Rejected = 'rejected',
	Stale = 'stale',
	Duplicate = 'duplicate'
}
export function CreateOrderEventResponseDataFromJSON(json: any): CreateOrderEventResponseData {
	return CreateOrderEventResponseDataFromJSONTyped(json, false);
}
export function CreateOrderEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderEventResponseData {
	if (json == null) return json;
	return {
		'eventId': json['eventId'],
		'status': json['status'],
		'orderId': json['orderId'] ?? undefined,
		'completedCommandId': json['completedCommandId'] ?? undefined,
		'error': !exists(json, 'error') ? undefined : CreateListingEventResponseErrorFromJSON(json['error']),
	};
}
export function CreateOrderEventResponseDataToJSON(value?: CreateOrderEventResponseData | null): any {
	if (value == null) return value;
	return {
		'eventId': value.eventId,
		'status': value.status,
		'orderId': value.orderId,
		'completedCommandId': value.completedCommandId,
		'error': CreateListingEventResponseErrorToJSON(value.error),
	};
}
