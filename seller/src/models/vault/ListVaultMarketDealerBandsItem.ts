import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketDealerBandsItem {
  id: string;
  bookKey: string;
  bandBps: number;
  units: number;
  maxPriceCents: number;
  funding: string;
  orderId?: string | null;
  active: boolean;
  state: string;
  stateReason?: string | null;
  checkedAt?: string | null;
}

export function ListVaultMarketDealerBandsItemFromJSON(json: any): ListVaultMarketDealerBandsItem {
  return ListVaultMarketDealerBandsItemFromJSONTyped(json, false);
}

export function ListVaultMarketDealerBandsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerBandsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'bandBps': json['bandBps'],
    'units': json['units'],
    'maxPriceCents': json['maxPriceCents'],
    'funding': json['funding'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'active': json['active'],
    'state': json['state'],
    'stateReason': !exists(json, 'stateReason') ? undefined : json['stateReason'],
    'checkedAt': !exists(json, 'checkedAt') ? undefined : json['checkedAt'],
  };
}

export function ListVaultMarketDealerBandsItemToJSON(value?: ListVaultMarketDealerBandsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'bandBps': value.bandBps,
    'units': value.units,
    'maxPriceCents': value.maxPriceCents,
    'funding': value.funding,
    'orderId': value.orderId,
    'active': value.active,
    'state': value.state,
    'stateReason': value.stateReason,
    'checkedAt': value.checkedAt,
  };
}

