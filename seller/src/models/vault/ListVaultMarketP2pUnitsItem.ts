import { ListVaultMarketP2pOffersItem, ListVaultMarketP2pOffersItemFromJSON, ListVaultMarketP2pOffersItemToJSON } from './ListVaultMarketP2pOffersItem.ts';
export interface ListVaultMarketP2pUnitsItem {
	vaultItemId: string;
	bookKey?: string | null;
	name?: string | null;
	imageUrl?: string | null;
	eligible: boolean;
	reason?: string | null;
	offers: Array<ListVaultMarketP2pOffersItem>;
	loanId?: string | null;
	loanStatus?: string | null;
}
export function ListVaultMarketP2pUnitsItemFromJSON(json: any): ListVaultMarketP2pUnitsItem {
	return ListVaultMarketP2pUnitsItemFromJSONTyped(json, false);
}
export function ListVaultMarketP2pUnitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketP2pUnitsItem {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'bookKey': json['bookKey'] ?? undefined,
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'eligible': json['eligible'],
		'reason': json['reason'] ?? undefined,
		'offers': ((json['offers'] as Array<any>).map(ListVaultMarketP2pOffersItemFromJSON)),
		'loanId': json['loanId'] ?? undefined,
		'loanStatus': json['loanStatus'] ?? undefined,
	};
}
export function ListVaultMarketP2pUnitsItemToJSON(value?: ListVaultMarketP2pUnitsItem | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'bookKey': value.bookKey,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'eligible': value.eligible,
		'reason': value.reason,
		'offers': ((value.offers as Array<any>).map(ListVaultMarketP2pOffersItemToJSON)),
		'loanId': value.loanId,
		'loanStatus': value.loanStatus,
	};
}
