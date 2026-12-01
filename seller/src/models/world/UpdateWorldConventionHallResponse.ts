import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldConventionHallResponseProblems,
  GetWorldConventionHallResponseProblemsFromJSON,
  GetWorldConventionHallResponseProblemsFromJSONTyped,
  GetWorldConventionHallResponseProblemsToJSON,
} from './GetWorldConventionHallResponseProblems.ts';

export interface UpdateWorldConventionHallResponse {
  version: number;
  problems: Array<GetWorldConventionHallResponseProblems>;
}

export function UpdateWorldConventionHallResponseFromJSON(json: any): UpdateWorldConventionHallResponse {
  return UpdateWorldConventionHallResponseFromJSONTyped(json, false);
}

export function UpdateWorldConventionHallResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldConventionHallResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'problems': ((json['problems'] as Array<any>).map(GetWorldConventionHallResponseProblemsFromJSON)),
  };
}

export function UpdateWorldConventionHallResponseToJSON(value?: UpdateWorldConventionHallResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'problems': ((value.problems as Array<any>).map(GetWorldConventionHallResponseProblemsToJSON)),
  };
}

