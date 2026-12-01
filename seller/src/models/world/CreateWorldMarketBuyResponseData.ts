import { exists } from '../../runtime.ts';
import { CreateWorldMarketPlotRentResponseDataOneOf2Placed, CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON, CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON } from './CreateWorldMarketPlotRentResponseDataOneOf2Placed.ts';
export interface CreateWorldMarketBuyResponseData {
	done?: boolean;
	paymentId?: string;
	requiresAction?: boolean;
	clientSecret?: string | null;
	deedId?: string;
	priceCents?: number;
	paidThrough?: string;
	placed?: CreateWorldMarketPlotRentResponseDataOneOf2Placed | null;
	streetId?: string;
	slug?: string;
}
export function CreateWorldMarketBuyResponseDataFromJSON(json: any): CreateWorldMarketBuyResponseData {
	return CreateWorldMarketBuyResponseDataFromJSONTyped(json, false);
}
export function CreateWorldMarketBuyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketBuyResponseData {
	if (json == null) return json;
	return {
		'done': json['done'] ?? undefined,
		'paymentId': json['paymentId'] ?? undefined,
		'requiresAction': json['requiresAction'] ?? undefined,
		'clientSecret': json['clientSecret'] ?? undefined,
		'deedId': json['deedId'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'paidThrough': json['paidThrough'] ?? undefined,
		'placed': !exists(json, 'placed') ? undefined : CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON(json['placed']),
		'streetId': json['streetId'] ?? undefined,
		'slug': json['slug'] ?? undefined,
	};
}
export function CreateWorldMarketBuyResponseDataToJSON(value?: CreateWorldMarketBuyResponseData | null): any {
	if (value == null) return value;
	return {
		'done': value.done,
		'paymentId': value.paymentId,
		'requiresAction': value.requiresAction,
		'clientSecret': value.clientSecret,
		'deedId': value.deedId,
		'priceCents': value.priceCents,
		'paidThrough': value.paidThrough,
		'placed': CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON(value.placed),
		'streetId': value.streetId,
		'slug': value.slug,
	};
}
