import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareResponseVenue,
  GetBuyerVaultMarketShareResponseVenueFromJSON,
  GetBuyerVaultMarketShareResponseVenueFromJSONTyped,
  GetBuyerVaultMarketShareResponseVenueToJSON,
} from './GetBuyerVaultMarketShareResponseVenue.ts';
import {
  GetBuyerVaultMarketShareSeryResponseBuyouts,
  GetBuyerVaultMarketShareSeryResponseBuyoutsFromJSON,
  GetBuyerVaultMarketShareSeryResponseBuyoutsFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseBuyoutsToJSON,
} from './GetBuyerVaultMarketShareSeryResponseBuyouts.ts';
import {
  GetBuyerVaultMarketShareSeryResponseDepth,
  GetBuyerVaultMarketShareSeryResponseDepthFromJSON,
  GetBuyerVaultMarketShareSeryResponseDepthFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseDepthToJSON,
} from './GetBuyerVaultMarketShareSeryResponseDepth.ts';
import {
  GetBuyerVaultMarketShareSeryResponseDrop,
  GetBuyerVaultMarketShareSeryResponseDropFromJSON,
  GetBuyerVaultMarketShareSeryResponseDropFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseDropToJSON,
} from './GetBuyerVaultMarketShareSeryResponseDrop.ts';
import {
  GetBuyerVaultMarketShareSeryResponseHolders,
  GetBuyerVaultMarketShareSeryResponseHoldersFromJSON,
  GetBuyerVaultMarketShareSeryResponseHoldersFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseHoldersToJSON,
} from './GetBuyerVaultMarketShareSeryResponseHolders.ts';
import {
  GetBuyerVaultMarketShareSeryResponseMarket,
  GetBuyerVaultMarketShareSeryResponseMarketFromJSON,
  GetBuyerVaultMarketShareSeryResponseMarketFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseMarketToJSON,
} from './GetBuyerVaultMarketShareSeryResponseMarket.ts';
import {
  GetBuyerVaultMarketShareSeryResponseMy,
  GetBuyerVaultMarketShareSeryResponseMyFromJSON,
  GetBuyerVaultMarketShareSeryResponseMyFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseMyToJSON,
} from './GetBuyerVaultMarketShareSeryResponseMy.ts';
import {
  GetBuyerVaultMarketShareSeryResponsePerks,
  GetBuyerVaultMarketShareSeryResponsePerksFromJSON,
  GetBuyerVaultMarketShareSeryResponsePerksFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponsePerksToJSON,
} from './GetBuyerVaultMarketShareSeryResponsePerks.ts';
import {
  GetBuyerVaultMarketShareSeryResponseTape,
  GetBuyerVaultMarketShareSeryResponseTapeFromJSON,
  GetBuyerVaultMarketShareSeryResponseTapeFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseTapeToJSON,
} from './GetBuyerVaultMarketShareSeryResponseTape.ts';
import {
  GetBuyerVaultMarketShareSeryResponseUpdates,
  GetBuyerVaultMarketShareSeryResponseUpdatesFromJSON,
  GetBuyerVaultMarketShareSeryResponseUpdatesFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseUpdatesToJSON,
} from './GetBuyerVaultMarketShareSeryResponseUpdates.ts';
import {
  ListBuyerVaultMarketShareSeriesItem,
  ListBuyerVaultMarketShareSeriesItemFromJSON,
  ListBuyerVaultMarketShareSeriesItemFromJSONTyped,
  ListBuyerVaultMarketShareSeriesItemToJSON,
} from './ListBuyerVaultMarketShareSeriesItem.ts';

export interface GetBuyerVaultMarketShareSeryResponse {
  series: ListBuyerVaultMarketShareSeriesItem;
  depth: GetBuyerVaultMarketShareSeryResponseDepth;
  tape: Array<GetBuyerVaultMarketShareSeryResponseTape>;
  holders: GetBuyerVaultMarketShareSeryResponseHolders;
  buyouts: Array<GetBuyerVaultMarketShareSeryResponseBuyouts>;
  my?: GetBuyerVaultMarketShareSeryResponseMy | null;
  drop: GetBuyerVaultMarketShareSeryResponseDrop;
  market: GetBuyerVaultMarketShareSeryResponseMarket;
  perks: GetBuyerVaultMarketShareSeryResponsePerks;
  updates: Array<GetBuyerVaultMarketShareSeryResponseUpdates>;
  venue: GetBuyerVaultMarketShareResponseVenue;
  note: string;
}

export function GetBuyerVaultMarketShareSeryResponseFromJSON(json: any): GetBuyerVaultMarketShareSeryResponse {
  return GetBuyerVaultMarketShareSeryResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'series': ListBuyerVaultMarketShareSeriesItemFromJSON(json['series']),
    'depth': GetBuyerVaultMarketShareSeryResponseDepthFromJSON(json['depth']),
    'tape': ((json['tape'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseTapeFromJSON)),
    'holders': GetBuyerVaultMarketShareSeryResponseHoldersFromJSON(json['holders']),
    'buyouts': ((json['buyouts'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseBuyoutsFromJSON)),
    'my': !exists(json, 'my') ? undefined : GetBuyerVaultMarketShareSeryResponseMyFromJSON(json['my']),
    'drop': GetBuyerVaultMarketShareSeryResponseDropFromJSON(json['drop']),
    'market': GetBuyerVaultMarketShareSeryResponseMarketFromJSON(json['market']),
    'perks': GetBuyerVaultMarketShareSeryResponsePerksFromJSON(json['perks']),
    'updates': ((json['updates'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseUpdatesFromJSON)),
    'venue': GetBuyerVaultMarketShareResponseVenueFromJSON(json['venue']),
    'note': json['note'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseToJSON(value?: GetBuyerVaultMarketShareSeryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'series': ListBuyerVaultMarketShareSeriesItemToJSON(value.series),
    'depth': GetBuyerVaultMarketShareSeryResponseDepthToJSON(value.depth),
    'tape': ((value.tape as Array<any>).map(GetBuyerVaultMarketShareSeryResponseTapeToJSON)),
    'holders': GetBuyerVaultMarketShareSeryResponseHoldersToJSON(value.holders),
    'buyouts': ((value.buyouts as Array<any>).map(GetBuyerVaultMarketShareSeryResponseBuyoutsToJSON)),
    'my': GetBuyerVaultMarketShareSeryResponseMyToJSON(value.my),
    'drop': GetBuyerVaultMarketShareSeryResponseDropToJSON(value.drop),
    'market': GetBuyerVaultMarketShareSeryResponseMarketToJSON(value.market),
    'perks': GetBuyerVaultMarketShareSeryResponsePerksToJSON(value.perks),
    'updates': ((value.updates as Array<any>).map(GetBuyerVaultMarketShareSeryResponseUpdatesToJSON)),
    'venue': GetBuyerVaultMarketShareResponseVenueToJSON(value.venue),
    'note': value.note,
  };
}

