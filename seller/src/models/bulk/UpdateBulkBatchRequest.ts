import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBulkBatchRequestOptions,
  UpdateBulkBatchRequestOptionsFromJSON,
  UpdateBulkBatchRequestOptionsFromJSONTyped,
  UpdateBulkBatchRequestOptionsToJSON,
} from './UpdateBulkBatchRequestOptions.ts';

export interface UpdateBulkBatchRequest {
  preset?: string;
  identifyRoute?: UpdateBulkBatchRequestIdentifyRouteEnum;
  destinations?: Array<string>;
  options?: UpdateBulkBatchRequestOptions;
  /**
   * 'identify' = capture is done. Going back to 'capture' adds more items.
   */
  stage?: UpdateBulkBatchRequestStageEnum;
}

export enum UpdateBulkBatchRequestIdentifyRouteEnum {
  Magic = 'magic',
  Market = 'market',
  Auto = 'auto'
}/**
*/
export enum UpdateBulkBatchRequestStageEnum {
  Identify = 'identify',
  Review = 'review',
  Capture = 'capture'
}

export function UpdateBulkBatchRequestFromJSON(json: any): UpdateBulkBatchRequest {
  return UpdateBulkBatchRequestFromJSONTyped(json, false);
}

export function UpdateBulkBatchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBulkBatchRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': !exists(json, 'preset') ? undefined : json['preset'],
    'identifyRoute': !exists(json, 'identifyRoute') ? undefined : json['identifyRoute'],
    'destinations': !exists(json, 'destinations') ? undefined : json['destinations'],
    'options': !exists(json, 'options') ? undefined : UpdateBulkBatchRequestOptionsFromJSON(json['options']),
    'stage': !exists(json, 'stage') ? undefined : json['stage'],
  };
}

export function UpdateBulkBatchRequestToJSON(value?: UpdateBulkBatchRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'preset': value.preset,
    'identifyRoute': value.identifyRoute,
    'destinations': value.destinations,
    'options': UpdateBulkBatchRequestOptionsToJSON(value.options),
    'stage': value.stage,
  };
}

