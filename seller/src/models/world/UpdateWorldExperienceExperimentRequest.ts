import { exists } from '../../runtime.ts';
import { CreateWorldExperienceExperimentRequestGuardrails, CreateWorldExperienceExperimentRequestGuardrailsFromJSON, CreateWorldExperienceExperimentRequestGuardrailsToJSON } from './CreateWorldExperienceExperimentRequestGuardrails.ts';
import { CreateWorldExperienceExperimentRequestVariants, CreateWorldExperienceExperimentRequestVariantsFromJSON, CreateWorldExperienceExperimentRequestVariantsToJSON } from './CreateWorldExperienceExperimentRequestVariants.ts';
export interface UpdateWorldExperienceExperimentRequest {
	name?: string;
	primaryMetric?: string;
	variants?: Array<CreateWorldExperienceExperimentRequestVariants>;
	minDays?: number;
	hypothesis?: string;
	targeting?: { [key: string]: any; };
	guardrails?: Array<CreateWorldExperienceExperimentRequestGuardrails>;
	holdoutPct?: number;
}
export function UpdateWorldExperienceExperimentRequestFromJSON(json: any): UpdateWorldExperienceExperimentRequest {
	return UpdateWorldExperienceExperimentRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceExperimentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceExperimentRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'primaryMetric': json['primaryMetric'] ?? undefined,
		'variants': !exists(json, 'variants') ? undefined : ((json['variants'] as Array<any>).map(CreateWorldExperienceExperimentRequestVariantsFromJSON)),
		'minDays': json['minDays'] ?? undefined,
		'hypothesis': json['hypothesis'] ?? undefined,
		'targeting': json['targeting'] ?? undefined,
		'guardrails': !exists(json, 'guardrails') ? undefined : ((json['guardrails'] as Array<any>).map(CreateWorldExperienceExperimentRequestGuardrailsFromJSON)),
		'holdoutPct': json['holdoutPct'] ?? undefined,
	};
}
export function UpdateWorldExperienceExperimentRequestToJSON(value?: UpdateWorldExperienceExperimentRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'primaryMetric': value.primaryMetric,
		'variants': value.variants === undefined ? undefined : ((value.variants as Array<any>).map(CreateWorldExperienceExperimentRequestVariantsToJSON)),
		'minDays': value.minDays,
		'hypothesis': value.hypothesis,
		'targeting': value.targeting,
		'guardrails': value.guardrails === undefined ? undefined : ((value.guardrails as Array<any>).map(CreateWorldExperienceExperimentRequestGuardrailsToJSON)),
		'holdoutPct': value.holdoutPct,
	};
}
