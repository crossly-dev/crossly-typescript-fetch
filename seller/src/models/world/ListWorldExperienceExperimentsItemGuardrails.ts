export interface ListWorldExperienceExperimentsItemGuardrails {
	metric: string;
	tolerance: number;
}
export function ListWorldExperienceExperimentsItemGuardrailsFromJSON(json: any): ListWorldExperienceExperimentsItemGuardrails {
	return ListWorldExperienceExperimentsItemGuardrailsFromJSONTyped(json, false);
}
export function ListWorldExperienceExperimentsItemGuardrailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceExperimentsItemGuardrails {
	if (json == null) return json;
	return {
		'metric': json['metric'],
		'tolerance': json['tolerance'],
	};
}
export function ListWorldExperienceExperimentsItemGuardrailsToJSON(value?: ListWorldExperienceExperimentsItemGuardrails | null): any {
	if (value == null) return value;
	return {
		'metric': value.metric,
		'tolerance': value.tolerance,
	};
}
