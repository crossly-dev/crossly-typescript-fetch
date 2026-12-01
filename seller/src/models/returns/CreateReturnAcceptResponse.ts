import { exists, mapValues } from '../../runtime.ts';
import {
  ListReturnsItemReturnTracking,
  ListReturnsItemReturnTrackingFromJSON,
  ListReturnsItemReturnTrackingFromJSONTyped,
  ListReturnsItemReturnTrackingToJSON,
} from './ListReturnsItemReturnTracking.ts';

export interface CreateReturnAcceptResponse {
  id: string;
  source: string;
  platform: string;
  orderId?: string | null;
  purchaseId: string;
  reason: string;
  buyerNote?: string | null;
  photoUrls: Array<string>;
  state: string;
  awaitingParty?: string | null;
  /**
   * The seller can accept or decline it now (false once it is with Crossly).
   */
  actionable: boolean;
  respondBy?: Date | null;
  returnLabelUrl?: string | null;
  returnTracking?: ListReturnsItemReturnTracking | null;
  returnRecordId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  labelUrl?: string | null;
  refund?: { [key: string]: any; } | null;
}

export function CreateReturnAcceptResponseFromJSON(json: any): CreateReturnAcceptResponse {
  return CreateReturnAcceptResponseFromJSONTyped(json, false);
}

export function CreateReturnAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'source': json['source'],
    'platform': json['platform'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'purchaseId': json['purchaseId'],
    'reason': json['reason'],
    'buyerNote': !exists(json, 'buyerNote') ? undefined : json['buyerNote'],
    'photoUrls': json['photoUrls'],
    'state': json['state'],
    'awaitingParty': !exists(json, 'awaitingParty') ? undefined : json['awaitingParty'],
    'actionable': json['actionable'],
    'respondBy': !exists(json, 'respondBy') ? undefined : (json['respondBy'] === null ? null : new Date(json['respondBy'])),
    'returnLabelUrl': !exists(json, 'returnLabelUrl') ? undefined : json['returnLabelUrl'],
    'returnTracking': !exists(json, 'returnTracking') ? undefined : ListReturnsItemReturnTrackingFromJSON(json['returnTracking']),
    'returnRecordId': !exists(json, 'returnRecordId') ? undefined : json['returnRecordId'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'refund': !exists(json, 'refund') ? undefined : json['refund'],
  };
}

export function CreateReturnAcceptResponseToJSON(value?: CreateReturnAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'source': value.source,
    'platform': value.platform,
    'orderId': value.orderId,
    'purchaseId': value.purchaseId,
    'reason': value.reason,
    'buyerNote': value.buyerNote,
    'photoUrls': value.photoUrls,
    'state': value.state,
    'awaitingParty': value.awaitingParty,
    'actionable': value.actionable,
    'respondBy': value.respondBy === undefined ? undefined : (value.respondBy === null ? null : value.respondBy.toISOString()),
    'returnLabelUrl': value.returnLabelUrl,
    'returnTracking': ListReturnsItemReturnTrackingToJSON(value.returnTracking),
    'returnRecordId': value.returnRecordId,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'labelUrl': value.labelUrl,
    'refund': value.refund,
  };
}

