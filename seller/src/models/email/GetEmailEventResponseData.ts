import { exists } from '../../runtime.ts';
import { AmountCurrency, AmountCurrencyFromJSON, AmountCurrencyToJSON } from '../common/AmountCurrency.ts';
import { GetEmailEventResponseDataMailbox, GetEmailEventResponseDataMailboxFromJSON, GetEmailEventResponseDataMailboxToJSON } from './GetEmailEventResponseDataMailbox.ts';
import { GetEmailEventResponseDataOutcome, GetEmailEventResponseDataOutcomeFromJSON, GetEmailEventResponseDataOutcomeToJSON } from './GetEmailEventResponseDataOutcome.ts';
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
	if (json == null) return json;
	return {
		'fields': json['fields'],
		'mailbox': !exists(json, 'mailbox') ? undefined : GetEmailEventResponseDataMailboxFromJSON(json['mailbox']),
		'receiver': json['receiver'],
		'id': json['id'],
		'subject': json['subject'],
		'fromDomain': json['fromDomain'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'event': json['event'] ?? undefined,
		'type': json['type'] ?? undefined,
		'status': json['status'],
		'matched': json['matched'],
		'outcome': GetEmailEventResponseDataOutcomeFromJSON(json['outcome']),
		'title': json['title'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'price': !exists(json, 'price') ? undefined : AmountCurrencyFromJSON(json['price']),
		'receivedAt': json['receivedAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'reprocessCount': json['reprocessCount'],
		'reprocessedAt': json['reprocessedAt'] ?? undefined,
		'previewAvailable': json['previewAvailable'],
		'canReprocess': json['canReprocess'],
	};
}
export function GetEmailEventResponseDataToJSON(value?: GetEmailEventResponseData | null): any {
	if (value == null) return value;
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
