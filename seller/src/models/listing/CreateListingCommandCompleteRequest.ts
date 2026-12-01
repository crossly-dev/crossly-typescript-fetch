import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCommandCompleteRequest {
  newExternalId?: string;
  platformRefundId?: string;
  amount?: number;
  trackingNumber?: string;
  carrier?: string;
  platformMessageId?: string;
}

export function CreateListingCommandCompleteRequestFromJSON(json: any): CreateListingCommandCompleteRequest {
  return CreateListingCommandCompleteRequestFromJSONTyped(json, false);
}

export function CreateListingCommandCompleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCommandCompleteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'newExternalId': !exists(json, 'newExternalId') ? undefined : json['newExternalId'],
    'platformRefundId': !exists(json, 'platformRefundId') ? undefined : json['platformRefundId'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'platformMessageId': !exists(json, 'platformMessageId') ? undefined : json['platformMessageId'],
  };
}

export function CreateListingCommandCompleteRequestToJSON(value?: CreateListingCommandCompleteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'newExternalId': value.newExternalId,
    'platformRefundId': value.platformRefundId,
    'amount': value.amount,
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
    'platformMessageId': value.platformMessageId,
  };
}

