import { CreateOrderLinkListingResponseStubArchived, CreateOrderLinkListingResponseStubArchivedFromJSON, CreateOrderLinkListingResponseStubArchivedToJSON } from './CreateOrderLinkListingResponseStubArchived.ts';
export interface CreateOrderLinkListingResponse {
	saleId: string;
	orderId?: string | null;
	listingId: string;
	platformListingId: string;
	inventoryItemId?: string | null;
	reparented: boolean;
	quantityAfter: number;
	soldOut: boolean;
	delistJobsEnqueued: number;
	quantityUpdateJobs: number;
	stubArchived: CreateOrderLinkListingResponseStubArchived;
}
export function CreateOrderLinkListingResponseFromJSON(json: any): CreateOrderLinkListingResponse {
	return CreateOrderLinkListingResponseFromJSONTyped(json, false);
}
export function CreateOrderLinkListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLinkListingResponse {
	if (json == null) return json;
	return {
		'saleId': json['saleId'],
		'orderId': json['orderId'] ?? undefined,
		'listingId': json['listingId'],
		'platformListingId': json['platformListingId'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'reparented': json['reparented'],
		'quantityAfter': json['quantityAfter'],
		'soldOut': json['soldOut'],
		'delistJobsEnqueued': json['delistJobsEnqueued'],
		'quantityUpdateJobs': json['quantityUpdateJobs'],
		'stubArchived': CreateOrderLinkListingResponseStubArchivedFromJSON(json['stubArchived']),
	};
}
export function CreateOrderLinkListingResponseToJSON(value?: CreateOrderLinkListingResponse | null): any {
	if (value == null) return value;
	return {
		'saleId': value.saleId,
		'orderId': value.orderId,
		'listingId': value.listingId,
		'platformListingId': value.platformListingId,
		'inventoryItemId': value.inventoryItemId,
		'reparented': value.reparented,
		'quantityAfter': value.quantityAfter,
		'soldOut': value.soldOut,
		'delistJobsEnqueued': value.delistJobsEnqueued,
		'quantityUpdateJobs': value.quantityUpdateJobs,
		'stubArchived': CreateOrderLinkListingResponseStubArchivedToJSON(value.stubArchived),
	};
}
