import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontSitePreviewResponseDataPage,
  CreateStorefrontSitePreviewResponseDataPageFromJSON,
  CreateStorefrontSitePreviewResponseDataPageFromJSONTyped,
  CreateStorefrontSitePreviewResponseDataPageToJSON,
} from './CreateStorefrontSitePreviewResponseDataPage.ts';
import {
  CreateStorefrontSitePreviewResponseDataStore,
  CreateStorefrontSitePreviewResponseDataStoreFromJSON,
  CreateStorefrontSitePreviewResponseDataStoreFromJSONTyped,
  CreateStorefrontSitePreviewResponseDataStoreToJSON,
} from './CreateStorefrontSitePreviewResponseDataStore.ts';
import {
  CreateStorefrontSitePreviewResponseDataTrade,
  CreateStorefrontSitePreviewResponseDataTradeFromJSON,
  CreateStorefrontSitePreviewResponseDataTradeFromJSONTyped,
  CreateStorefrontSitePreviewResponseDataTradeToJSON,
} from './CreateStorefrontSitePreviewResponseDataTrade.ts';
import {
  StorefrontResponse3DataDraft,
  StorefrontResponse3DataDraftFromJSON,
  StorefrontResponse3DataDraftFromJSONTyped,
  StorefrontResponse3DataDraftToJSON,
} from '../common/StorefrontResponse3DataDraft.ts';

export interface CreateStorefrontSitePreviewResponseData {
  store: CreateStorefrontSitePreviewResponseDataStore;
  design: StorefrontResponse3DataDraft;
  page: CreateStorefrontSitePreviewResponseDataPage;
  /**
   * section id → its resolved listings (product_rail, product_grid, featured_product).
   */
  listings: { [key: string]: any; };
  /**
   * section id → extra data (reviews, events, lookbooks, category tiles).
   */
  extras: { [key: string]: any; };
  /**
   * Draft preview (editor) vs the live site.
   */
  preview: boolean;
  trade?: CreateStorefrontSitePreviewResponseDataTrade | null;
}

export function CreateStorefrontSitePreviewResponseDataFromJSON(json: any): CreateStorefrontSitePreviewResponseData {
  return CreateStorefrontSitePreviewResponseDataFromJSONTyped(json, false);
}

export function CreateStorefrontSitePreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'store': CreateStorefrontSitePreviewResponseDataStoreFromJSON(json['store']),
    'design': StorefrontResponse3DataDraftFromJSON(json['design']),
    'page': CreateStorefrontSitePreviewResponseDataPageFromJSON(json['page']),
    'listings': json['listings'],
    'extras': json['extras'],
    'preview': json['preview'],
    'trade': !exists(json, 'trade') ? undefined : CreateStorefrontSitePreviewResponseDataTradeFromJSON(json['trade']),
  };
}

export function CreateStorefrontSitePreviewResponseDataToJSON(value?: CreateStorefrontSitePreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'store': CreateStorefrontSitePreviewResponseDataStoreToJSON(value.store),
    'design': StorefrontResponse3DataDraftToJSON(value.design),
    'page': CreateStorefrontSitePreviewResponseDataPageToJSON(value.page),
    'listings': value.listings,
    'extras': value.extras,
    'preview': value.preview,
    'trade': CreateStorefrontSitePreviewResponseDataTradeToJSON(value.trade),
  };
}

