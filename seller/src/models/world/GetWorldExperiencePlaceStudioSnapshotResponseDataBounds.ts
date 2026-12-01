import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperiencePlaceStudioSnapshotResponseDataBounds {
  min: Array<number>;
  max: Array<number>;
}

export function GetWorldExperiencePlaceStudioSnapshotResponseDataBoundsFromJSON(json: any): GetWorldExperiencePlaceStudioSnapshotResponseDataBounds {
  return GetWorldExperiencePlaceStudioSnapshotResponseDataBoundsFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioSnapshotResponseDataBoundsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioSnapshotResponseDataBounds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'min': json['min'],
    'max': json['max'],
  };
}

export function GetWorldExperiencePlaceStudioSnapshotResponseDataBoundsToJSON(value?: GetWorldExperiencePlaceStudioSnapshotResponseDataBounds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'min': value.min,
    'max': value.max,
  };
}

