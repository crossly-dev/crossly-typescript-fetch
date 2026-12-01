import { CreateProductionEstimateResponseEstimateBreakdown, CreateProductionEstimateResponseEstimateBreakdownFromJSON, CreateProductionEstimateResponseEstimateBreakdownToJSON } from './CreateProductionEstimateResponseEstimateBreakdown.ts';
export interface CreateProductionEstimateResponseEstimate {
	landedCents: number;
	/** Per-unit landed, for display. */
	unitLandedCents: number;
	/** The floor edition size for this category. */
	minMoq: number;
	breakdown: CreateProductionEstimateResponseEstimateBreakdown;
}
export function CreateProductionEstimateResponseEstimateFromJSON(json: any): CreateProductionEstimateResponseEstimate {
	return CreateProductionEstimateResponseEstimateFromJSONTyped(json, false);
}
export function CreateProductionEstimateResponseEstimateFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionEstimateResponseEstimate {
	if (json == null) return json;
	return {
		'landedCents': json['landedCents'],
		'unitLandedCents': json['unitLandedCents'],
		'minMoq': json['minMoq'],
		'breakdown': CreateProductionEstimateResponseEstimateBreakdownFromJSON(json['breakdown']),
	};
}
export function CreateProductionEstimateResponseEstimateToJSON(value?: CreateProductionEstimateResponseEstimate | null): any {
	if (value == null) return value;
	return {
		'landedCents': value.landedCents,
		'unitLandedCents': value.unitLandedCents,
		'minMoq': value.minMoq,
		'breakdown': CreateProductionEstimateResponseEstimateBreakdownToJSON(value.breakdown),
	};
}
