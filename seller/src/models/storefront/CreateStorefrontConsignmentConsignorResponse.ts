import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontConsignmentConsignorsItem,
  ListStorefrontConsignmentConsignorsItemFromJSON,
  ListStorefrontConsignmentConsignorsItemFromJSONTyped,
  ListStorefrontConsignmentConsignorsItemToJSON,
} from './ListStorefrontConsignmentConsignorsItem.ts';

export interface CreateStorefrontConsignmentConsignorResponse {
  data: ListStorefrontConsignmentConsignorsItem;
}

export function CreateStorefrontConsignmentConsignorResponseFromJSON(json: any): CreateStorefrontConsignmentConsignorResponse {
  return CreateStorefrontConsignmentConsignorResponseFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentConsignorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListStorefrontConsignmentConsignorsItemFromJSON(json['data']),
  };
}

export function CreateStorefrontConsignmentConsignorResponseToJSON(value?: CreateStorefrontConsignmentConsignorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListStorefrontConsignmentConsignorsItemToJSON(value.data),
  };
}

