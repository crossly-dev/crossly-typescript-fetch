import { exists, mapValues } from '../../runtime.ts';
export interface CreateShowroomPlacementResponseDataPlacements {
  plotId: string;
  /**
   * The street's slug.
   */
  street: string;
  number: number;
  /**
   * "12 Main Street".
   */
  label: string;
  tenure: CreateShowroomPlacementResponseDataPlacementsTenureEnum;
}

export enum CreateShowroomPlacementResponseDataPlacementsTenureEnum {
  Owned = 'owned',
  Rented = 'rented'
}

export function CreateShowroomPlacementResponseDataPlacementsFromJSON(json: any): CreateShowroomPlacementResponseDataPlacements {
  return CreateShowroomPlacementResponseDataPlacementsFromJSONTyped(json, false);
}

export function CreateShowroomPlacementResponseDataPlacementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomPlacementResponseDataPlacements {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plotId': json['plotId'],
    'street': json['street'],
    'number': json['number'],
    'label': json['label'],
    'tenure': json['tenure'],
  };
}

export function CreateShowroomPlacementResponseDataPlacementsToJSON(value?: CreateShowroomPlacementResponseDataPlacements | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plotId': value.plotId,
    'street': value.street,
    'number': value.number,
    'label': value.label,
    'tenure': value.tenure,
  };
}

