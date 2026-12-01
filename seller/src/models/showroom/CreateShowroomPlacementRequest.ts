import { exists, mapValues } from '../../runtime.ts';
export interface CreateShowroomPlacementRequest {
  plotId: string;
}

export function CreateShowroomPlacementRequestFromJSON(json: any): CreateShowroomPlacementRequest {
  return CreateShowroomPlacementRequestFromJSONTyped(json, false);
}

export function CreateShowroomPlacementRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomPlacementRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plotId': json['plotId'],
  };
}

export function CreateShowroomPlacementRequestToJSON(value?: CreateShowroomPlacementRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plotId': value.plotId,
  };
}

