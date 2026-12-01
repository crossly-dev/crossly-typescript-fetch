import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceCollabOpResponseDataFramesBy,
  GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSON,
  GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSONTyped,
  GetWorldExperiencePlaceCollabOpResponseDataFramesByToJSON,
} from './GetWorldExperiencePlaceCollabOpResponseDataFramesBy.ts';

export interface GetWorldExperiencePlaceCollabOpResponseDataFrames {
  type: string;
  epoch: number;
  /**
   * The sending editor's connection id (`rest:<n>` for REST batches).
   */
  from: string;
  batch: string;
  /**
   * seq of ops[0]; ops[i] has seq seqFrom + i.
   */
  seqFrom: number;
  ops: Array<any>;
  by?: GetWorldExperiencePlaceCollabOpResponseDataFramesBy | null;
}

export function GetWorldExperiencePlaceCollabOpResponseDataFramesFromJSON(json: any): GetWorldExperiencePlaceCollabOpResponseDataFrames {
  return GetWorldExperiencePlaceCollabOpResponseDataFramesFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceCollabOpResponseDataFramesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabOpResponseDataFrames {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'epoch': json['epoch'],
    'from': json['from'],
    'batch': json['batch'],
    'seqFrom': json['seqFrom'],
    'ops': json['ops'],
    'by': !exists(json, 'by') ? undefined : GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSON(json['by']),
  };
}

export function GetWorldExperiencePlaceCollabOpResponseDataFramesToJSON(value?: GetWorldExperiencePlaceCollabOpResponseDataFrames | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'epoch': value.epoch,
    'from': value.from,
    'batch': value.batch,
    'seqFrom': value.seqFrom,
    'ops': value.ops,
    'by': GetWorldExperiencePlaceCollabOpResponseDataFramesByToJSON(value.by),
  };
}

