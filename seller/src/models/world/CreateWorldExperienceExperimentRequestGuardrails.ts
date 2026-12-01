export interface CreateWorldExperienceExperimentRequestGuardrails {
	metric: string;
	tolerance?: number;
}
export function CreateWorldExperienceExperimentRequestGuardrailsFromJSON(json: any): CreateWorldExperienceExperimentRequestGuardrails {
	return CreateWorldExperienceExperimentRequestGuardrailsFromJSONTyped(json, false);
}
export function CreateWorldExperienceExperimentRequestGuardrailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperimentRequestGuardrails {
	if (json == null) return json;
	return {
		'metric': json['metric'],
		'tolerance': json['tolerance'] ?? undefined,
	};
}
export function CreateWorldExperienceExperimentRequestGuardrailsToJSON(value?: CreateWorldExperienceExperimentRequestGuardrails | null): any {
	if (value == null) return value;
	return {
		'metric': value.metric,
		'tolerance': value.tolerance,
	};
}
