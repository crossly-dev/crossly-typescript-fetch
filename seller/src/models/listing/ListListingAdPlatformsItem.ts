import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketplaceAdCampaignResponseDataVerbs,
  GetMarketplaceAdCampaignResponseDataVerbsFromJSON,
  GetMarketplaceAdCampaignResponseDataVerbsFromJSONTyped,
  GetMarketplaceAdCampaignResponseDataVerbsToJSON,
} from '../marketplace/GetMarketplaceAdCampaignResponseDataVerbs.ts';
import {
  ListListingAdPlatformsItemPrograms,
  ListListingAdPlatformsItemProgramsFromJSON,
  ListListingAdPlatformsItemProgramsFromJSONTyped,
  ListListingAdPlatformsItemProgramsToJSON,
} from './ListListingAdPlatformsItemPrograms.ts';

export interface ListListingAdPlatformsItem {
  platform: string;
  connected: boolean;
  supported: boolean;
  /**
   * `native` = Crossly's own engine (/api/sponsored-ads), never the dispatcher.
   */
  track: ListListingAdPlatformsItemTrackEnum;
  programs: Array<ListListingAdPlatformsItemPrograms>;
  verbs: GetMarketplaceAdCampaignResponseDataVerbs;
  /**
   * Where the seller manages it on the marketplace itself, shown beside "coming soon".
   */
  uxPath?: string | null;
  note?: string | null;
}

export enum ListListingAdPlatformsItemTrackEnum {
  Api = 'api',
  Cookie = 'cookie',
  Native = 'native'
}

export function ListListingAdPlatformsItemFromJSON(json: any): ListListingAdPlatformsItem {
  return ListListingAdPlatformsItemFromJSONTyped(json, false);
}

export function ListListingAdPlatformsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingAdPlatformsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'connected': json['connected'],
    'supported': json['supported'],
    'track': json['track'],
    'programs': ((json['programs'] as Array<any>).map(ListListingAdPlatformsItemProgramsFromJSON)),
    'verbs': GetMarketplaceAdCampaignResponseDataVerbsFromJSON(json['verbs']),
    'uxPath': !exists(json, 'uxPath') ? undefined : json['uxPath'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function ListListingAdPlatformsItemToJSON(value?: ListListingAdPlatformsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'connected': value.connected,
    'supported': value.supported,
    'track': value.track,
    'programs': ((value.programs as Array<any>).map(ListListingAdPlatformsItemProgramsToJSON)),
    'verbs': GetMarketplaceAdCampaignResponseDataVerbsToJSON(value.verbs),
    'uxPath': value.uxPath,
    'note': value.note,
  };
}

