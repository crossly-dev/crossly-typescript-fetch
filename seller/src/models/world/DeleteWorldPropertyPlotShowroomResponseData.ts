import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldPropertyPlotShowroomResponseData {
  unassigned: boolean;
  showroomId?: string | null;
}

export function DeleteWorldPropertyPlotShowroomResponseDataFromJSON(json: any): DeleteWorldPropertyPlotShowroomResponseData {
  return DeleteWorldPropertyPlotShowroomResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldPropertyPlotShowroomResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPropertyPlotShowroomResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unassigned': json['unassigned'],
    'showroomId': !exists(json, 'showroomId') ? undefined : json['showroomId'],
  };
}

export function DeleteWorldPropertyPlotShowroomResponseDataToJSON(value?: DeleteWorldPropertyPlotShowroomResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unassigned': value.unassigned,
    'showroomId': value.showroomId,
  };
}

