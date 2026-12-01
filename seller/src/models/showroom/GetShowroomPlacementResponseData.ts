import { exists, mapValues } from '../../runtime.ts';
import {
  CreateShowroomPlacementResponseDataPlacements,
  CreateShowroomPlacementResponseDataPlacementsFromJSON,
  CreateShowroomPlacementResponseDataPlacementsFromJSONTyped,
  CreateShowroomPlacementResponseDataPlacementsToJSON,
} from './CreateShowroomPlacementResponseDataPlacements.ts';
import {
  GetShowroomPlacementResponseDataAvailable,
  GetShowroomPlacementResponseDataAvailableFromJSON,
  GetShowroomPlacementResponseDataAvailableFromJSONTyped,
  GetShowroomPlacementResponseDataAvailableToJSON,
} from './GetShowroomPlacementResponseDataAvailable.ts';

export interface GetShowroomPlacementResponseData {
  placements: Array<CreateShowroomPlacementResponseDataPlacements>;
  available: Array<GetShowroomPlacementResponseDataAvailable>;
}

export function GetShowroomPlacementResponseDataFromJSON(json: any): GetShowroomPlacementResponseData {
  return GetShowroomPlacementResponseDataFromJSONTyped(json, false);
}

export function GetShowroomPlacementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomPlacementResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'placements': ((json['placements'] as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsFromJSON)),
    'available': ((json['available'] as Array<any>).map(GetShowroomPlacementResponseDataAvailableFromJSON)),
  };
}

export function GetShowroomPlacementResponseDataToJSON(value?: GetShowroomPlacementResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'placements': ((value.placements as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsToJSON)),
    'available': ((value.available as Array<any>).map(GetShowroomPlacementResponseDataAvailableToJSON)),
  };
}

