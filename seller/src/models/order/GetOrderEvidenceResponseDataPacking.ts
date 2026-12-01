import { GetOrderEvidenceResponseDataPackingBoundaries, GetOrderEvidenceResponseDataPackingBoundariesFromJSON, GetOrderEvidenceResponseDataPackingBoundariesToJSON } from './GetOrderEvidenceResponseDataPackingBoundaries.ts';
import { GetOrderEvidenceResponseDataPackingClips, GetOrderEvidenceResponseDataPackingClipsFromJSON, GetOrderEvidenceResponseDataPackingClipsToJSON } from './GetOrderEvidenceResponseDataPackingClips.ts';
/** The packing video as a whole — one clip or several, and every break between them. */
export interface GetOrderEvidenceResponseDataPacking {
	verdict: GetOrderEvidenceResponseDataPackingVerdictEnum;
	clips: Array<GetOrderEvidenceResponseDataPackingClips>;
	boundaries: Array<GetOrderEvidenceResponseDataPackingBoundaries>;
	headline: string;
}
export enum GetOrderEvidenceResponseDataPackingVerdictEnum {
	Partial = 'partial',
	Attested = 'attested',
	Discrepancy = 'discrepancy',
	Unusable = 'unusable'
}
export function GetOrderEvidenceResponseDataPackingFromJSON(json: any): GetOrderEvidenceResponseDataPacking {
	return GetOrderEvidenceResponseDataPackingFromJSONTyped(json, false);
}
export function GetOrderEvidenceResponseDataPackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataPacking {
	if (json == null) return json;
	return {
		'verdict': json['verdict'],
		'clips': ((json['clips'] as Array<any>).map(GetOrderEvidenceResponseDataPackingClipsFromJSON)),
		'boundaries': ((json['boundaries'] as Array<any>).map(GetOrderEvidenceResponseDataPackingBoundariesFromJSON)),
		'headline': json['headline'],
	};
}
export function GetOrderEvidenceResponseDataPackingToJSON(value?: GetOrderEvidenceResponseDataPacking | null): any {
	if (value == null) return value;
	return {
		'verdict': value.verdict,
		'clips': ((value.clips as Array<any>).map(GetOrderEvidenceResponseDataPackingClipsToJSON)),
		'boundaries': ((value.boundaries as Array<any>).map(GetOrderEvidenceResponseDataPackingBoundariesToJSON)),
		'headline': value.headline,
	};
}
