import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontConsignmentIntakesItem,
  ListStorefrontConsignmentIntakesItemFromJSON,
  ListStorefrontConsignmentIntakesItemFromJSONTyped,
  ListStorefrontConsignmentIntakesItemToJSON,
} from './ListStorefrontConsignmentIntakesItem.ts';

export interface CreateStorefrontConsignmentIntakeAcceptResponseData {
  intake: ListStorefrontConsignmentIntakesItem;
  consignorId: string;
  itemIds: Array<string>;
}

export function CreateStorefrontConsignmentIntakeAcceptResponseDataFromJSON(json: any): CreateStorefrontConsignmentIntakeAcceptResponseData {
  return CreateStorefrontConsignmentIntakeAcceptResponseDataFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentIntakeAcceptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeAcceptResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'intake': ListStorefrontConsignmentIntakesItemFromJSON(json['intake']),
    'consignorId': json['consignorId'],
    'itemIds': json['itemIds'],
  };
}

export function CreateStorefrontConsignmentIntakeAcceptResponseDataToJSON(value?: CreateStorefrontConsignmentIntakeAcceptResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'intake': ListStorefrontConsignmentIntakesItemToJSON(value.intake),
    'consignorId': value.consignorId,
    'itemIds': value.itemIds,
  };
}

