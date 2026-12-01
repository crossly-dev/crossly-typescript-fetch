import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetResponseDataPlotsForSale,
  GetSpatialStreetResponseDataPlotsForSaleFromJSON,
  GetSpatialStreetResponseDataPlotsForSaleFromJSONTyped,
  GetSpatialStreetResponseDataPlotsForSaleToJSON,
} from './GetSpatialStreetResponseDataPlotsForSale.ts';
import {
  GetSpatialStreetResponseDataPlotsLease,
  GetSpatialStreetResponseDataPlotsLeaseFromJSON,
  GetSpatialStreetResponseDataPlotsLeaseFromJSONTyped,
  GetSpatialStreetResponseDataPlotsLeaseToJSON,
} from './GetSpatialStreetResponseDataPlotsLease.ts';
import {
  GetSpatialStreetResponseDataPlotsLife,
  GetSpatialStreetResponseDataPlotsLifeFromJSON,
  GetSpatialStreetResponseDataPlotsLifeFromJSONTyped,
  GetSpatialStreetResponseDataPlotsLifeToJSON,
} from './GetSpatialStreetResponseDataPlotsLife.ts';
import {
  GetSpatialStreetResponseDataPlotsShop,
  GetSpatialStreetResponseDataPlotsShopFromJSON,
  GetSpatialStreetResponseDataPlotsShopFromJSONTyped,
  GetSpatialStreetResponseDataPlotsShopToJSON,
} from './GetSpatialStreetResponseDataPlotsShop.ts';
import {
  GetSpatialStreetResponseDataPlotsSponsored,
  GetSpatialStreetResponseDataPlotsSponsoredFromJSON,
  GetSpatialStreetResponseDataPlotsSponsoredFromJSONTyped,
  GetSpatialStreetResponseDataPlotsSponsoredToJSON,
} from './GetSpatialStreetResponseDataPlotsSponsored.ts';

export interface GetSpatialStreetResponseDataPlots {
  index: number;
  number: number;
  address: string;
  label: string;
  /**
   * Newcomer plot: occupiable, never sold or leased.
   */
  reserved: boolean;
  shop?: GetSpatialStreetResponseDataPlotsShop | null;
  /**
   * Occupied by a shop that is not public right now.
   */
  shuttered: boolean;
  /**
   * Somebody holds the deed (property.ts).
   */
  owned: boolean;
  lease?: GetSpatialStreetResponseDataPlotsLease | null;
  /**
   * Crossly's price for a vacant, unowned, buyable plot on a platform street.
   */
  priceCents?: number | null;
  forSale?: GetSpatialStreetResponseDataPlotsForSale | null;
  sponsored?: GetSpatialStreetResponseDataPlotsSponsored | null;
  life?: GetSpatialStreetResponseDataPlotsLife | null;
}

export function GetSpatialStreetResponseDataPlotsFromJSON(json: any): GetSpatialStreetResponseDataPlots {
  return GetSpatialStreetResponseDataPlotsFromJSONTyped(json, false);
}

export function GetSpatialStreetResponseDataPlotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataPlots {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'number': json['number'],
    'address': json['address'],
    'label': json['label'],
    'reserved': json['reserved'],
    'shop': !exists(json, 'shop') ? undefined : GetSpatialStreetResponseDataPlotsShopFromJSON(json['shop']),
    'shuttered': json['shuttered'],
    'owned': json['owned'],
    'lease': !exists(json, 'lease') ? undefined : GetSpatialStreetResponseDataPlotsLeaseFromJSON(json['lease']),
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'forSale': !exists(json, 'forSale') ? undefined : GetSpatialStreetResponseDataPlotsForSaleFromJSON(json['forSale']),
    'sponsored': !exists(json, 'sponsored') ? undefined : GetSpatialStreetResponseDataPlotsSponsoredFromJSON(json['sponsored']),
    'life': !exists(json, 'life') ? undefined : GetSpatialStreetResponseDataPlotsLifeFromJSON(json['life']),
  };
}

export function GetSpatialStreetResponseDataPlotsToJSON(value?: GetSpatialStreetResponseDataPlots | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'number': value.number,
    'address': value.address,
    'label': value.label,
    'reserved': value.reserved,
    'shop': GetSpatialStreetResponseDataPlotsShopToJSON(value.shop),
    'shuttered': value.shuttered,
    'owned': value.owned,
    'lease': GetSpatialStreetResponseDataPlotsLeaseToJSON(value.lease),
    'priceCents': value.priceCents,
    'forSale': GetSpatialStreetResponseDataPlotsForSaleToJSON(value.forSale),
    'sponsored': GetSpatialStreetResponseDataPlotsSponsoredToJSON(value.sponsored),
    'life': GetSpatialStreetResponseDataPlotsLifeToJSON(value.life),
  };
}

