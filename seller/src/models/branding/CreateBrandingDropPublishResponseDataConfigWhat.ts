import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropPublishResponseDataConfigWhatKindsItem,
  CreateBrandingDropPublishResponseDataConfigWhatKindsItemFromJSON,
  CreateBrandingDropPublishResponseDataConfigWhatKindsItemFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigWhatKindsItemToJSON,
} from './CreateBrandingDropPublishResponseDataConfigWhatKindsItem.ts';

export interface CreateBrandingDropPublishResponseDataConfigWhat {
  kinds: Array<CreateBrandingDropPublishResponseDataConfigWhatKindsItem>;
  listingIds: Array<string>;
  variantIds: Array<string>;
  bundle?: { [key: string]: any; } | null;
  mysteryBox?: { [key: string]: any; } | null;
  nftTwin?: { [key: string]: any; } | null;
}

export function CreateBrandingDropPublishResponseDataConfigWhatFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigWhat {
  return CreateBrandingDropPublishResponseDataConfigWhatFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataConfigWhatFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigWhat {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kinds': ((json['kinds'] as Array<any>).map(CreateBrandingDropPublishResponseDataConfigWhatKindsItemFromJSON)),
    'listingIds': json['listingIds'],
    'variantIds': json['variantIds'],
    'bundle': !exists(json, 'bundle') ? undefined : json['bundle'],
    'mysteryBox': !exists(json, 'mysteryBox') ? undefined : json['mysteryBox'],
    'nftTwin': !exists(json, 'nftTwin') ? undefined : json['nftTwin'],
  };
}

export function CreateBrandingDropPublishResponseDataConfigWhatToJSON(value?: CreateBrandingDropPublishResponseDataConfigWhat | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kinds': ((value.kinds as Array<any>).map(CreateBrandingDropPublishResponseDataConfigWhatKindsItemToJSON)),
    'listingIds': value.listingIds,
    'variantIds': value.variantIds,
    'bundle': value.bundle,
    'mysteryBox': value.mysteryBox,
    'nftTwin': value.nftTwin,
  };
}

