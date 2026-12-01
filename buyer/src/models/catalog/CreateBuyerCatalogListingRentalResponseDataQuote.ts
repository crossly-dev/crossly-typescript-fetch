import { CreateBuyerCatalogListingRentalQuoteResponseDataLines, CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSON, CreateBuyerCatalogListingRentalQuoteResponseDataLinesToJSON } from './CreateBuyerCatalogListingRentalQuoteResponseDataLines.ts';
export interface CreateBuyerCatalogListingRentalResponseDataQuote {
	problem?: string | null;
	unit?: number | null;
	startDate: string;
	endDate: string;
	days: number;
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
export function CreateBuyerCatalogListingRentalResponseDataQuoteFromJSON(json: any): CreateBuyerCatalogListingRentalResponseDataQuote {
	return CreateBuyerCatalogListingRentalResponseDataQuoteFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingRentalResponseDataQuoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalResponseDataQuote {
	if (json == null) return json;
	return {
		'problem': json['problem'] ?? undefined,
		'unit': json['unit'] ?? undefined,
		'startDate': json['startDate'],
		'endDate': json['endDate'],
		'days': json['days'],
		'lines': ((json['lines'] as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSON)),
		'rentCents': json['rentCents'],
		'cleaningFeeCents': json['cleaningFeeCents'],
		'damageWaiverCents': json['damageWaiverCents'],
		'depositCents': json['depositCents'],
		'depositNote': json['depositNote'] ?? undefined,
		'chargeableCents': json['chargeableCents'],
	};
}
export function CreateBuyerCatalogListingRentalResponseDataQuoteToJSON(value?: CreateBuyerCatalogListingRentalResponseDataQuote | null): any {
	if (value == null) return value;
	return {
		'problem': value.problem,
		'unit': value.unit,
		'startDate': value.startDate,
		'endDate': value.endDate,
		'days': value.days,
		'lines': ((value.lines as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataLinesToJSON)),
		'rentCents': value.rentCents,
		'cleaningFeeCents': value.cleaningFeeCents,
		'damageWaiverCents': value.damageWaiverCents,
		'depositCents': value.depositCents,
		'depositNote': value.depositNote,
		'chargeableCents': value.chargeableCents,
	};
}
