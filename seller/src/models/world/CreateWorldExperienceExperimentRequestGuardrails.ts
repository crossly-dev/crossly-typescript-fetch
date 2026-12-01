import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceExperimentRequestGuardrails {
  metric: string;
  tolerance?: number;
}

export function CreateWorldExperienceExperimentRequestGuardrailsFromJSON(json: any): CreateWorldExperienceExperimentRequestGuardrails {
  return CreateWorldExperienceExperimentRequestGuardrailsFromJSONTyped(json, false);
}

export function CreateWorldExperienceExperimentRequestGuardrailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperimentRequestGuardrails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metric': json['metric'],
    'tolerance': !exists(json, 'tolerance') ? undefined : json['tolerance'],
  };
}

export function CreateWorldExperienceExperimentRequestGuardrailsToJSON(value?: CreateWorldExperienceExperimentRequestGuardrails | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metric': value.metric,
    'tolerance': value.tolerance,
  };
}

