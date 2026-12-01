import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceCollabOpResponseDataRejected,
  CreateWorldExperiencePlaceCollabOpResponseDataRejectedFromJSON,
  CreateWorldExperiencePlaceCollabOpResponseDataRejectedFromJSONTyped,
  CreateWorldExperiencePlaceCollabOpResponseDataRejectedToJSON,
} from './CreateWorldExperiencePlaceCollabOpResponseDataRejected.ts';
import {
  CreateWorldExperiencePlaceStudioEditResponseDataInserted,
  CreateWorldExperiencePlaceStudioEditResponseDataInsertedFromJSON,
  CreateWorldExperiencePlaceStudioEditResponseDataInsertedFromJSONTyped,
  CreateWorldExperiencePlaceStudioEditResponseDataInsertedToJSON,
} from './CreateWorldExperiencePlaceStudioEditResponseDataInserted.ts';

export interface CreateWorldExperiencePlaceStudioEditResponseData {
  partial: boolean;
  inserted: Array<CreateWorldExperiencePlaceStudioEditResponseDataInserted>;
  summaries: Array<string>;
  activityId?: string | null;
  duplicate: boolean;
  type: string;
  batch: string;
  /**
   * seq of the first applied op (absent when none applied).
   */
  seqFrom?: number | null;
  applied: number;
  rejected: Array<CreateWorldExperiencePlaceCollabOpResponseDataRejected>;
  seq: number;
}

export function CreateWorldExperiencePlaceStudioEditResponseDataFromJSON(json: any): CreateWorldExperiencePlaceStudioEditResponseData {
  return CreateWorldExperiencePlaceStudioEditResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioEditResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioEditResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'partial': json['partial'],
    'inserted': ((json['inserted'] as Array<any>).map(CreateWorldExperiencePlaceStudioEditResponseDataInsertedFromJSON)),
    'summaries': json['summaries'],
    'activityId': !exists(json, 'activityId') ? undefined : json['activityId'],
    'duplicate': json['duplicate'],
    'type': json['type'],
    'batch': json['batch'],
    'seqFrom': !exists(json, 'seqFrom') ? undefined : json['seqFrom'],
    'applied': json['applied'],
    'rejected': ((json['rejected'] as Array<any>).map(CreateWorldExperiencePlaceCollabOpResponseDataRejectedFromJSON)),
    'seq': json['seq'],
  };
}

export function CreateWorldExperiencePlaceStudioEditResponseDataToJSON(value?: CreateWorldExperiencePlaceStudioEditResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'partial': value.partial,
    'inserted': ((value.inserted as Array<any>).map(CreateWorldExperiencePlaceStudioEditResponseDataInsertedToJSON)),
    'summaries': value.summaries,
    'activityId': value.activityId,
    'duplicate': value.duplicate,
    'type': value.type,
    'batch': value.batch,
    'seqFrom': value.seqFrom,
    'applied': value.applied,
    'rejected': ((value.rejected as Array<any>).map(CreateWorldExperiencePlaceCollabOpResponseDataRejectedToJSON)),
    'seq': value.seq,
  };
}

