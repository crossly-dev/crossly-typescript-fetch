import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceDropTablesItemSimulation {
  draws: number;
  seed: number;
  maxZ: number;
  passed: boolean;
  counts: { [key: string]: any; };
}

export function ListWorldExperienceDropTablesItemSimulationFromJSON(json: any): ListWorldExperienceDropTablesItemSimulation {
  return ListWorldExperienceDropTablesItemSimulationFromJSONTyped(json, false);
}

export function ListWorldExperienceDropTablesItemSimulationFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDropTablesItemSimulation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'draws': json['draws'],
    'seed': json['seed'],
    'maxZ': json['maxZ'],
    'passed': json['passed'],
    'counts': json['counts'],
  };
}

export function ListWorldExperienceDropTablesItemSimulationToJSON(value?: ListWorldExperienceDropTablesItemSimulation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'draws': value.draws,
    'seed': value.seed,
    'maxZ': value.maxZ,
    'passed': value.passed,
    'counts': value.counts,
  };
}

