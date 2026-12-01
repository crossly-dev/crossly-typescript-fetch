export interface GetBuyerListingLandedCostResponse {
	slug: string;
	destinationCountry: string;
	postalCode?: string | null;
	quantity: number;
	currency: string;
	/** False when the seller does not ship to the country (every amount is then 0). */
	shipsToCountry: boolean;
	/** The default (cheapest) shipping service's price, in cents. */
	shippingCents?: number | null;
	/** included: quoted and charged at checkout (DDP). unavailable: crosses a border, no quote (DDU). none: domestic. */
	status: GetBuyerListingLandedCostResponseStatusEnum;
	incoterm?: GetBuyerListingLandedCostResponseIncotermEnum;
	dutiesCents: number;
	taxesCents: number;
	feesCents: number;
	/** duties + taxes + fees, in cents. */
	totalCents: number;
	notice?: string | null;
}
export enum GetBuyerListingLandedCostResponseStatusEnum {
	None = 'none',
	Included = 'included',
	Unavailable = 'unavailable'
}/**
*/
export enum GetBuyerListingLandedCostResponseIncotermEnum {
	Ddp = 'DDP',
	Ddu = 'DDU'
}
export function GetBuyerListingLandedCostResponseFromJSON(json: any): GetBuyerListingLandedCostResponse {
	return GetBuyerListingLandedCostResponseFromJSONTyped(json, false);
}
export function GetBuyerListingLandedCostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingLandedCostResponse {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'destinationCountry': json['destinationCountry'],
		'postalCode': json['postalCode'] ?? undefined,
		'quantity': json['quantity'],
		'currency': json['currency'],
		'shipsToCountry': json['shipsToCountry'],
		'shippingCents': json['shippingCents'] ?? undefined,
		'status': json['status'],
		'incoterm': json['incoterm'] ?? undefined,
		'dutiesCents': json['dutiesCents'],
		'taxesCents': json['taxesCents'],
		'feesCents': json['feesCents'],
		'totalCents': json['totalCents'],
		'notice': json['notice'] ?? undefined,
	};
}
export function GetBuyerListingLandedCostResponseToJSON(value?: GetBuyerListingLandedCostResponse | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'destinationCountry': value.destinationCountry,
		'postalCode': value.postalCode,
		'quantity': value.quantity,
		'currency': value.currency,
		'shipsToCountry': value.shipsToCountry,
		'shippingCents': value.shippingCents,
		'status': value.status,
		'incoterm': value.incoterm,
		'dutiesCents': value.dutiesCents,
		'taxesCents': value.taxesCents,
		'feesCents': value.feesCents,
		'totalCents': value.totalCents,
		'notice': value.notice,
	};
}
