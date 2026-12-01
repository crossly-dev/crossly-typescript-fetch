import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductFeedCopyResponseCreatedSettings {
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
  shipping?: Array<{ [key: string]: any; }> | null;
  /**
   * Image choice.
   */
  images?: { [key: string]: any; } | null;
  /**
   * UTM / tracking parameters added to every item link. Values may use {id}, {sku}, {channel}.
   */
  utm?: { [key: string]: any; } | null;
  /**
   * Rotation grace: how long the old URL keeps answering after a rotation, in hours (0 = dead at once).
   */
  rotationGraceHours?: number | null;
}

export function CreateProductFeedCopyResponseCreatedSettingsFromJSON(json: any): CreateProductFeedCopyResponseCreatedSettings {
  return CreateProductFeedCopyResponseCreatedSettingsFromJSONTyped(json, false);
}

export function CreateProductFeedCopyResponseCreatedSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedCopyResponseCreatedSettings {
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
    'shipping': !exists(json, 'shipping') ? undefined : json['shipping'],
    'images': !exists(json, 'images') ? undefined : json['images'],
    'utm': !exists(json, 'utm') ? undefined : json['utm'],
    'rotationGraceHours': !exists(json, 'rotationGraceHours') ? undefined : json['rotationGraceHours'],
  };
}

export function CreateProductFeedCopyResponseCreatedSettingsToJSON(value?: CreateProductFeedCopyResponseCreatedSettings | null): any {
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
    'shipping': value.shipping,
    'images': value.images,
    'utm': value.utm,
    'rotationGraceHours': value.rotationGraceHours,
  };
}

