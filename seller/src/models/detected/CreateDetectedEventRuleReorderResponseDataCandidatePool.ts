import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItem,
  CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItemFromJSON,
  CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItemFromJSONTyped,
  CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItemToJSON,
} from './CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItem.ts';

export interface CreateDetectedEventRuleReorderResponseDataCandidatePool {
  statuses: Array<CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItem>;
  minStock: number;
  platforms?: Array<string> | null;
  /**
   * Request the image (CLIP) pass, not only on ambiguous pairs.
   */
  imagePass?: boolean | null;
}

export function CreateDetectedEventRuleReorderResponseDataCandidatePoolFromJSON(json: any): CreateDetectedEventRuleReorderResponseDataCandidatePool {
  return CreateDetectedEventRuleReorderResponseDataCandidatePoolFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleReorderResponseDataCandidatePoolFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleReorderResponseDataCandidatePool {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'statuses': ((json['statuses'] as Array<any>).map(CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItemFromJSON)),
    'minStock': json['minStock'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'imagePass': !exists(json, 'imagePass') ? undefined : json['imagePass'],
  };
}

export function CreateDetectedEventRuleReorderResponseDataCandidatePoolToJSON(value?: CreateDetectedEventRuleReorderResponseDataCandidatePool | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'statuses': ((value.statuses as Array<any>).map(CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItemToJSON)),
    'minStock': value.minStock,
    'platforms': value.platforms,
    'imagePass': value.imagePass,
  };
}

