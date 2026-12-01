import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceExperimentsItemGuardrails {
  metric: string;
  tolerance: number;
}

export function ListWorldExperienceExperimentsItemGuardrailsFromJSON(json: any): ListWorldExperienceExperimentsItemGuardrails {
  return ListWorldExperienceExperimentsItemGuardrailsFromJSONTyped(json, false);
}

export function ListWorldExperienceExperimentsItemGuardrailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceExperimentsItemGuardrails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metric': json['metric'],
    'tolerance': json['tolerance'],
  };
}

export function ListWorldExperienceExperimentsItemGuardrailsToJSON(value?: ListWorldExperienceExperimentsItemGuardrails | null): any {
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

