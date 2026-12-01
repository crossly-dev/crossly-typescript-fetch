import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLoyaltyClubRequestTiers {
  name: string;
  minSpendCents: number;
  discountBps: number;
  id?: string | null;
  perks?: string | null;
}

export function UpdateLoyaltyClubRequestTiersFromJSON(json: any): UpdateLoyaltyClubRequestTiers {
  return UpdateLoyaltyClubRequestTiersFromJSONTyped(json, false);
}

export function UpdateLoyaltyClubRequestTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyClubRequestTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'minSpendCents': json['minSpendCents'],
    'discountBps': json['discountBps'],
    'id': !exists(json, 'id') ? undefined : json['id'],
    'perks': !exists(json, 'perks') ? undefined : json['perks'],
  };
}

export function UpdateLoyaltyClubRequestTiersToJSON(value?: UpdateLoyaltyClubRequestTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'minSpendCents': value.minSpendCents,
    'discountBps': value.discountBps,
    'id': value.id,
    'perks': value.perks,
  };
}

