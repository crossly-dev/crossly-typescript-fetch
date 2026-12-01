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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'primaryMetric': !exists(json, 'primaryMetric') ? undefined : json['primaryMetric'],
    'variants': !exists(json, 'variants') ? undefined : ((json['variants'] as Array<any>).map(CreateWorldExperienceExperimentRequestVariantsFromJSON)),
    'minDays': !exists(json, 'minDays') ? undefined : json['minDays'],
    'hypothesis': !exists(json, 'hypothesis') ? undefined : json['hypothesis'],
    'targeting': !exists(json, 'targeting') ? undefined : json['targeting'],
    'guardrails': !exists(json, 'guardrails') ? undefined : ((json['guardrails'] as Array<any>).map(CreateWorldExperienceExperimentRequestGuardrailsFromJSON)),
    'holdoutPct': !exists(json, 'holdoutPct') ? undefined : json['holdoutPct'],
  };
}

export function UpdateWorldExperienceExperimentRequestToJSON(value?: UpdateWorldExperienceExperimentRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

