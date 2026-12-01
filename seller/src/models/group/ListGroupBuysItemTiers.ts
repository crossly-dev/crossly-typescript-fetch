import { exists, mapValues } from '../../runtime.ts';
export interface ListGroupBuysItemTiers {
  minBuyers: number;
  priceCents: number;
}

export function ListGroupBuysItemTiersFromJSON(json: any): ListGroupBuysItemTiers {
  return ListGroupBuysItemTiersFromJSONTyped(json, false);
}

export function ListGroupBuysItemTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGroupBuysItemTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minBuyers': json['minBuyers'],
    'priceCents': json['priceCents'],
  };
}

export function ListGroupBuysItemTiersToJSON(value?: ListGroupBuysItemTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minBuyers': value.minBuyers,
    'priceCents': value.priceCents,
  };
}

