import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderLinkListingResponseStubArchived,
  CreateOrderLinkListingResponseStubArchivedFromJSON,
  CreateOrderLinkListingResponseStubArchivedFromJSONTyped,
  CreateOrderLinkListingResponseStubArchivedToJSON,
} from './CreateOrderLinkListingResponseStubArchived.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'saleId': json['saleId'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'listingId': json['listingId'],
    'platformListingId': json['platformListingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'reparented': json['reparented'],
    'quantityAfter': json['quantityAfter'],
    'soldOut': json['soldOut'],
    'delistJobsEnqueued': json['delistJobsEnqueued'],
    'quantityUpdateJobs': json['quantityUpdateJobs'],
    'stubArchived': CreateOrderLinkListingResponseStubArchivedFromJSON(json['stubArchived']),
  };
}

export function CreateOrderLinkListingResponseToJSON(value?: CreateOrderLinkListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

