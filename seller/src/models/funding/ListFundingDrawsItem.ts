import { exists } from '../../runtime.ts';
import { ListFundingDrawsItemInvoiceFile, ListFundingDrawsItemInvoiceFileFromJSON, ListFundingDrawsItemInvoiceFileToJSON } from './ListFundingDrawsItemInvoiceFile.ts';
import { ListFundingDrawsItemTimeline, ListFundingDrawsItemTimelineFromJSON, ListFundingDrawsItemTimelineToJSON } from './ListFundingDrawsItemTimeline.ts';
export interface ListFundingDrawsItem {
	id: string;
	purpose: string;
	channel: string;
	amountCents: number;
	aprBps: number;
	estFeeCents: number;
	dueAt?: string | null;
	supplierName?: string | null;
	invoiceRef?: string | null;
	invoiceUrl?: string | null;
	invoiceFile?: ListFundingDrawsItemInvoiceFile | null;
	paymentRef?: string | null;
	status: string;
	reversedCents: number;
	stage: string;
	stageLabel: string;
	use?: string | null;
	counterpartyUserId?: string | null;
	requestedByUserId?: string | null;
	forMemberUserId?: string | null;
	note?: string | null;
	spentCents: number;
	timeline: Array<ListFundingDrawsItemTimeline>;
	createdAt: string;
}
export function ListFundingDrawsItemFromJSON(json: any): ListFundingDrawsItem {
	return ListFundingDrawsItemFromJSONTyped(json, false);
}
export function ListFundingDrawsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingDrawsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'purpose': json['purpose'],
		'channel': json['channel'],
		'amountCents': json['amountCents'],
		'aprBps': json['aprBps'],
		'estFeeCents': json['estFeeCents'],
		'dueAt': json['dueAt'] ?? undefined,
		'supplierName': json['supplierName'] ?? undefined,
		'invoiceRef': json['invoiceRef'] ?? undefined,
		'invoiceUrl': json['invoiceUrl'] ?? undefined,
		'invoiceFile': !exists(json, 'invoiceFile') ? undefined : ListFundingDrawsItemInvoiceFileFromJSON(json['invoiceFile']),
		'paymentRef': json['paymentRef'] ?? undefined,
		'status': json['status'],
		'reversedCents': json['reversedCents'],
		'stage': json['stage'],
		'stageLabel': json['stageLabel'],
		'use': json['use'] ?? undefined,
		'counterpartyUserId': json['counterpartyUserId'] ?? undefined,
		'requestedByUserId': json['requestedByUserId'] ?? undefined,
		'forMemberUserId': json['forMemberUserId'] ?? undefined,
		'note': json['note'] ?? undefined,
		'spentCents': json['spentCents'],
		'timeline': ((json['timeline'] as Array<any>).map(ListFundingDrawsItemTimelineFromJSON)),
		'createdAt': json['createdAt'],
	};
}
export function ListFundingDrawsItemToJSON(value?: ListFundingDrawsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'purpose': value.purpose,
		'channel': value.channel,
		'amountCents': value.amountCents,
		'aprBps': value.aprBps,
		'estFeeCents': value.estFeeCents,
		'dueAt': value.dueAt,
		'supplierName': value.supplierName,
		'invoiceRef': value.invoiceRef,
		'invoiceUrl': value.invoiceUrl,
		'invoiceFile': ListFundingDrawsItemInvoiceFileToJSON(value.invoiceFile),
		'paymentRef': value.paymentRef,
		'status': value.status,
		'reversedCents': value.reversedCents,
		'stage': value.stage,
		'stageLabel': value.stageLabel,
		'use': value.use,
		'counterpartyUserId': value.counterpartyUserId,
		'requestedByUserId': value.requestedByUserId,
		'forMemberUserId': value.forMemberUserId,
		'note': value.note,
		'spentCents': value.spentCents,
		'timeline': ((value.timeline as Array<any>).map(ListFundingDrawsItemTimelineToJSON)),
		'createdAt': value.createdAt,
	};
}
