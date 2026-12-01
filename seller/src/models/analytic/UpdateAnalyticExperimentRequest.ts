import { exists, mapValues } from '../../runtime.ts';
export interface UpdateAnalyticExperimentRequest {
  name?: string;
  hypothesis?: string | null;
  notes?: string | null;
  plannedEndAt?: Date | null;
}

export function UpdateAnalyticExperimentRequestFromJSON(json: any): UpdateAnalyticExperimentRequest {
  return UpdateAnalyticExperimentRequestFromJSONTyped(json, false);
}

export function UpdateAnalyticExperimentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAnalyticExperimentRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'hypothesis': !exists(json, 'hypothesis') ? undefined : json['hypothesis'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'plannedEndAt': !exists(json, 'plannedEndAt') ? undefined : (json['plannedEndAt'] === null ? null : new Date(json['plannedEndAt'])),
  };
}

export function UpdateAnalyticExperimentRequestToJSON(value?: UpdateAnalyticExperimentRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'hypothesis': value.hypothesis,
    'notes': value.notes,
    'plannedEndAt': value.plannedEndAt === undefined ? undefined : (value.plannedEndAt === null ? null : value.plannedEndAt.toISOString()),
  };
}

