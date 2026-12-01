import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingEventRequestOneOf3Order,
  CreateListingEventRequestOneOf3OrderFromJSON,
  CreateListingEventRequestOneOf3OrderFromJSONTyped,
  CreateListingEventRequestOneOf3OrderToJSON,
} from './CreateListingEventRequestOneOf3Order.ts';
import {
  CreateListingEventRequestOneOfChanges,
  CreateListingEventRequestOneOfChangesFromJSON,
  CreateListingEventRequestOneOfChangesFromJSONTyped,
  CreateListingEventRequestOneOfChangesToJSON,
} from './CreateListingEventRequestOneOfChanges.ts';

export interface CreateListingEventRequest {
  type: string;
  changes?: CreateListingEventRequestOneOfChanges;
  eventId: string;
  sequence: number;
  occurredAt?: string;
  reason?: string;
  newExternalId?: string;
  price?: number;
  quantity?: number;
  order?: CreateListingEventRequestOneOf3Order;
}

export function CreateListingEventRequestFromJSON(json: any): CreateListingEventRequest {
  return CreateListingEventRequestFromJSONTyped(json, false);
}

export function CreateListingEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEventRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'changes': !exists(json, 'changes') ? undefined : CreateListingEventRequestOneOfChangesFromJSON(json['changes']),
    'eventId': json['eventId'],
    'sequence': json['sequence'],
    'occurredAt': !exists(json, 'occurredAt') ? undefined : json['occurredAt'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'newExternalId': !exists(json, 'newExternalId') ? undefined : json['newExternalId'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'order': !exists(json, 'order') ? undefined : CreateListingEventRequestOneOf3OrderFromJSON(json['order']),
  };
}

export function CreateListingEventRequestToJSON(value?: CreateListingEventRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'changes': CreateListingEventRequestOneOfChangesToJSON(value.changes),
    'eventId': value.eventId,
    'sequence': value.sequence,
    'occurredAt': value.occurredAt,
    'reason': value.reason,
    'newExternalId': value.newExternalId,
    'price': value.price,
    'quantity': value.quantity,
    'order': CreateListingEventRequestOneOf3OrderToJSON(value.order),
  };
}

