import { exists } from '../../runtime.ts';
import { CreateWorldMarketPlotRentResponseDataOneOf2Placed, CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON, CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON } from '../world/CreateWorldMarketPlotRentResponseDataOneOf2Placed.ts';
export interface CreateSpatialPropertyListingBuyResponseData {
	done?: boolean;
	paymentId?: string;
	requiresAction?: boolean;
	clientSecret?: string | null;
	deedId?: string;
	priceCents?: number;
	paidThrough?: string;
	placed?: CreateWorldMarketPlotRentResponseDataOneOf2Placed | null;
}
export function CreateSpatialPropertyListingBuyResponseDataFromJSON(json: any): CreateSpatialPropertyListingBuyResponseData {
	return CreateSpatialPropertyListingBuyResponseDataFromJSONTyped(json, false);
}
export function CreateSpatialPropertyListingBuyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyListingBuyResponseData {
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
	};
}
export function CreateSpatialPropertyListingBuyResponseDataToJSON(value?: CreateSpatialPropertyListingBuyResponseData | null): any {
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
	};
}
