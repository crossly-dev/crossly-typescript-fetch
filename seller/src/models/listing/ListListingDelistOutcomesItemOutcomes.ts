export interface ListListingDelistOutcomesItemOutcomes {
	id: string;
	platform: string;
	accountSlot: number;
	code: ListListingDelistOutcomesItemOutcomesCodeEnum;
	/** When the outcome last changed (ISO). */
	at: string;
	/** The marketplace's or executor's own words for a failure; null otherwise. */
	error?: string | null;
	platformListingDbId?: string | null;
	/** How many times the delist was sent for this sale (a retry adds one). */
	attempt: number;
}
export enum ListListingDelistOutcomesItemOutcomesCodeEnum {
	Pending = 'pending',
	Delisted = 'delisted',
	DelistedAfterOfferCancel = 'delisted_after_offer_cancel',
	QtyDecremented = 'qty_decremented',
	NotListed = 'not_listed',
	AlreadyDelisted = 'already_delisted',
	DisabledByPolicy = 'disabled_by_policy',
	FailedConnection = 'failed_connection',
	FailedUnexpected = 'failed_unexpected'
}
export function ListListingDelistOutcomesItemOutcomesFromJSON(json: any): ListListingDelistOutcomesItemOutcomes {
	return ListListingDelistOutcomesItemOutcomesFromJSONTyped(json, false);
}
export function ListListingDelistOutcomesItemOutcomesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingDelistOutcomesItemOutcomes {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'accountSlot': json['accountSlot'],
		'code': json['code'],
		'at': json['at'],
		'error': json['error'] ?? undefined,
		'platformListingDbId': json['platformListingDbId'] ?? undefined,
		'attempt': json['attempt'],
	};
}
export function ListListingDelistOutcomesItemOutcomesToJSON(value?: ListListingDelistOutcomesItemOutcomes | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'accountSlot': value.accountSlot,
		'code': value.code,
		'at': value.at,
		'error': value.error,
		'platformListingDbId': value.platformListingDbId,
		'attempt': value.attempt,
	};
}
