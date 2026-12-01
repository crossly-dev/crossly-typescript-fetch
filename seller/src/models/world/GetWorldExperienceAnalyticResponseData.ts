import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestFromJSONTyped,
  CreateListingTagRenameRequestToJSON,
} from '../listing/CreateListingTagRenameRequest.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItem,
  GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItemFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItemFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItemToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItem.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItem,
  GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItemFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItemFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItemToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItem.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf1BySourceItem,
  GetWorldExperienceAnalyticResponseDataOneOf1BySourceItemFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf1BySourceItemFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf1BySourceItemToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf1BySourceItem.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf1SessionLength,
  GetWorldExperienceAnalyticResponseDataOneOf1SessionLengthFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf1SessionLengthFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf1SessionLengthToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf1SessionLength.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf2Curve,
  GetWorldExperienceAnalyticResponseDataOneOf2CurveFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf2CurveFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf2CurveToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf2Curve.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf2Grid,
  GetWorldExperienceAnalyticResponseDataOneOf2GridFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf2GridFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf2GridToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf2Grid.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf3Ledger,
  GetWorldExperienceAnalyticResponseDataOneOf3LedgerFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf3LedgerFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf3LedgerToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf3Ledger.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf3Lifetime,
  GetWorldExperienceAnalyticResponseDataOneOf3LifetimeFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf3LifetimeFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf3LifetimeToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf3Lifetime.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf3Products,
  GetWorldExperienceAnalyticResponseDataOneOf3ProductsFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf3ProductsFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf3ProductsToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf3Products.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf4Funnels,
  GetWorldExperienceAnalyticResponseDataOneOf4FunnelsFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf4FunnelsFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf4FunnelsToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf4Funnels.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf5Currencies,
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf5Currencies.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf6ClientFps,
  GetWorldExperienceAnalyticResponseDataOneOf6ClientFpsFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf6ClientFpsFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf6ClientFpsToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf6ClientFps.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf6TopErrors,
  GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf6TopErrors.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf7Events,
  GetWorldExperienceAnalyticResponseDataOneOf7EventsFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf7EventsFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf7EventsToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf7Events.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf8Prices,
  GetWorldExperienceAnalyticResponseDataOneOf8PricesFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf8PricesFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf8PricesToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf8Prices.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf8Regions,
  GetWorldExperienceAnalyticResponseDataOneOf8RegionsFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf8RegionsFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf8RegionsToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf8Regions.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOfAlerts,
  GetWorldExperienceAnalyticResponseDataOneOfAlertsFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOfAlertsFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOfAlertsToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOfAlerts.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOfLive,
  GetWorldExperienceAnalyticResponseDataOneOfLiveFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOfLiveFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOfLiveToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOfLive.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOfPayout,
  GetWorldExperienceAnalyticResponseDataOneOfPayoutFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOfPayoutFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOfPayoutToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOfPayout.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOfRetention,
  GetWorldExperienceAnalyticResponseDataOneOfRetentionFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOfRetentionFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOfRetentionToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOfRetention.ts';

export interface GetWorldExperienceAnalyticResponseData {
  range: CreateListingTagRenameRequest;
  live?: GetWorldExperienceAnalyticResponseDataOneOfLive;
  totals?: any | null;
  retention?: GetWorldExperienceAnalyticResponseDataOneOfRetention;
  series?: any | null;
  payout?: GetWorldExperienceAnalyticResponseDataOneOfPayout;
  sampled?: boolean;
  sampledOutEvents?: number;
  alerts?: Array<GetWorldExperienceAnalyticResponseDataOneOfAlerts>;
  rawRange?: CreateListingTagRenameRequest;
  sessionLength?: Array<GetWorldExperienceAnalyticResponseDataOneOf1SessionLength>;
  byPlatform?: Array<GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItem>;
  bySource?: Array<GetWorldExperienceAnalyticResponseDataOneOf1BySourceItem>;
  byRegion?: Array<GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItem>;
  segment?: string;
  segments?: Array<string>;
  curve?: Array<GetWorldExperienceAnalyticResponseDataOneOf2Curve>;
  grid?: Array<GetWorldExperienceAnalyticResponseDataOneOf2Grid>;
  subscriptions?: { [key: string]: any; };
  products?: Array<GetWorldExperienceAnalyticResponseDataOneOf3Products>;
  lifetime?: GetWorldExperienceAnalyticResponseDataOneOf3Lifetime;
  ledger?: GetWorldExperienceAnalyticResponseDataOneOf3Ledger;
  currency?: string;
  funnels?: Array<GetWorldExperienceAnalyticResponseDataOneOf4Funnels>;
  currencies?: Array<GetWorldExperienceAnalyticResponseDataOneOf5Currencies>;
  topErrors?: Array<GetWorldExperienceAnalyticResponseDataOneOf6TopErrors>;
  clientFps?: Array<GetWorldExperienceAnalyticResponseDataOneOf6ClientFps>;
  limit?: number;
  events?: Array<GetWorldExperienceAnalyticResponseDataOneOf7Events>;
  prices?: GetWorldExperienceAnalyticResponseDataOneOf8Prices;
  regions?: Array<GetWorldExperienceAnalyticResponseDataOneOf8Regions>;
}

export function GetWorldExperienceAnalyticResponseDataFromJSON(json: any): GetWorldExperienceAnalyticResponseData {
  return GetWorldExperienceAnalyticResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'range': CreateListingTagRenameRequestFromJSON(json['range']),
    'live': !exists(json, 'live') ? undefined : GetWorldExperienceAnalyticResponseDataOneOfLiveFromJSON(json['live']),
    'totals': !exists(json, 'totals') ? undefined : json['totals'],
    'retention': !exists(json, 'retention') ? undefined : GetWorldExperienceAnalyticResponseDataOneOfRetentionFromJSON(json['retention']),
    'series': !exists(json, 'series') ? undefined : json['series'],
    'payout': !exists(json, 'payout') ? undefined : GetWorldExperienceAnalyticResponseDataOneOfPayoutFromJSON(json['payout']),
    'sampled': !exists(json, 'sampled') ? undefined : json['sampled'],
    'sampledOutEvents': !exists(json, 'sampledOutEvents') ? undefined : json['sampledOutEvents'],
    'alerts': !exists(json, 'alerts') ? undefined : ((json['alerts'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOfAlertsFromJSON)),
    'rawRange': !exists(json, 'rawRange') ? undefined : CreateListingTagRenameRequestFromJSON(json['rawRange']),
    'sessionLength': !exists(json, 'sessionLength') ? undefined : ((json['sessionLength'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf1SessionLengthFromJSON)),
    'byPlatform': !exists(json, 'byPlatform') ? undefined : ((json['byPlatform'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItemFromJSON)),
    'bySource': !exists(json, 'bySource') ? undefined : ((json['bySource'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf1BySourceItemFromJSON)),
    'byRegion': !exists(json, 'byRegion') ? undefined : ((json['byRegion'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItemFromJSON)),
    'segment': !exists(json, 'segment') ? undefined : json['segment'],
    'segments': !exists(json, 'segments') ? undefined : json['segments'],
    'curve': !exists(json, 'curve') ? undefined : ((json['curve'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf2CurveFromJSON)),
    'grid': !exists(json, 'grid') ? undefined : ((json['grid'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf2GridFromJSON)),
    'subscriptions': !exists(json, 'subscriptions') ? undefined : json['subscriptions'],
    'products': !exists(json, 'products') ? undefined : ((json['products'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf3ProductsFromJSON)),
    'lifetime': !exists(json, 'lifetime') ? undefined : GetWorldExperienceAnalyticResponseDataOneOf3LifetimeFromJSON(json['lifetime']),
    'ledger': !exists(json, 'ledger') ? undefined : GetWorldExperienceAnalyticResponseDataOneOf3LedgerFromJSON(json['ledger']),
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'funnels': !exists(json, 'funnels') ? undefined : ((json['funnels'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf4FunnelsFromJSON)),
    'currencies': !exists(json, 'currencies') ? undefined : ((json['currencies'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesFromJSON)),
    'topErrors': !exists(json, 'topErrors') ? undefined : ((json['topErrors'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsFromJSON)),
    'clientFps': !exists(json, 'clientFps') ? undefined : ((json['clientFps'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf6ClientFpsFromJSON)),
    'limit': !exists(json, 'limit') ? undefined : json['limit'],
    'events': !exists(json, 'events') ? undefined : ((json['events'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf7EventsFromJSON)),
    'prices': !exists(json, 'prices') ? undefined : GetWorldExperienceAnalyticResponseDataOneOf8PricesFromJSON(json['prices']),
    'regions': !exists(json, 'regions') ? undefined : ((json['regions'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf8RegionsFromJSON)),
  };
}

export function GetWorldExperienceAnalyticResponseDataToJSON(value?: GetWorldExperienceAnalyticResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'range': CreateListingTagRenameRequestToJSON(value.range),
    'live': GetWorldExperienceAnalyticResponseDataOneOfLiveToJSON(value.live),
    'totals': value.totals,
    'retention': GetWorldExperienceAnalyticResponseDataOneOfRetentionToJSON(value.retention),
    'series': value.series,
    'payout': GetWorldExperienceAnalyticResponseDataOneOfPayoutToJSON(value.payout),
    'sampled': value.sampled,
    'sampledOutEvents': value.sampledOutEvents,
    'alerts': value.alerts === undefined ? undefined : ((value.alerts as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOfAlertsToJSON)),
    'rawRange': CreateListingTagRenameRequestToJSON(value.rawRange),
    'sessionLength': value.sessionLength === undefined ? undefined : ((value.sessionLength as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf1SessionLengthToJSON)),
    'byPlatform': value.byPlatform === undefined ? undefined : ((value.byPlatform as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItemToJSON)),
    'bySource': value.bySource === undefined ? undefined : ((value.bySource as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf1BySourceItemToJSON)),
    'byRegion': value.byRegion === undefined ? undefined : ((value.byRegion as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItemToJSON)),
    'segment': value.segment,
    'segments': value.segments,
    'curve': value.curve === undefined ? undefined : ((value.curve as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf2CurveToJSON)),
    'grid': value.grid === undefined ? undefined : ((value.grid as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf2GridToJSON)),
    'subscriptions': value.subscriptions,
    'products': value.products === undefined ? undefined : ((value.products as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf3ProductsToJSON)),
    'lifetime': GetWorldExperienceAnalyticResponseDataOneOf3LifetimeToJSON(value.lifetime),
    'ledger': GetWorldExperienceAnalyticResponseDataOneOf3LedgerToJSON(value.ledger),
    'currency': value.currency,
    'funnels': value.funnels === undefined ? undefined : ((value.funnels as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf4FunnelsToJSON)),
    'currencies': value.currencies === undefined ? undefined : ((value.currencies as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesToJSON)),
    'topErrors': value.topErrors === undefined ? undefined : ((value.topErrors as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsToJSON)),
    'clientFps': value.clientFps === undefined ? undefined : ((value.clientFps as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf6ClientFpsToJSON)),
    'limit': value.limit,
    'events': value.events === undefined ? undefined : ((value.events as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf7EventsToJSON)),
    'prices': GetWorldExperienceAnalyticResponseDataOneOf8PricesToJSON(value.prices),
    'regions': value.regions === undefined ? undefined : ((value.regions as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf8RegionsToJSON)),
  };
}

