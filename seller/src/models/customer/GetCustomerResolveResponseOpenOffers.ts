export interface GetCustomerResolveResponseOpenOffers {
	id: string;
	platform: string;
	amountCents: number;
	counterCents?: number | null;
	status: GetCustomerResolveResponseOpenOffersStatusEnum;
	listingId?: string | null;
	receivedAt: string;
	expiresAt?: string | null;
}
export enum GetCustomerResolveResponseOpenOffersStatusEnum {
	Open = 'open',
	Countered = 'countered'
}
export function GetCustomerResolveResponseOpenOffersFromJSON(json: any): GetCustomerResolveResponseOpenOffers {
	return GetCustomerResolveResponseOpenOffersFromJSONTyped(json, false);
}
export function GetCustomerResolveResponseOpenOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponseOpenOffers {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'amountCents': json['amountCents'],
		'counterCents': json['counterCents'] ?? undefined,
		'status': json['status'],
		'listingId': json['listingId'] ?? undefined,
		'receivedAt': json['receivedAt'],
		'expiresAt': json['expiresAt'] ?? undefined,
	};
}
export function GetCustomerResolveResponseOpenOffersToJSON(value?: GetCustomerResolveResponseOpenOffers | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'amountCents': value.amountCents,
		'counterCents': value.counterCents,
		'status': value.status,
		'listingId': value.listingId,
		'receivedAt': value.receivedAt,
		'expiresAt': value.expiresAt,
	};
}
