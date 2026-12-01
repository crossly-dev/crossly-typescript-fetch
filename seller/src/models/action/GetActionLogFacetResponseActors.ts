import { exists, mapValues } from '../../runtime.ts';
export interface GetActionLogFacetResponseActors {
  id: string;
  label: string;
  count: number;
  removed: boolean;
}

export function GetActionLogFacetResponseActorsFromJSON(json: any): GetActionLogFacetResponseActors {
  return GetActionLogFacetResponseActorsFromJSONTyped(json, false);
}

export function GetActionLogFacetResponseActorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetActionLogFacetResponseActors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'count': json['count'],
    'removed': json['removed'],
  };
}

export function GetActionLogFacetResponseActorsToJSON(value?: GetActionLogFacetResponseActors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'count': value.count,
    'removed': value.removed,
  };
}

