import { CreateBuyerCatalogListingRentalQuoteResponseDataBuyout, CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSON, CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutToJSON } from './CreateBuyerCatalogListingRentalQuoteResponseDataBuyout.ts';
import { CreateBuyerCatalogListingRentalQuoteResponseDataCancellation, CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSON, CreateBuyerCatalogListingRentalQuoteResponseDataCancellationToJSON } from './CreateBuyerCatalogListingRentalQuoteResponseDataCancellation.ts';
import { CreateBuyerCatalogListingRentalQuoteResponseDataLines, CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSON, CreateBuyerCatalogListingRentalQuoteResponseDataLinesToJSON } from './CreateBuyerCatalogListingRentalQuoteResponseDataLines.ts';
export interface CreateBuyerCatalogListingRentalQuoteResponseData {
	fulfilment: CreateBuyerCatalogListingRentalQuoteResponseDataFulfilmentEnum;
	shippingCents?: number | null;
	totalCents?: number | null;
	needsApproval: boolean;
	cancellation: CreateBuyerCatalogListingRentalQuoteResponseDataCancellation;
	buyout: CreateBuyerCatalogListingRentalQuoteResponseDataBuyout;
	problem?: string | null;
	startDate: string;
	endDate: string;
	days: number;
	/** The unit the booking would hold (null when none is free). */
	unit?: number | null;
	lines: Array<CreateBuyerCatalogListingRentalQuoteResponseDataLines>;
	/** Rent after discounts. */
	rentCents: number;
	cleaningFeeCents: number;
	damageWaiverCents: number;
	depositCents: number;
	/** Why the deposit is 0 or lowered, when it is. */
	depositNote?: string | null;
	/** Everything but shipping and the deposit: what the seller's fee is taken on. */
	chargeableCents: number;
}
export enum CreateBuyerCatalogListingRentalQuoteResponseDataFulfilmentEnum {
	Ship = 'ship',
	Pickup = 'pickup'
}
export function CreateBuyerCatalogListingRentalQuoteResponseDataFromJSON(json: any): CreateBuyerCatalogListingRentalQuoteResponseData {
	return CreateBuyerCatalogListingRentalQuoteResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingRentalQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalQuoteResponseData {
	if (json == null) return json;
	return {
		'fulfilment': json['fulfilment'],
		'shippingCents': json['shippingCents'] ?? undefined,
		'totalCents': json['totalCents'] ?? undefined,
		'needsApproval': json['needsApproval'],
		'cancellation': CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSON(json['cancellation']),
		'buyout': CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSON(json['buyout']),
		'problem': json['problem'] ?? undefined,
		'startDate': json['startDate'],
		'endDate': json['endDate'],
		'days': json['days'],
		'unit': json['unit'] ?? undefined,
		'lines': ((json['lines'] as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSON)),
		'rentCents': json['rentCents'],
		'cleaningFeeCents': json['cleaningFeeCents'],
		'damageWaiverCents': json['damageWaiverCents'],
		'depositCents': json['depositCents'],
		'depositNote': json['depositNote'] ?? undefined,
		'chargeableCents': json['chargeableCents'],
	};
}
export function CreateBuyerCatalogListingRentalQuoteResponseDataToJSON(value?: CreateBuyerCatalogListingRentalQuoteResponseData | null): any {
	if (value == null) return value;
	return {
		'fulfilment': value.fulfilment,
		'shippingCents': value.shippingCents,
		'totalCents': value.totalCents,
		'needsApproval': value.needsApproval,
		'cancellation': CreateBuyerCatalogListingRentalQuoteResponseDataCancellationToJSON(value.cancellation),
		'buyout': CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutToJSON(value.buyout),
		'problem': value.problem,
		'startDate': value.startDate,
		'endDate': value.endDate,
		'days': value.days,
		'unit': value.unit,
		'lines': ((value.lines as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataLinesToJSON)),
		'rentCents': value.rentCents,
		'cleaningFeeCents': value.cleaningFeeCents,
		'damageWaiverCents': value.damageWaiverCents,
		'depositCents': value.depositCents,
		'depositNote': value.depositNote,
		'chargeableCents': value.chargeableCents,
	};
}
