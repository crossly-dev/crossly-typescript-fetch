import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderShipGroupLabelResponseMembers,
  CreateOrderShipGroupLabelResponseMembersFromJSON,
  CreateOrderShipGroupLabelResponseMembersFromJSONTyped,
  CreateOrderShipGroupLabelResponseMembersToJSON,
} from './CreateOrderShipGroupLabelResponseMembers.ts';
import {
  CreateOrderShipGroupLabelResponseRefunds,
  CreateOrderShipGroupLabelResponseRefundsFromJSON,
  CreateOrderShipGroupLabelResponseRefundsFromJSONTyped,
  CreateOrderShipGroupLabelResponseRefundsToJSON,
} from './CreateOrderShipGroupLabelResponseRefunds.ts';

export interface CreateOrderShipGroupLabelResponse {
  key: string;
  leadOrderId: string;
  trackingNumber?: string | null;
  labelUrl?: string | null;
  carrier?: string | null;
  service?: string | null;
  members: Array<CreateOrderShipGroupLabelResponseMembers>;
  /**
   * refundShipping: each Crossly buyer's refund (dollars), or why it did not go through.
   */
  refunds: Array<CreateOrderShipGroupLabelResponseRefunds>;
}

export function CreateOrderShipGroupLabelResponseFromJSON(json: any): CreateOrderShipGroupLabelResponse {
  return CreateOrderShipGroupLabelResponseFromJSONTyped(json, false);
}

export function CreateOrderShipGroupLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderShipGroupLabelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'leadOrderId': json['leadOrderId'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'service': !exists(json, 'service') ? undefined : json['service'],
    'members': ((json['members'] as Array<any>).map(CreateOrderShipGroupLabelResponseMembersFromJSON)),
    'refunds': ((json['refunds'] as Array<any>).map(CreateOrderShipGroupLabelResponseRefundsFromJSON)),
  };
}

export function CreateOrderShipGroupLabelResponseToJSON(value?: CreateOrderShipGroupLabelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'leadOrderId': value.leadOrderId,
    'trackingNumber': value.trackingNumber,
    'labelUrl': value.labelUrl,
    'carrier': value.carrier,
    'service': value.service,
    'members': ((value.members as Array<any>).map(CreateOrderShipGroupLabelResponseMembersToJSON)),
    'refunds': ((value.refunds as Array<any>).map(CreateOrderShipGroupLabelResponseRefundsToJSON)),
  };
}

