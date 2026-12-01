import { exists, mapValues } from '../../runtime.ts';
import {
  ListLoyaltyAirdropsItem,
  ListLoyaltyAirdropsItemFromJSON,
  ListLoyaltyAirdropsItemFromJSONTyped,
  ListLoyaltyAirdropsItemToJSON,
} from '../loyalty/ListLoyaltyAirdropsItem.ts';

export interface LoyaltyAirdropResponse {
  data: ListLoyaltyAirdropsItem;
}

export function LoyaltyAirdropResponseFromJSON(json: any): LoyaltyAirdropResponse {
  return LoyaltyAirdropResponseFromJSONTyped(json, false);
}

export function LoyaltyAirdropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): LoyaltyAirdropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListLoyaltyAirdropsItemFromJSON(json['data']),
  };
}

export function LoyaltyAirdropResponseToJSON(value?: LoyaltyAirdropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListLoyaltyAirdropsItemToJSON(value.data),
  };
}

