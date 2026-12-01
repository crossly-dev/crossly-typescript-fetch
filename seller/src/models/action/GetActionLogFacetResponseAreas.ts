import { exists, mapValues } from '../../runtime.ts';
export interface GetActionLogFacetResponseAreas {
  area: string;
  label: string;
  count: number;
  actions: Array<{ [key: string]: any; }>;
}

export function GetActionLogFacetResponseAreasFromJSON(json: any): GetActionLogFacetResponseAreas {
  return GetActionLogFacetResponseAreasFromJSONTyped(json, false);
}

export function GetActionLogFacetResponseAreasFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetActionLogFacetResponseAreas {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'area': json['area'],
    'label': json['label'],
    'count': json['count'],
    'actions': json['actions'],
  };
}

export function GetActionLogFacetResponseAreasToJSON(value?: GetActionLogFacetResponseAreas | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'area': value.area,
    'label': value.label,
    'count': value.count,
    'actions': value.actions,
  };
}

