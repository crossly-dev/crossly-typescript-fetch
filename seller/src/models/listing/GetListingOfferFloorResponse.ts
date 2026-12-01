export interface GetListingOfferFloorResponse {
	/** The lowest gross price an offer may be accepted or countered at here, or null for none. */
	grossCents?: number | null;
	origin?: GetListingOfferFloorResponseOriginEnum;
	/** As the seller entered it (a take-home figure for a net floor; the cost for break-even). */
	rawCents?: number | null;
	isNet: boolean;
	/** Plain words for the reason line and the UI hint. */
	text?: string | null;
	/** What a net conversion had to assume (no weight: shipping not deducted). */
	assumptions: Array<string>;
	/** The same floor under the names a decision uses (decideOffer floorSource): grossCents, origin. */
	floorCents?: number | null;
	floorSource?: GetListingOfferFloorResponseFloorSourceEnum;
}
export enum GetListingOfferFloorResponseOriginEnum {
	Listing = 'listing',
	Item = 'item',
	BreakEven = 'break_even'
}/**
*/
export enum GetListingOfferFloorResponseFloorSourceEnum {
	Listing = 'listing',
	Item = 'item',
	BreakEven = 'break_even'
}
export function GetListingOfferFloorResponseFromJSON(json: any): GetListingOfferFloorResponse {
	return GetListingOfferFloorResponseFromJSONTyped(json, false);
}
export function GetListingOfferFloorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingOfferFloorResponse {
	if (json == null) return json;
	return {
		'grossCents': json['grossCents'] ?? undefined,
		'origin': json['origin'] ?? undefined,
		'rawCents': json['rawCents'] ?? undefined,
		'isNet': json['isNet'],
		'text': json['text'] ?? undefined,
		'assumptions': json['assumptions'],
		'floorCents': json['floorCents'] ?? undefined,
		'floorSource': json['floorSource'] ?? undefined,
	};
}
export function GetListingOfferFloorResponseToJSON(value?: GetListingOfferFloorResponse | null): any {
	if (value == null) return value;
	return {
		'grossCents': value.grossCents,
		'origin': value.origin,
		'rawCents': value.rawCents,
		'isNet': value.isNet,
		'text': value.text,
		'assumptions': value.assumptions,
		'floorCents': value.floorCents,
		'floorSource': value.floorSource,
	};
}
