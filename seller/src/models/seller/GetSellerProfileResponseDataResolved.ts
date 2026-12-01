import { exists, mapValues } from '../../runtime.ts';
import {
  GetSellerProfileResponseDataResolvedDocument,
  GetSellerProfileResponseDataResolvedDocumentFromJSON,
  GetSellerProfileResponseDataResolvedDocumentFromJSONTyped,
  GetSellerProfileResponseDataResolvedDocumentToJSON,
} from './GetSellerProfileResponseDataResolvedDocument.ts';
import {
  GetSellerProfileResponseDataResolvedMilestones,
  GetSellerProfileResponseDataResolvedMilestonesFromJSON,
  GetSellerProfileResponseDataResolvedMilestonesFromJSONTyped,
  GetSellerProfileResponseDataResolvedMilestonesToJSON,
} from './GetSellerProfileResponseDataResolvedMilestones.ts';
import {
  GetSellerProfileResponseDataResolvedPerson,
  GetSellerProfileResponseDataResolvedPersonFromJSON,
  GetSellerProfileResponseDataResolvedPersonFromJSONTyped,
  GetSellerProfileResponseDataResolvedPersonToJSON,
} from './GetSellerProfileResponseDataResolvedPerson.ts';
import {
  GetSellerProfileResponseDataResolvedPlatforms,
  GetSellerProfileResponseDataResolvedPlatformsFromJSON,
  GetSellerProfileResponseDataResolvedPlatformsFromJSONTyped,
  GetSellerProfileResponseDataResolvedPlatformsToJSON,
} from './GetSellerProfileResponseDataResolvedPlatforms.ts';
import {
  GetSellerProfileResponseDataResolvedStores,
  GetSellerProfileResponseDataResolvedStoresFromJSON,
  GetSellerProfileResponseDataResolvedStoresFromJSONTyped,
  GetSellerProfileResponseDataResolvedStoresToJSON,
} from './GetSellerProfileResponseDataResolvedStores.ts';
import {
  GetSellerProfileResponseDataResolvedVault,
  GetSellerProfileResponseDataResolvedVaultFromJSON,
  GetSellerProfileResponseDataResolvedVaultFromJSONTyped,
  GetSellerProfileResponseDataResolvedVaultToJSON,
} from './GetSellerProfileResponseDataResolvedVault.ts';
import {
  PageUrlImageUrl,
  PageUrlImageUrlFromJSON,
  PageUrlImageUrlFromJSONTyped,
  PageUrlImageUrlToJSON,
} from '../common/PageUrlImageUrl.ts';

export interface GetSellerProfileResponseDataResolved {
  document: GetSellerProfileResponseDataResolvedDocument;
  person: GetSellerProfileResponseDataResolvedPerson;
  /**
   * statRefId (key|timeframe|display|basis) → value.
   */
  stats: { [key: string]: any; };
  platforms: Array<GetSellerProfileResponseDataResolvedPlatforms>;
  stores: Array<GetSellerProfileResponseDataResolvedStores>;
  milestones: Array<GetSellerProfileResponseDataResolvedMilestones>;
  vault?: GetSellerProfileResponseDataResolvedVault | null;
  /**
   * section id → cards.
   */
  listings: { [key: string]: any; };
  /**
   * section id → sold comps.
   */
  recentSales: { [key: string]: any; };
  share: PageUrlImageUrl;
  /**
   * True in the editor canvas (owner view).
   */
  preview: boolean;
}

export function GetSellerProfileResponseDataResolvedFromJSON(json: any): GetSellerProfileResponseDataResolved {
  return GetSellerProfileResponseDataResolvedFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataResolvedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolved {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'document': GetSellerProfileResponseDataResolvedDocumentFromJSON(json['document']),
    'person': GetSellerProfileResponseDataResolvedPersonFromJSON(json['person']),
    'stats': json['stats'],
    'platforms': ((json['platforms'] as Array<any>).map(GetSellerProfileResponseDataResolvedPlatformsFromJSON)),
    'stores': ((json['stores'] as Array<any>).map(GetSellerProfileResponseDataResolvedStoresFromJSON)),
    'milestones': ((json['milestones'] as Array<any>).map(GetSellerProfileResponseDataResolvedMilestonesFromJSON)),
    'vault': !exists(json, 'vault') ? undefined : GetSellerProfileResponseDataResolvedVaultFromJSON(json['vault']),
    'listings': json['listings'],
    'recentSales': json['recentSales'],
    'share': PageUrlImageUrlFromJSON(json['share']),
    'preview': json['preview'],
  };
}

export function GetSellerProfileResponseDataResolvedToJSON(value?: GetSellerProfileResponseDataResolved | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'document': GetSellerProfileResponseDataResolvedDocumentToJSON(value.document),
    'person': GetSellerProfileResponseDataResolvedPersonToJSON(value.person),
    'stats': value.stats,
    'platforms': ((value.platforms as Array<any>).map(GetSellerProfileResponseDataResolvedPlatformsToJSON)),
    'stores': ((value.stores as Array<any>).map(GetSellerProfileResponseDataResolvedStoresToJSON)),
    'milestones': ((value.milestones as Array<any>).map(GetSellerProfileResponseDataResolvedMilestonesToJSON)),
    'vault': GetSellerProfileResponseDataResolvedVaultToJSON(value.vault),
    'listings': value.listings,
    'recentSales': value.recentSales,
    'share': PageUrlImageUrlToJSON(value.share),
    'preview': value.preview,
  };
}

