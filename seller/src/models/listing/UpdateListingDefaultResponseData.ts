import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateListingDefaultResponseDataAi,
  UpdateListingDefaultResponseDataAiFromJSON,
  UpdateListingDefaultResponseDataAiFromJSONTyped,
  UpdateListingDefaultResponseDataAiToJSON,
} from './UpdateListingDefaultResponseDataAi.ts';

export interface UpdateListingDefaultResponseData {
  ai: UpdateListingDefaultResponseDataAi;
  descriptionFooter: string;
  marketplaceFooters: { [key: string]: any; };
  defaultMarketplaces: Array<string>;
  /**
   * Marketplace id → crop | pad_white | pad_black (Settings › Listing defaults › Photos); absent = as uploaded.
   */
  photoFit: { [key: string]: any; };
  staleAfterDays: number;
  requireSku: boolean;
  /**
   * The store row's version (send it back as `expectedVersion` to refuse a stale save).
   */
  version?: number | null;
}

export function UpdateListingDefaultResponseDataFromJSON(json: any): UpdateListingDefaultResponseData {
  return UpdateListingDefaultResponseDataFromJSONTyped(json, false);
}

export function UpdateListingDefaultResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingDefaultResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ai': UpdateListingDefaultResponseDataAiFromJSON(json['ai']),
    'descriptionFooter': json['descriptionFooter'],
    'marketplaceFooters': json['marketplaceFooters'],
    'defaultMarketplaces': json['defaultMarketplaces'],
    'photoFit': json['photoFit'],
    'staleAfterDays': json['staleAfterDays'],
    'requireSku': json['requireSku'],
    'version': !exists(json, 'version') ? undefined : json['version'],
  };
}

export function UpdateListingDefaultResponseDataToJSON(value?: UpdateListingDefaultResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ai': UpdateListingDefaultResponseDataAiToJSON(value.ai),
    'descriptionFooter': value.descriptionFooter,
    'marketplaceFooters': value.marketplaceFooters,
    'defaultMarketplaces': value.defaultMarketplaces,
    'photoFit': value.photoFit,
    'staleAfterDays': value.staleAfterDays,
    'requireSku': value.requireSku,
    'version': value.version,
  };
}

