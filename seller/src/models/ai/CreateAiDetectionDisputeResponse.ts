import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingAiDetectionsItem,
  ListListingAiDetectionsItemFromJSON,
  ListListingAiDetectionsItemFromJSONTyped,
  ListListingAiDetectionsItemToJSON,
} from '../listing/ListListingAiDetectionsItem.ts';

export interface CreateAiDetectionDisputeResponse {
  detection: ListListingAiDetectionsItem;
}

export function CreateAiDetectionDisputeResponseFromJSON(json: any): CreateAiDetectionDisputeResponse {
  return CreateAiDetectionDisputeResponseFromJSONTyped(json, false);
}

export function CreateAiDetectionDisputeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiDetectionDisputeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'detection': ListListingAiDetectionsItemFromJSON(json['detection']),
  };
}

export function CreateAiDetectionDisputeResponseToJSON(value?: CreateAiDetectionDisputeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'detection': ListListingAiDetectionsItemToJSON(value.detection),
  };
}

