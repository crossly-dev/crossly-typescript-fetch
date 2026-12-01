export interface GetCustomerResponseStats {
	totalOrders: number;
	totalSpent: number;
	avgOrderValue?: number | null;
	firstOrderAt?: string | null;
	lastOrderAt?: string | null;
	daysSinceLastOrder?: number | null;
	platformsCount: number;
	/** Orders in status cancelled/refunded or with a cancellation stamp. */
	cancelledCount: number;
	/** Physical-return records opened against this buyer's orders. */
	returnsCount: number;
	/** Orders flagged disputed (platform case or seller-flagged). */
	disputesCount: number;
	/** Messages in inbox threads with this buyer handle (both directions). */
	messagesCount: number;
	/** Distinct marketplace offers this buyer handle sent. */
	offersCount: number;
	repeatBuyer: boolean;
}
export function GetCustomerResponseStatsFromJSON(json: any): GetCustomerResponseStats {
	return GetCustomerResponseStatsFromJSONTyped(json, false);
}
export function GetCustomerResponseStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponseStats {
	if (json == null) return json;
	return {
		'totalOrders': json['totalOrders'],
		'totalSpent': json['totalSpent'],
		'avgOrderValue': json['avgOrderValue'] ?? undefined,
		'firstOrderAt': json['firstOrderAt'] ?? undefined,
		'lastOrderAt': json['lastOrderAt'] ?? undefined,
		'daysSinceLastOrder': json['daysSinceLastOrder'] ?? undefined,
		'platformsCount': json['platformsCount'],
		'cancelledCount': json['cancelledCount'],
		'returnsCount': json['returnsCount'],
		'disputesCount': json['disputesCount'],
		'messagesCount': json['messagesCount'],
		'offersCount': json['offersCount'],
		'repeatBuyer': json['repeatBuyer'],
	};
}
export function GetCustomerResponseStatsToJSON(value?: GetCustomerResponseStats | null): any {
	if (value == null) return value;
	return {
		'totalOrders': value.totalOrders,
		'totalSpent': value.totalSpent,
		'avgOrderValue': value.avgOrderValue,
		'firstOrderAt': value.firstOrderAt,
		'lastOrderAt': value.lastOrderAt,
		'daysSinceLastOrder': value.daysSinceLastOrder,
		'platformsCount': value.platformsCount,
		'cancelledCount': value.cancelledCount,
		'returnsCount': value.returnsCount,
		'disputesCount': value.disputesCount,
		'messagesCount': value.messagesCount,
		'offersCount': value.offersCount,
		'repeatBuyer': value.repeatBuyer,
	};
}
