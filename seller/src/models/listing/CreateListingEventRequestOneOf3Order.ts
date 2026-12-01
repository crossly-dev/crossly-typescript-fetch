import { exists } from '../../runtime.ts';
import { CreateListingEventRequestOneOf3OrderBuyer, CreateListingEventRequestOneOf3OrderBuyerFromJSON, CreateListingEventRequestOneOf3OrderBuyerToJSON } from './CreateListingEventRequestOneOf3OrderBuyer.ts';
export interface CreateListingEventRequestOneOf3Order {
	orderId: string;
	salePrice: number;
	lineId?: string;
	lineCount?: number;
	quantity?: number;
	shippingCharged?: number;
	platformFee?: number;
	currency?: string;
	soldAt?: string;
	buyer?: CreateListingEventRequestOneOf3OrderBuyer;
}
export function CreateListingEventRequestOneOf3OrderFromJSON(json: any): CreateListingEventRequestOneOf3Order {
	return CreateListingEventRequestOneOf3OrderFromJSONTyped(json, false);
}
export function CreateListingEventRequestOneOf3OrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEventRequestOneOf3Order {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'salePrice': json['salePrice'],
		'lineId': json['lineId'] ?? undefined,
		'lineCount': json['lineCount'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'shippingCharged': json['shippingCharged'] ?? undefined,
		'platformFee': json['platformFee'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'soldAt': json['soldAt'] ?? undefined,
		'buyer': !exists(json, 'buyer') ? undefined : CreateListingEventRequestOneOf3OrderBuyerFromJSON(json['buyer']),
	};
}
export function CreateListingEventRequestOneOf3OrderToJSON(value?: CreateListingEventRequestOneOf3Order | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'salePrice': value.salePrice,
		'lineId': value.lineId,
		'lineCount': value.lineCount,
		'quantity': value.quantity,
		'shippingCharged': value.shippingCharged,
		'platformFee': value.platformFee,
		'currency': value.currency,
		'soldAt': value.soldAt,
		'buyer': CreateListingEventRequestOneOf3OrderBuyerToJSON(value.buyer),
	};
}
