import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperiencePlaceDraftRequest {
  project: any | null;
  baseRevision: number;
}

export function UpdateWorldExperiencePlaceDraftRequestFromJSON(json: any): UpdateWorldExperiencePlaceDraftRequest {
  return UpdateWorldExperiencePlaceDraftRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePlaceDraftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceDraftRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'project': json['project'],
    'baseRevision': json['baseRevision'],
  };
}

export function UpdateWorldExperiencePlaceDraftRequestToJSON(value?: UpdateWorldExperiencePlaceDraftRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'project': value.project,
    'baseRevision': value.baseRevision,
  };
}

