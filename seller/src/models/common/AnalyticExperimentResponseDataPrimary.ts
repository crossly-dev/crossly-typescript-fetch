export interface AnalyticExperimentResponseDataPrimary {
	metric: string;
	a: { [key: string]: any; };
	b: { [key: string]: any; };
	lift?: number | null;
	ci95?: Array<number> | null;
	pValue?: number | null;
	verdict: AnalyticExperimentResponseDataPrimaryVerdictEnum;
	reason?: string | null;
	observational: boolean;
}
export enum AnalyticExperimentResponseDataPrimaryVerdictEnum {
	Insufficient = 'insufficient',
	BBetter = 'b_better',
	ABetter = 'a_better',
	NoDifference = 'no_difference',
	LeadingB = 'leading_b',
	LeadingA = 'leading_a'
}
export function AnalyticExperimentResponseDataPrimaryFromJSON(json: any): AnalyticExperimentResponseDataPrimary {
	return AnalyticExperimentResponseDataPrimaryFromJSONTyped(json, false);
}
export function AnalyticExperimentResponseDataPrimaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponseDataPrimary {
	if (json == null) return json;
	return {
		'metric': json['metric'],
		'a': json['a'],
		'b': json['b'],
		'lift': json['lift'] ?? undefined,
		'ci95': json['ci95'] ?? undefined,
		'pValue': json['pValue'] ?? undefined,
		'verdict': json['verdict'],
		'reason': json['reason'] ?? undefined,
		'observational': json['observational'],
	};
}
export function AnalyticExperimentResponseDataPrimaryToJSON(value?: AnalyticExperimentResponseDataPrimary | null): any {
	if (value == null) return value;
	return {
		'metric': value.metric,
		'a': value.a,
		'b': value.b,
		'lift': value.lift,
		'ci95': value.ci95,
		'pValue': value.pValue,
		'verdict': value.verdict,
		'reason': value.reason,
		'observational': value.observational,
	};
}
