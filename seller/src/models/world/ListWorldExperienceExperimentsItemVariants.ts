import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceExperimentsItemVariants {
  name: string;
  /**
   * Traffic share in percent; variants (plus holdout) sum to 100.
   */
  weight: number;
  values: { [key: string]: any; };
}

export function ListWorldExperienceExperimentsItemVariantsFromJSON(json: any): ListWorldExperienceExperimentsItemVariants {
  return ListWorldExperienceExperimentsItemVariantsFromJSONTyped(json, false);
}

export function ListWorldExperienceExperimentsItemVariantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceExperimentsItemVariants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'weight': json['weight'],
    'values': json['values'],
  };
}

export function ListWorldExperienceExperimentsItemVariantsToJSON(value?: ListWorldExperienceExperimentsItemVariants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'weight': value.weight,
    'values': value.values,
  };
}

