import { exists } from '../../runtime.ts';
import { CreateWorldMarketPlotRentResponseDataOneOf2Placed, CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON, CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON } from '../world/CreateWorldMarketPlotRentResponseDataOneOf2Placed.ts';
export interface CreateSpatialStreetPlotBuyResponseData {
	done?: boolean;
	paymentId?: string;
	requiresAction?: boolean;
	clientSecret?: string | null;
	deedId?: string;
	address?: string;
	priceCents?: number;
	paidThrough?: string;
	placed?: CreateWorldMarketPlotRentResponseDataOneOf2Placed | null;
}
export function CreateSpatialStreetPlotBuyResponseDataFromJSON(json: any): CreateSpatialStreetPlotBuyResponseData {
	return CreateSpatialStreetPlotBuyResponseDataFromJSONTyped(json, false);
}
export function CreateSpatialStreetPlotBuyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetPlotBuyResponseData {
	if (json == null) return json;
	return {
		'done': json['done'] ?? undefined,
		'paymentId': json['paymentId'] ?? undefined,
		'requiresAction': json['requiresAction'] ?? undefined,
		'clientSecret': json['clientSecret'] ?? undefined,
		'deedId': json['deedId'] ?? undefined,
		'address': json['address'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'paidThrough': json['paidThrough'] ?? undefined,
		'placed': !exists(json, 'placed') ? undefined : CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON(json['placed']),
	};
}
export function CreateSpatialStreetPlotBuyResponseDataToJSON(value?: CreateSpatialStreetPlotBuyResponseData | null): any {
	if (value == null) return value;
	return {
		'done': value.done,
		'paymentId': value.paymentId,
		'requiresAction': value.requiresAction,
		'clientSecret': value.clientSecret,
		'deedId': value.deedId,
		'address': value.address,
		'priceCents': value.priceCents,
		'paidThrough': value.paidThrough,
		'placed': CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON(value.placed),
	};
}
