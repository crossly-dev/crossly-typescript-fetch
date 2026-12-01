import { exists, mapValues } from '../../runtime.ts';
import {
  CreateShowroomPlacementResponseDataPlacements,
  CreateShowroomPlacementResponseDataPlacementsFromJSON,
  CreateShowroomPlacementResponseDataPlacementsFromJSONTyped,
  CreateShowroomPlacementResponseDataPlacementsToJSON,
} from '../showroom/CreateShowroomPlacementResponseDataPlacements.ts';

export interface CreateWorldPropertyPlotShowroomResponse {
  data: CreateShowroomPlacementResponseDataPlacements;
}

export function CreateWorldPropertyPlotShowroomResponseFromJSON(json: any): CreateWorldPropertyPlotShowroomResponse {
  return CreateWorldPropertyPlotShowroomResponseFromJSONTyped(json, false);
}

export function CreateWorldPropertyPlotShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyPlotShowroomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateShowroomPlacementResponseDataPlacementsFromJSON(json['data']),
  };
}

export function CreateWorldPropertyPlotShowroomResponseToJSON(value?: CreateWorldPropertyPlotShowroomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateShowroomPlacementResponseDataPlacementsToJSON(value.data),
  };
}

