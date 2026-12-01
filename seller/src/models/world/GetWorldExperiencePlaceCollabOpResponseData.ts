import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceCollabOpResponseDataFrames,
  GetWorldExperiencePlaceCollabOpResponseDataFramesFromJSON,
  GetWorldExperiencePlaceCollabOpResponseDataFramesFromJSONTyped,
  GetWorldExperiencePlaceCollabOpResponseDataFramesToJSON,
} from './GetWorldExperiencePlaceCollabOpResponseDataFrames.ts';

export interface GetWorldExperiencePlaceCollabOpResponseData {
  epoch: number;
  seq: number;
  frames: Array<GetWorldExperiencePlaceCollabOpResponseDataFrames>;
}

export function GetWorldExperiencePlaceCollabOpResponseDataFromJSON(json: any): GetWorldExperiencePlaceCollabOpResponseData {
  return GetWorldExperiencePlaceCollabOpResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceCollabOpResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabOpResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'epoch': json['epoch'],
    'seq': json['seq'],
    'frames': ((json['frames'] as Array<any>).map(GetWorldExperiencePlaceCollabOpResponseDataFramesFromJSON)),
  };
}

export function GetWorldExperiencePlaceCollabOpResponseDataToJSON(value?: GetWorldExperiencePlaceCollabOpResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'epoch': value.epoch,
    'seq': value.seq,
    'frames': ((value.frames as Array<any>).map(GetWorldExperiencePlaceCollabOpResponseDataFramesToJSON)),
  };
}

