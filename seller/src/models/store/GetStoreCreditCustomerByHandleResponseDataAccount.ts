export interface GetStoreCreditCustomerByHandleResponseDataAccount {
	id: string;
	storeId: string;
	buyerId: string;
	buyerName: string;
	balanceCents: number;
	currency: string;
	/** The soonest date some of the balance lapses, or null. */
	nextExpiryAt?: string | null;
	updatedAt: string;
}
export function GetStoreCreditCustomerByHandleResponseDataAccountFromJSON(json: any): GetStoreCreditCustomerByHandleResponseDataAccount {
	return GetStoreCreditCustomerByHandleResponseDataAccountFromJSONTyped(json, false);
}
export function GetStoreCreditCustomerByHandleResponseDataAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditCustomerByHandleResponseDataAccount {
	if (json == null) return json;
	return {
		'id': json['id'],
		'storeId': json['storeId'],
		'buyerId': json['buyerId'],
		'buyerName': json['buyerName'],
		'balanceCents': json['balanceCents'],
		'currency': json['currency'],
		'nextExpiryAt': json['nextExpiryAt'] ?? undefined,
		'updatedAt': json['updatedAt'],
	};
}
export function GetStoreCreditCustomerByHandleResponseDataAccountToJSON(value?: GetStoreCreditCustomerByHandleResponseDataAccount | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'storeId': value.storeId,
		'buyerId': value.buyerId,
		'buyerName': value.buyerName,
		'balanceCents': value.balanceCents,
		'currency': value.currency,
		'nextExpiryAt': value.nextExpiryAt,
		'updatedAt': value.updatedAt,
	};
}
