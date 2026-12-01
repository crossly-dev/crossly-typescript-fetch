import { exists, mapValues } from '../../runtime.ts';
import {
  ListRepricingAssignmentsItem,
  ListRepricingAssignmentsItemFromJSON,
  ListRepricingAssignmentsItemFromJSONTyped,
  ListRepricingAssignmentsItemToJSON,
} from './ListRepricingAssignmentsItem.ts';

export interface CreateRepricingAssignmentResponse {
  data: ListRepricingAssignmentsItem;
}

export function CreateRepricingAssignmentResponseFromJSON(json: any): CreateRepricingAssignmentResponse {
  return CreateRepricingAssignmentResponseFromJSONTyped(json, false);
}

export function CreateRepricingAssignmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRepricingAssignmentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListRepricingAssignmentsItemFromJSON(json['data']),
  };
}

export function CreateRepricingAssignmentResponseToJSON(value?: CreateRepricingAssignmentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListRepricingAssignmentsItemToJSON(value.data),
  };
}

