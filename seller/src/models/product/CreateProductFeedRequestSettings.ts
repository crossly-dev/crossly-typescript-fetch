import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductFeedRequestSettingsImages,
  CreateProductFeedRequestSettingsImagesFromJSON,
  CreateProductFeedRequestSettingsImagesFromJSONTyped,
  CreateProductFeedRequestSettingsImagesToJSON,
} from './CreateProductFeedRequestSettingsImages.ts';
import {
  CreateProductFeedRequestSettingsRefresh,
  CreateProductFeedRequestSettingsRefreshFromJSON,
  CreateProductFeedRequestSettingsRefreshFromJSONTyped,
  CreateProductFeedRequestSettingsRefreshToJSON,
} from './CreateProductFeedRequestSettingsRefresh.ts';
import {
  CreateProductFeedRequestSettingsUtm,
  CreateProductFeedRequestSettingsUtmFromJSON,
  CreateProductFeedRequestSettingsUtmFromJSONTyped,
  CreateProductFeedRequestSettingsUtmToJSON,
} from './CreateProductFeedRequestSettingsUtm.ts';
import {
  ListProductFeedsItemSettingsShipping,
  ListProductFeedsItemSettingsShippingFromJSON,
  ListProductFeedsItemSettingsShippingFromJSONTyped,
  ListProductFeedsItemSettingsShippingToJSON,
} from './ListProductFeedsItemSettingsShipping.ts';

export interface CreateProductFeedRequestSettings {
  fallbackBrand?: string | null;
  idPrefix?: string | null;
  fieldMap?: { [key: string]: any; };
  defaultGoogleCategory?: string | null;
  columns?: Array<string>;
  currency?: string | null;
  targetCountry?: string | null;
  language?: string | null;
  shipping?: Array<ListProductFeedsItemSettingsShipping>;
  images?: CreateProductFeedRequestSettingsImages;
  utm?: CreateProductFeedRequestSettingsUtm;
  refresh?: CreateProductFeedRequestSettingsRefresh;
  rotationGraceHours?: number;
}

export function CreateProductFeedRequestSettingsFromJSON(json: any): CreateProductFeedRequestSettings {
  return CreateProductFeedRequestSettingsFromJSONTyped(json, false);
}

export function CreateProductFeedRequestSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestSettings {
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
    'shipping': !exists(json, 'shipping') ? undefined : ((json['shipping'] as Array<any>).map(ListProductFeedsItemSettingsShippingFromJSON)),
    'images': !exists(json, 'images') ? undefined : CreateProductFeedRequestSettingsImagesFromJSON(json['images']),
    'utm': !exists(json, 'utm') ? undefined : CreateProductFeedRequestSettingsUtmFromJSON(json['utm']),
    'refresh': !exists(json, 'refresh') ? undefined : CreateProductFeedRequestSettingsRefreshFromJSON(json['refresh']),
    'rotationGraceHours': !exists(json, 'rotationGraceHours') ? undefined : json['rotationGraceHours'],
  };
}

export function CreateProductFeedRequestSettingsToJSON(value?: CreateProductFeedRequestSettings | null): any {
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
    'shipping': value.shipping === undefined ? undefined : ((value.shipping as Array<any>).map(ListProductFeedsItemSettingsShippingToJSON)),
    'images': CreateProductFeedRequestSettingsImagesToJSON(value.images),
    'utm': CreateProductFeedRequestSettingsUtmToJSON(value.utm),
    'refresh': CreateProductFeedRequestSettingsRefreshToJSON(value.refresh),
    'rotationGraceHours': value.rotationGraceHours,
  };
}

