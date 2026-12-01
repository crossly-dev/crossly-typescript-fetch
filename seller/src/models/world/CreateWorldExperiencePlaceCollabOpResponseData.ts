import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceCollabOpResponseDataRejected,
  CreateWorldExperiencePlaceCollabOpResponseDataRejectedFromJSON,
  CreateWorldExperiencePlaceCollabOpResponseDataRejectedFromJSONTyped,
  CreateWorldExperiencePlaceCollabOpResponseDataRejectedToJSON,
} from './CreateWorldExperiencePlaceCollabOpResponseDataRejected.ts';

export interface CreateWorldExperiencePlaceCollabOpResponseData {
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

export function CreateWorldExperiencePlaceCollabOpResponseDataFromJSON(json: any): CreateWorldExperiencePlaceCollabOpResponseData {
  return CreateWorldExperiencePlaceCollabOpResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCollabOpResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabOpResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'batch': json['batch'],
    'seqFrom': !exists(json, 'seqFrom') ? undefined : json['seqFrom'],
    'applied': json['applied'],
    'rejected': ((json['rejected'] as Array<any>).map(CreateWorldExperiencePlaceCollabOpResponseDataRejectedFromJSON)),
    'seq': json['seq'],
  };
}

export function CreateWorldExperiencePlaceCollabOpResponseDataToJSON(value?: CreateWorldExperiencePlaceCollabOpResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'batch': value.batch,
    'seqFrom': value.seqFrom,
    'applied': value.applied,
    'rejected': ((value.rejected as Array<any>).map(CreateWorldExperiencePlaceCollabOpResponseDataRejectedToJSON)),
    'seq': value.seq,
  };
}

