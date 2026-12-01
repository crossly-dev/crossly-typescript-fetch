import { CreateListingMarketplaceFitResponseRows, CreateListingMarketplaceFitResponseRowsFromJSON, CreateListingMarketplaceFitResponseRowsToJSON } from './CreateListingMarketplaceFitResponseRows.ts';
import { CreateListingMarketplaceFitResponseSegment, CreateListingMarketplaceFitResponseSegmentFromJSON, CreateListingMarketplaceFitResponseSegmentToJSON } from './CreateListingMarketplaceFitResponseSegment.ts';
export interface CreateListingMarketplaceFitResponse {
	segment: CreateListingMarketplaceFitResponseSegment;
	lookbackDays: number;
	/** Best first. */
	rows: Array<CreateListingMarketplaceFitResponseRows>;
	/** The top MARKETPLACE_FIT_RECOMMENDED platform ids, best first. */
	recommended: Array<string>;
}
export function CreateListingMarketplaceFitResponseFromJSON(json: any): CreateListingMarketplaceFitResponse {
	return CreateListingMarketplaceFitResponseFromJSONTyped(json, false);
}
export function CreateListingMarketplaceFitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMarketplaceFitResponse {
	if (json == null) return json;
	return {
		'segment': CreateListingMarketplaceFitResponseSegmentFromJSON(json['segment']),
		'lookbackDays': json['lookbackDays'],
		'rows': ((json['rows'] as Array<any>).map(CreateListingMarketplaceFitResponseRowsFromJSON)),
		'recommended': json['recommended'],
	};
}
export function CreateListingMarketplaceFitResponseToJSON(value?: CreateListingMarketplaceFitResponse | null): any {
	if (value == null) return value;
	return {
		'segment': CreateListingMarketplaceFitResponseSegmentToJSON(value.segment),
		'lookbackDays': value.lookbackDays,
		'rows': ((value.rows as Array<any>).map(CreateListingMarketplaceFitResponseRowsToJSON)),
		'recommended': value.recommended,
	};
}
