import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontConsignmentIntakesItem,
  ListStorefrontConsignmentIntakesItemFromJSON,
  ListStorefrontConsignmentIntakesItemFromJSONTyped,
  ListStorefrontConsignmentIntakesItemToJSON,
} from './ListStorefrontConsignmentIntakesItem.ts';

export interface CreateStorefrontConsignmentIntakeDeclineResponse {
  data: ListStorefrontConsignmentIntakesItem;
}

export function CreateStorefrontConsignmentIntakeDeclineResponseFromJSON(json: any): CreateStorefrontConsignmentIntakeDeclineResponse {
  return CreateStorefrontConsignmentIntakeDeclineResponseFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentIntakeDeclineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeDeclineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListStorefrontConsignmentIntakesItemFromJSON(json['data']),
  };
}

export function CreateStorefrontConsignmentIntakeDeclineResponseToJSON(value?: CreateStorefrontConsignmentIntakeDeclineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListStorefrontConsignmentIntakesItemToJSON(value.data),
  };
}

