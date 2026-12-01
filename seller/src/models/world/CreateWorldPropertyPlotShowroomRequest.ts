import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPropertyPlotShowroomRequest {
  showroomId: string;
}

export function CreateWorldPropertyPlotShowroomRequestFromJSON(json: any): CreateWorldPropertyPlotShowroomRequest {
  return CreateWorldPropertyPlotShowroomRequestFromJSONTyped(json, false);
}

export function CreateWorldPropertyPlotShowroomRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyPlotShowroomRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showroomId': json['showroomId'],
  };
}

export function CreateWorldPropertyPlotShowroomRequestToJSON(value?: CreateWorldPropertyPlotShowroomRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showroomId': value.showroomId,
  };
}

