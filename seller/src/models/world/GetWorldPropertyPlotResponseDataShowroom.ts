import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPropertyPlotResponseDataShowroom {
  id: string;
  name: string;
  visibility: string;
}

export function GetWorldPropertyPlotResponseDataShowroomFromJSON(json: any): GetWorldPropertyPlotResponseDataShowroom {
  return GetWorldPropertyPlotResponseDataShowroomFromJSONTyped(json, false);
}

export function GetWorldPropertyPlotResponseDataShowroomFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyPlotResponseDataShowroom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'visibility': json['visibility'],
  };
}

export function GetWorldPropertyPlotResponseDataShowroomToJSON(value?: GetWorldPropertyPlotResponseDataShowroom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'visibility': value.visibility,
  };
}

