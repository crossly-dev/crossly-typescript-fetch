import { exists } from '../../runtime.ts';
import { CreateWorldExperienceExperimentRequestGuardrails, CreateWorldExperienceExperimentRequestGuardrailsFromJSON, CreateWorldExperienceExperimentRequestGuardrailsToJSON } from './CreateWorldExperienceExperimentRequestGuardrails.ts';
import { CreateWorldExperienceExperimentRequestVariants, CreateWorldExperienceExperimentRequestVariantsFromJSON, CreateWorldExperienceExperimentRequestVariantsToJSON } from './CreateWorldExperienceExperimentRequestVariants.ts';
export interface CreateWorldExperienceExperimentRequest {
	key: string;
	variants: Array<CreateWorldExperienceExperimentRequestVariants>;
	name?: string;
	hypothesis?: string;
	holdoutPct?: number;
	targeting?: { [key: string]: any; };
	primaryMetric?: string;
	guardrails?: Array<CreateWorldExperienceExperimentRequestGuardrails>;
	minDays?: number;
}
export function CreateWorldExperienceExperimentRequestFromJSON(json: any): CreateWorldExperienceExperimentRequest {
	return CreateWorldExperienceExperimentRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceExperimentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperimentRequest {
	if (json == null) return json;
	return {
		'key': json['key'],
		'variants': ((json['variants'] as Array<any>).map(CreateWorldExperienceExperimentRequestVariantsFromJSON)),
		'name': json['name'] ?? undefined,
		'hypothesis': json['hypothesis'] ?? undefined,
		'holdoutPct': json['holdoutPct'] ?? undefined,
		'targeting': json['targeting'] ?? undefined,
		'primaryMetric': json['primaryMetric'] ?? undefined,
		'guardrails': !exists(json, 'guardrails') ? undefined : ((json['guardrails'] as Array<any>).map(CreateWorldExperienceExperimentRequestGuardrailsFromJSON)),
		'minDays': json['minDays'] ?? undefined,
	};
}
export function CreateWorldExperienceExperimentRequestToJSON(value?: CreateWorldExperienceExperimentRequest | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'variants': ((value.variants as Array<any>).map(CreateWorldExperienceExperimentRequestVariantsToJSON)),
		'name': value.name,
		'hypothesis': value.hypothesis,
		'holdoutPct': value.holdoutPct,
		'targeting': value.targeting,
		'primaryMetric': value.primaryMetric,
		'guardrails': value.guardrails === undefined ? undefined : ((value.guardrails as Array<any>).map(CreateWorldExperienceExperimentRequestGuardrailsToJSON)),
		'minDays': value.minDays,
	};
}
