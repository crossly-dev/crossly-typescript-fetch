import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceExperimentRequestGuardrails,
  CreateWorldExperienceExperimentRequestGuardrailsFromJSON,
  CreateWorldExperienceExperimentRequestGuardrailsFromJSONTyped,
  CreateWorldExperienceExperimentRequestGuardrailsToJSON,
} from './CreateWorldExperienceExperimentRequestGuardrails.ts';
import {
  CreateWorldExperienceExperimentRequestVariants,
  CreateWorldExperienceExperimentRequestVariantsFromJSON,
  CreateWorldExperienceExperimentRequestVariantsFromJSONTyped,
  CreateWorldExperienceExperimentRequestVariantsToJSON,
} from './CreateWorldExperienceExperimentRequestVariants.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'variants': ((json['variants'] as Array<any>).map(CreateWorldExperienceExperimentRequestVariantsFromJSON)),
    'name': !exists(json, 'name') ? undefined : json['name'],
    'hypothesis': !exists(json, 'hypothesis') ? undefined : json['hypothesis'],
    'holdoutPct': !exists(json, 'holdoutPct') ? undefined : json['holdoutPct'],
    'targeting': !exists(json, 'targeting') ? undefined : json['targeting'],
    'primaryMetric': !exists(json, 'primaryMetric') ? undefined : json['primaryMetric'],
    'guardrails': !exists(json, 'guardrails') ? undefined : ((json['guardrails'] as Array<any>).map(CreateWorldExperienceExperimentRequestGuardrailsFromJSON)),
    'minDays': !exists(json, 'minDays') ? undefined : json['minDays'],
  };
}

export function CreateWorldExperienceExperimentRequestToJSON(value?: CreateWorldExperienceExperimentRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

