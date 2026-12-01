import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerTryOnsItem,
  ListBuyerTryOnsItemFromJSON,
  ListBuyerTryOnsItemFromJSONTyped,
  ListBuyerTryOnsItemToJSON,
} from '../common/ListBuyerTryOnsItem.ts';

export interface CreateBuyerListingTryOnResponse {
  data: ListBuyerTryOnsItem;
}

export function CreateBuyerListingTryOnResponseFromJSON(json: any): CreateBuyerListingTryOnResponse {
  return CreateBuyerListingTryOnResponseFromJSONTyped(json, false);
}

export function CreateBuyerListingTryOnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerListingTryOnResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListBuyerTryOnsItemFromJSON(json['data']),
  };
}

export function CreateBuyerListingTryOnResponseToJSON(value?: CreateBuyerListingTryOnResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListBuyerTryOnsItemToJSON(value.data),
  };
}

