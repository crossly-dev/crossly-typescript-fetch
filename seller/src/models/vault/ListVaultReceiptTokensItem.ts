import { exists } from '../../runtime.ts';
import { ListVaultReceiptTokensItemToken, ListVaultReceiptTokensItemTokenFromJSON, ListVaultReceiptTokensItemTokenToJSON } from './ListVaultReceiptTokensItemToken.ts';
export interface ListVaultReceiptTokensItem {
	vaultItemId: string;
	title?: string | null;
	imageUrl?: string | null;
	bookKey?: string | null;
	status: string;
	receiptNo?: string | null;
	receiptStatus?: string | null;
	pledged: boolean;
	onLoan: boolean;
	token?: ListVaultReceiptTokensItemToken | null;
	/** Whether "Send to my wallet" can start now (the gate open and the unit free). */
	exportable: boolean;
	/** Why not, in plain words (null when exportable, or when the gate is closed: see state). */
	blocker?: string | null;
}
export function ListVaultReceiptTokensItemFromJSON(json: any): ListVaultReceiptTokensItem {
	return ListVaultReceiptTokensItemFromJSONTyped(json, false);
}
export function ListVaultReceiptTokensItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultReceiptTokensItem {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
		'status': json['status'],
		'receiptNo': json['receiptNo'] ?? undefined,
		'receiptStatus': json['receiptStatus'] ?? undefined,
		'pledged': json['pledged'],
		'onLoan': json['onLoan'],
		'token': !exists(json, 'token') ? undefined : ListVaultReceiptTokensItemTokenFromJSON(json['token']),
		'exportable': json['exportable'],
		'blocker': json['blocker'] ?? undefined,
	};
}
export function ListVaultReceiptTokensItemToJSON(value?: ListVaultReceiptTokensItem | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'bookKey': value.bookKey,
		'status': value.status,
		'receiptNo': value.receiptNo,
		'receiptStatus': value.receiptStatus,
		'pledged': value.pledged,
		'onLoan': value.onLoan,
		'token': ListVaultReceiptTokensItemTokenToJSON(value.token),
		'exportable': value.exportable,
		'blocker': value.blocker,
	};
}
