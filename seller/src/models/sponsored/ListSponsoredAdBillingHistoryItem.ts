import { exists } from '../../runtime.ts';
import { ListSponsoredAdBillingHistoryItemSplit, ListSponsoredAdBillingHistoryItemSplitFromJSON, ListSponsoredAdBillingHistoryItemSplitToJSON } from './ListSponsoredAdBillingHistoryItemSplit.ts';
export interface ListSponsoredAdBillingHistoryItem {
	id: string;
	kind: ListSponsoredAdBillingHistoryItemKindEnum;
	at: string;
	/** Signed from the seller's side: money in is positive, spend negative. */
	amountCents: number;
	label: string;
	/** Top-ups: status and receipt; charges: the rail split. */
	status?: string | null;
	receiptNumber?: string | null;
	topupId?: string | null;
	split?: ListSponsoredAdBillingHistoryItemSplit | null;
}
export enum ListSponsoredAdBillingHistoryItemKindEnum {
	Refund = 'refund',
	Topup = 'topup',
	Credit = 'credit',
	Charge = 'charge',
	BoostFee = 'boost_fee'
}
export function ListSponsoredAdBillingHistoryItemFromJSON(json: any): ListSponsoredAdBillingHistoryItem {
	return ListSponsoredAdBillingHistoryItemFromJSONTyped(json, false);
}
export function ListSponsoredAdBillingHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdBillingHistoryItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'at': json['at'],
		'amountCents': json['amountCents'],
		'label': json['label'],
		'status': json['status'] ?? undefined,
		'receiptNumber': json['receiptNumber'] ?? undefined,
		'topupId': json['topupId'] ?? undefined,
		'split': !exists(json, 'split') ? undefined : ListSponsoredAdBillingHistoryItemSplitFromJSON(json['split']),
	};
}
export function ListSponsoredAdBillingHistoryItemToJSON(value?: ListSponsoredAdBillingHistoryItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'at': value.at,
		'amountCents': value.amountCents,
		'label': value.label,
		'status': value.status,
		'receiptNumber': value.receiptNumber,
		'topupId': value.topupId,
		'split': ListSponsoredAdBillingHistoryItemSplitToJSON(value.split),
	};
}
