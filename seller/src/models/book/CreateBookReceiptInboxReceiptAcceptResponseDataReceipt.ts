import { exists, mapValues } from '../../runtime.ts';
export interface CreateBookReceiptInboxReceiptAcceptResponseDataReceipt {
  id: string;
  status: CreateBookReceiptInboxReceiptAcceptResponseDataReceiptStatusEnum;
  via: CreateBookReceiptInboxReceiptAcceptResponseDataReceiptViaEnum;
  fromAddress?: string | null;
  fromDomain?: string | null;
  subject?: string | null;
  receivedAt: string;
  vendor?: string | null;
  amountCents?: number | null;
  date?: string | null;
  suggestedCategory?: string | null;
  suggestedCategoryLabel?: string | null;
  scheduleCLine?: string | null;
  attachmentUrl?: string | null;
  attachmentType?: string | null;
  attachmentName?: string | null;
  expenseId?: string | null;
  decidedAt?: string | null;
}

export enum CreateBookReceiptInboxReceiptAcceptResponseDataReceiptStatusEnum {
  Pending = 'pending',
  Dismissed = 'dismissed',
  Accepted = 'accepted'
}/**
*/
export enum CreateBookReceiptInboxReceiptAcceptResponseDataReceiptViaEnum {
  Inbox = 'inbox',
  Forward = 'forward'
}

export function CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSON(json: any): CreateBookReceiptInboxReceiptAcceptResponseDataReceipt {
  return CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSONTyped(json, false);
}

export function CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookReceiptInboxReceiptAcceptResponseDataReceipt {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'via': json['via'],
    'fromAddress': !exists(json, 'fromAddress') ? undefined : json['fromAddress'],
    'fromDomain': !exists(json, 'fromDomain') ? undefined : json['fromDomain'],
    'subject': !exists(json, 'subject') ? undefined : json['subject'],
    'receivedAt': json['receivedAt'],
    'vendor': !exists(json, 'vendor') ? undefined : json['vendor'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'date': !exists(json, 'date') ? undefined : json['date'],
    'suggestedCategory': !exists(json, 'suggestedCategory') ? undefined : json['suggestedCategory'],
    'suggestedCategoryLabel': !exists(json, 'suggestedCategoryLabel') ? undefined : json['suggestedCategoryLabel'],
    'scheduleCLine': !exists(json, 'scheduleCLine') ? undefined : json['scheduleCLine'],
    'attachmentUrl': !exists(json, 'attachmentUrl') ? undefined : json['attachmentUrl'],
    'attachmentType': !exists(json, 'attachmentType') ? undefined : json['attachmentType'],
    'attachmentName': !exists(json, 'attachmentName') ? undefined : json['attachmentName'],
    'expenseId': !exists(json, 'expenseId') ? undefined : json['expenseId'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
  };
}

export function CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON(value?: CreateBookReceiptInboxReceiptAcceptResponseDataReceipt | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'via': value.via,
    'fromAddress': value.fromAddress,
    'fromDomain': value.fromDomain,
    'subject': value.subject,
    'receivedAt': value.receivedAt,
    'vendor': value.vendor,
    'amountCents': value.amountCents,
    'date': value.date,
    'suggestedCategory': value.suggestedCategory,
    'suggestedCategoryLabel': value.suggestedCategoryLabel,
    'scheduleCLine': value.scheduleCLine,
    'attachmentUrl': value.attachmentUrl,
    'attachmentType': value.attachmentType,
    'attachmentName': value.attachmentName,
    'expenseId': value.expenseId,
    'decidedAt': value.decidedAt,
  };
}

