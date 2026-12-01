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
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'via': json['via'],
		'fromAddress': json['fromAddress'] ?? undefined,
		'fromDomain': json['fromDomain'] ?? undefined,
		'subject': json['subject'] ?? undefined,
		'receivedAt': json['receivedAt'],
		'vendor': json['vendor'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
		'date': json['date'] ?? undefined,
		'suggestedCategory': json['suggestedCategory'] ?? undefined,
		'suggestedCategoryLabel': json['suggestedCategoryLabel'] ?? undefined,
		'scheduleCLine': json['scheduleCLine'] ?? undefined,
		'attachmentUrl': json['attachmentUrl'] ?? undefined,
		'attachmentType': json['attachmentType'] ?? undefined,
		'attachmentName': json['attachmentName'] ?? undefined,
		'expenseId': json['expenseId'] ?? undefined,
		'decidedAt': json['decidedAt'] ?? undefined,
	};
}
export function CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON(value?: CreateBookReceiptInboxReceiptAcceptResponseDataReceipt | null): any {
	if (value == null) return value;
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
