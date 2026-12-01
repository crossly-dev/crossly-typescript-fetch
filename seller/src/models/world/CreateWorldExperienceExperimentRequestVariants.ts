import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceExperimentRequestVariants {
  name: string;
  weight: number;
  values?: { [key: string]: any; };
}

export function CreateWorldExperienceExperimentRequestVariantsFromJSON(json: any): CreateWorldExperienceExperimentRequestVariants {
  return CreateWorldExperienceExperimentRequestVariantsFromJSONTyped(json, false);
}

export function CreateWorldExperienceExperimentRequestVariantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperimentRequestVariants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'weight': json['weight'],
    'values': !exists(json, 'values') ? undefined : json['values'],
  };
}

export function CreateWorldExperienceExperimentRequestVariantsToJSON(value?: CreateWorldExperienceExperimentRequestVariants | null): any {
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

