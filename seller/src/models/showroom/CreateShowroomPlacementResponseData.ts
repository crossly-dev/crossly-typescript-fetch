import { exists, mapValues } from '../../runtime.ts';
import {
  CreateShowroomPlacementResponseDataPlacements,
  CreateShowroomPlacementResponseDataPlacementsFromJSON,
  CreateShowroomPlacementResponseDataPlacementsFromJSONTyped,
  CreateShowroomPlacementResponseDataPlacementsToJSON,
} from './CreateShowroomPlacementResponseDataPlacements.ts';

export interface CreateShowroomPlacementResponseData {
  placements: Array<CreateShowroomPlacementResponseDataPlacements>;
}

export function CreateShowroomPlacementResponseDataFromJSON(json: any): CreateShowroomPlacementResponseData {
  return CreateShowroomPlacementResponseDataFromJSONTyped(json, false);
}

export function CreateShowroomPlacementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomPlacementResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'placements': ((json['placements'] as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsFromJSON)),
  };
}

export function CreateShowroomPlacementResponseDataToJSON(value?: CreateShowroomPlacementResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'placements': ((value.placements as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsToJSON)),
  };
}

