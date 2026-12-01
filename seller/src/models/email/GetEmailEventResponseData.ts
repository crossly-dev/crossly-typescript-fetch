import { exists, mapValues } from '../../runtime.ts';
import {
  AmountCurrency,
  AmountCurrencyFromJSON,
  AmountCurrencyFromJSONTyped,
  AmountCurrencyToJSON,
} from '../common/AmountCurrency.ts';
import {
  GetEmailEventResponseDataMailbox,
  GetEmailEventResponseDataMailboxFromJSON,
  GetEmailEventResponseDataMailboxFromJSONTyped,
  GetEmailEventResponseDataMailboxToJSON,
} from './GetEmailEventResponseDataMailbox.ts';
import {
  GetEmailEventResponseDataOutcome,
  GetEmailEventResponseDataOutcomeFromJSON,
  GetEmailEventResponseDataOutcomeFromJSONTyped,
  GetEmailEventResponseDataOutcomeToJSON,
} from './GetEmailEventResponseDataOutcome.ts';

export interface GetEmailEventResponseData {
  fields: { [key: string]: any; };
  mailbox?: GetEmailEventResponseDataMailbox | null;
  receiver: string;
  id: string;
  subject: string;
  fromDomain?: string | null;
  platform?: string | null;
  event?: string | null;
  type?: GetEmailEventResponseDataTypeEnum;
  status: string;
  matched: boolean;
  outcome: GetEmailEventResponseDataOutcome;
  title?: string | null;
  orderId?: string | null;
  price?: AmountCurrency | null;
  receivedAt?: string | null;
  createdAt: string;
  reprocessCount: number;
  reprocessedAt?: string | null;
  previewAvailable: boolean;
  canReprocess: boolean;
}

export enum GetEmailEventResponseDataTypeEnum {
  Label = 'label',
  Sale = 'sale',
  Message = 'message',
  Delist = 'delist',
  Offer = 'offer',
  Shipped = 'shipped',
  Notice = 'notice',
  Payout = 'payout',
  Cancel = 'cancel'
}

export function GetEmailEventResponseDataFromJSON(json: any): GetEmailEventResponseData {
  return GetEmailEventResponseDataFromJSONTyped(json, false);
}

export function GetEmailEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fields': json['fields'],
    'mailbox': !exists(json, 'mailbox') ? undefined : GetEmailEventResponseDataMailboxFromJSON(json['mailbox']),
    'receiver': json['receiver'],
    'id': json['id'],
    'subject': json['subject'],
    'fromDomain': !exists(json, 'fromDomain') ? undefined : json['fromDomain'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'event': !exists(json, 'event') ? undefined : json['event'],
    'type': !exists(json, 'type') ? undefined : json['type'],
    'status': json['status'],
    'matched': json['matched'],
    'outcome': GetEmailEventResponseDataOutcomeFromJSON(json['outcome']),
    'title': !exists(json, 'title') ? undefined : json['title'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'price': !exists(json, 'price') ? undefined : AmountCurrencyFromJSON(json['price']),
    'receivedAt': !exists(json, 'receivedAt') ? undefined : json['receivedAt'],
    'createdAt': json['createdAt'],
    'reprocessCount': json['reprocessCount'],
    'reprocessedAt': !exists(json, 'reprocessedAt') ? undefined : json['reprocessedAt'],
    'previewAvailable': json['previewAvailable'],
    'canReprocess': json['canReprocess'],
  };
}

export function GetEmailEventResponseDataToJSON(value?: GetEmailEventResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fields': value.fields,
    'mailbox': GetEmailEventResponseDataMailboxToJSON(value.mailbox),
    'receiver': value.receiver,
    'id': value.id,
    'subject': value.subject,
    'fromDomain': value.fromDomain,
    'platform': value.platform,
    'event': value.event,
    'type': value.type,
    'status': value.status,
    'matched': value.matched,
    'outcome': GetEmailEventResponseDataOutcomeToJSON(value.outcome),
    'title': value.title,
    'orderId': value.orderId,
    'price': AmountCurrencyToJSON(value.price),
    'receivedAt': value.receivedAt,
    'createdAt': value.createdAt,
    'reprocessCount': value.reprocessCount,
    'reprocessedAt': value.reprocessedAt,
    'previewAvailable': value.previewAvailable,
    'canReprocess': value.canReprocess,
  };
}

