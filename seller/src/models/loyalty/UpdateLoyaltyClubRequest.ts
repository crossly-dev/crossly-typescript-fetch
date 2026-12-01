import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateLoyaltyClubRequestTiers,
  UpdateLoyaltyClubRequestTiersFromJSON,
  UpdateLoyaltyClubRequestTiersFromJSONTyped,
  UpdateLoyaltyClubRequestTiersToJSON,
} from './UpdateLoyaltyClubRequestTiers.ts';

export interface UpdateLoyaltyClubRequest {
  name: string;
  tiers: Array<UpdateLoyaltyClubRequestTiers>;
  description?: string | null;
  active?: boolean;
}

export function UpdateLoyaltyClubRequestFromJSON(json: any): UpdateLoyaltyClubRequest {
  return UpdateLoyaltyClubRequestFromJSONTyped(json, false);
}

export function UpdateLoyaltyClubRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyClubRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'tiers': ((json['tiers'] as Array<any>).map(UpdateLoyaltyClubRequestTiersFromJSON)),
    'description': !exists(json, 'description') ? undefined : json['description'],
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function UpdateLoyaltyClubRequestToJSON(value?: UpdateLoyaltyClubRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'tiers': ((value.tiers as Array<any>).map(UpdateLoyaltyClubRequestTiersToJSON)),
    'description': value.description,
    'active': value.active,
  };
}

