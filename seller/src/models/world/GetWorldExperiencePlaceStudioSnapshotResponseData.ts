import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioSnapshotResponseDataBounds,
  GetWorldExperiencePlaceStudioSnapshotResponseDataBoundsFromJSON,
  GetWorldExperiencePlaceStudioSnapshotResponseDataBoundsFromJSONTyped,
  GetWorldExperiencePlaceStudioSnapshotResponseDataBoundsToJSON,
} from './GetWorldExperiencePlaceStudioSnapshotResponseDataBounds.ts';

export interface GetWorldExperiencePlaceStudioSnapshotResponseData {
  view: GetWorldExperiencePlaceStudioSnapshotResponseDataViewEnum;
  svg: string;
  parts: number;
  bounds?: GetWorldExperiencePlaceStudioSnapshotResponseDataBounds | null;
  /**
   * Unanchored parts with nothing under them (they will fall at run time).
   */
  floating: Array<string>;
  spawns: Array<string>;
  /**
   * Drawn parts were capped (the biggest are kept).
   */
  truncated: boolean;
  seq: number;
}

export enum GetWorldExperiencePlaceStudioSnapshotResponseDataViewEnum {
  Top = 'top',
  Front = 'front'
}

export function GetWorldExperiencePlaceStudioSnapshotResponseDataFromJSON(json: any): GetWorldExperiencePlaceStudioSnapshotResponseData {
  return GetWorldExperiencePlaceStudioSnapshotResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioSnapshotResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioSnapshotResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'view': json['view'],
    'svg': json['svg'],
    'parts': json['parts'],
    'bounds': !exists(json, 'bounds') ? undefined : GetWorldExperiencePlaceStudioSnapshotResponseDataBoundsFromJSON(json['bounds']),
    'floating': json['floating'],
    'spawns': json['spawns'],
    'truncated': json['truncated'],
    'seq': json['seq'],
  };
}

export function GetWorldExperiencePlaceStudioSnapshotResponseDataToJSON(value?: GetWorldExperiencePlaceStudioSnapshotResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'view': value.view,
    'svg': value.svg,
    'parts': value.parts,
    'bounds': GetWorldExperiencePlaceStudioSnapshotResponseDataBoundsToJSON(value.bounds),
    'floating': value.floating,
    'spawns': value.spawns,
    'truncated': value.truncated,
    'seq': value.seq,
  };
}

