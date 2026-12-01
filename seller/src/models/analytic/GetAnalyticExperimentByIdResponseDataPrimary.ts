import { GetAnalyticExperimentByIdResponseDataPrimaryA, GetAnalyticExperimentByIdResponseDataPrimaryAFromJSON, GetAnalyticExperimentByIdResponseDataPrimaryAToJSON } from './GetAnalyticExperimentByIdResponseDataPrimaryA.ts';
export interface GetAnalyticExperimentByIdResponseDataPrimary {
	metric: string;
	a: GetAnalyticExperimentByIdResponseDataPrimaryA;
	b: GetAnalyticExperimentByIdResponseDataPrimaryA;
	lift?: number | null;
	ci95?: Array<number> | null;
	pValue?: number | null;
	verdict: GetAnalyticExperimentByIdResponseDataPrimaryVerdictEnum;
	reason?: string | null;
	observational: boolean;
}
export enum GetAnalyticExperimentByIdResponseDataPrimaryVerdictEnum {
	Insufficient = 'insufficient',
	BBetter = 'b_better',
	ABetter = 'a_better',
	NoDifference = 'no_difference',
	LeadingB = 'leading_b',
	LeadingA = 'leading_a'
}
export function GetAnalyticExperimentByIdResponseDataPrimaryFromJSON(json: any): GetAnalyticExperimentByIdResponseDataPrimary {
	return GetAnalyticExperimentByIdResponseDataPrimaryFromJSONTyped(json, false);
}
export function GetAnalyticExperimentByIdResponseDataPrimaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataPrimary {
	if (json == null) return json;
	return {
		'metric': json['metric'],
		'a': GetAnalyticExperimentByIdResponseDataPrimaryAFromJSON(json['a']),
		'b': GetAnalyticExperimentByIdResponseDataPrimaryAFromJSON(json['b']),
		'lift': json['lift'] ?? undefined,
		'ci95': json['ci95'] ?? undefined,
		'pValue': json['pValue'] ?? undefined,
		'verdict': json['verdict'],
		'reason': json['reason'] ?? undefined,
		'observational': json['observational'],
	};
}
export function GetAnalyticExperimentByIdResponseDataPrimaryToJSON(value?: GetAnalyticExperimentByIdResponseDataPrimary | null): any {
	if (value == null) return value;
	return {
		'metric': value.metric,
		'a': GetAnalyticExperimentByIdResponseDataPrimaryAToJSON(value.a),
		'b': GetAnalyticExperimentByIdResponseDataPrimaryAToJSON(value.b),
		'lift': value.lift,
		'ci95': value.ci95,
		'pValue': value.pValue,
		'verdict': value.verdict,
		'reason': value.reason,
		'observational': value.observational,
	};
}
