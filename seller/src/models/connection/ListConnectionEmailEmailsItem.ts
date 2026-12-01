import { exists } from '../../runtime.ts';
import { AmountCurrency, AmountCurrencyFromJSON, AmountCurrencyToJSON } from '../common/AmountCurrency.ts';
import { GetEmailEventResponseDataOutcome, GetEmailEventResponseDataOutcomeFromJSON, GetEmailEventResponseDataOutcomeToJSON } from '../email/GetEmailEventResponseDataOutcome.ts';
export interface ListConnectionEmailEmailsItem {
	id: string;
	subject: string;
	fromDomain?: string | null;
	platform?: string | null;
	event?: string | null;
	type?: ListConnectionEmailEmailsItemTypeEnum;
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
export enum ListConnectionEmailEmailsItemTypeEnum {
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
export function ListConnectionEmailEmailsItemFromJSON(json: any): ListConnectionEmailEmailsItem {
	return ListConnectionEmailEmailsItemFromJSONTyped(json, false);
}
export function ListConnectionEmailEmailsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionEmailEmailsItem {
	if (json == null) return json;
	return {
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
export function ListConnectionEmailEmailsItemToJSON(value?: ListConnectionEmailEmailsItem | null): any {
	if (value == null) return value;
	return {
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
