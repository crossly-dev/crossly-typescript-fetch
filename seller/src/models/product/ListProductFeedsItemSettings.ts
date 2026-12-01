import { exists, mapValues } from '../../runtime.ts';
import {
  ListProductFeedsItemSettingsImages,
  ListProductFeedsItemSettingsImagesFromJSON,
  ListProductFeedsItemSettingsImagesFromJSONTyped,
  ListProductFeedsItemSettingsImagesToJSON,
} from './ListProductFeedsItemSettingsImages.ts';
import {
  ListProductFeedsItemSettingsRefresh,
  ListProductFeedsItemSettingsRefreshFromJSON,
  ListProductFeedsItemSettingsRefreshFromJSONTyped,
  ListProductFeedsItemSettingsRefreshToJSON,
} from './ListProductFeedsItemSettingsRefresh.ts';
import {
  ListProductFeedsItemSettingsShipping,
  ListProductFeedsItemSettingsShippingFromJSON,
  ListProductFeedsItemSettingsShippingFromJSONTyped,
  ListProductFeedsItemSettingsShippingToJSON,
} from './ListProductFeedsItemSettingsShipping.ts';
import {
  ListProductFeedsItemSettingsUtm,
  ListProductFeedsItemSettingsUtmFromJSON,
  ListProductFeedsItemSettingsUtmFromJSONTyped,
  ListProductFeedsItemSettingsUtmToJSON,
} from './ListProductFeedsItemSettingsUtm.ts';

export interface ListProductFeedsItemSettings {
  /**
   * Brand to send when a listing has none. Google and Meta both want a brand;
   * a shop's own goods are legitimately branded with the shop name.
   */
  fallbackBrand?: string | null;
  /**
   * Prefix added to every item id, so two feeds into one catalogue cannot collide.
   */
  idPrefix?: string | null;
  /**
   * Per output column: where its value comes from (absent column = Crossly's own mapping).
   */
  fieldMap?: { [key: string]: any; } | null;
  /**
   * Google product category id sent when none can be derived from the listing's category.
   */
  defaultGoogleCategory?: string | null;
  /**
   * Generic CSV / JSON / RSS feeds: which columns, in order (absent = all).
   */
  columns?: Array<string> | null;
  /**
   * ISO 4217 currency the prices are sent in (converted at the daily rate). Absent = USD, no conversion.
   */
  currency?: string | null;
  /**
   * ISO 3166-1 alpha-2 country the feed targets (shipping rows default to it).
   */
  targetCountry?: string | null;
  /**
   * BCP 47 language of the content ("en", "en-GB"); generic RSS/Atom/JSON carry it.
   */
  language?: string | null;
  /**
   * Flat shipping rates to state per item.
   */
  shipping?: Array<ListProductFeedsItemSettingsShipping> | null;
  images?: ListProductFeedsItemSettingsImages | null;
  utm?: ListProductFeedsItemSettingsUtm | null;
  refresh?: ListProductFeedsItemSettingsRefresh | null;
  /**
   * Rotation grace: how long the old URL keeps answering after a rotation, in hours (0 = dead at once).
   */
  rotationGraceHours?: number | null;
}

export function ListProductFeedsItemSettingsFromJSON(json: any): ListProductFeedsItemSettings {
  return ListProductFeedsItemSettingsFromJSONTyped(json, false);
}

export function ListProductFeedsItemSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fallbackBrand': !exists(json, 'fallbackBrand') ? undefined : json['fallbackBrand'],
    'idPrefix': !exists(json, 'idPrefix') ? undefined : json['idPrefix'],
    'fieldMap': !exists(json, 'fieldMap') ? undefined : json['fieldMap'],
    'defaultGoogleCategory': !exists(json, 'defaultGoogleCategory') ? undefined : json['defaultGoogleCategory'],
    'columns': !exists(json, 'columns') ? undefined : json['columns'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'targetCountry': !exists(json, 'targetCountry') ? undefined : json['targetCountry'],
    'language': !exists(json, 'language') ? undefined : json['language'],
    'shipping': !exists(json, 'shipping') ? undefined : (json['shipping'] === null ? null : (json['shipping'] as Array<any>).map(ListProductFeedsItemSettingsShippingFromJSON)),
    'images': !exists(json, 'images') ? undefined : ListProductFeedsItemSettingsImagesFromJSON(json['images']),
    'utm': !exists(json, 'utm') ? undefined : ListProductFeedsItemSettingsUtmFromJSON(json['utm']),
    'refresh': !exists(json, 'refresh') ? undefined : ListProductFeedsItemSettingsRefreshFromJSON(json['refresh']),
    'rotationGraceHours': !exists(json, 'rotationGraceHours') ? undefined : json['rotationGraceHours'],
  };
}

export function ListProductFeedsItemSettingsToJSON(value?: ListProductFeedsItemSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fallbackBrand': value.fallbackBrand,
    'idPrefix': value.idPrefix,
    'fieldMap': value.fieldMap,
    'defaultGoogleCategory': value.defaultGoogleCategory,
    'columns': value.columns,
    'currency': value.currency,
    'targetCountry': value.targetCountry,
    'language': value.language,
    'shipping': value.shipping === undefined ? undefined : (value.shipping === null ? null : (value.shipping as Array<any>).map(ListProductFeedsItemSettingsShippingToJSON)),
    'images': ListProductFeedsItemSettingsImagesToJSON(value.images),
    'utm': ListProductFeedsItemSettingsUtmToJSON(value.utm),
    'refresh': ListProductFeedsItemSettingsRefreshToJSON(value.refresh),
    'rotationGraceHours': value.rotationGraceHours,
  };
}

