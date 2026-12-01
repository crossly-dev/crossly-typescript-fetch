export interface ListBuyerGiftCardCreditItem {
	id: string;
	amountCents: number;
	rail?: string | null;
	/** Unspent cents (bucks rail) — the expiry-sweep figure, before the balance cap. */
	remainingCents?: number | null;
	/** Unspent token base units (cbx rail), as a string. */
	remainingBaseUnits?: string | null;
	redeemedAt: string;
	expiresAt: string;
	expired: boolean;
}
export function ListBuyerGiftCardCreditItemFromJSON(json: any): ListBuyerGiftCardCreditItem {
	return ListBuyerGiftCardCreditItemFromJSONTyped(json, false);
}
export function ListBuyerGiftCardCreditItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftCardCreditItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'amountCents': json['amountCents'],
		'rail': json['rail'] ?? undefined,
		'remainingCents': json['remainingCents'] ?? undefined,
		'remainingBaseUnits': json['remainingBaseUnits'] ?? undefined,
		'redeemedAt': json['redeemedAt'],
		'expiresAt': json['expiresAt'],
		'expired': json['expired'],
	};
}
export function ListBuyerGiftCardCreditItemToJSON(value?: ListBuyerGiftCardCreditItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'amountCents': value.amountCents,
		'rail': value.rail,
		'remainingCents': value.remainingCents,
		'remainingBaseUnits': value.remainingBaseUnits,
		'redeemedAt': value.redeemedAt,
		'expiresAt': value.expiresAt,
		'expired': value.expired,
	};
}
