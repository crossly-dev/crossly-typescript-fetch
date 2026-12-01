import { exists, mapValues } from '../../runtime.ts';
export interface GetBrandingBrandTermResponseDataCurrent {
  kind: string;
  feeBps?: number | null;
  maxDropsPerMonth: number;
  maxUnitsPerDrop?: number | null;
  canSelfPublish: boolean;
  canPreBid: boolean;
  promoTier: string;
}

export function GetBrandingBrandTermResponseDataCurrentFromJSON(json: any): GetBrandingBrandTermResponseDataCurrent {
  return GetBrandingBrandTermResponseDataCurrentFromJSONTyped(json, false);
}

export function GetBrandingBrandTermResponseDataCurrentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandTermResponseDataCurrent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'feeBps': !exists(json, 'feeBps') ? undefined : json['feeBps'],
    'maxDropsPerMonth': json['maxDropsPerMonth'],
    'maxUnitsPerDrop': !exists(json, 'maxUnitsPerDrop') ? undefined : json['maxUnitsPerDrop'],
    'canSelfPublish': json['canSelfPublish'],
    'canPreBid': json['canPreBid'],
    'promoTier': json['promoTier'],
  };
}

export function GetBrandingBrandTermResponseDataCurrentToJSON(value?: GetBrandingBrandTermResponseDataCurrent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'feeBps': value.feeBps,
    'maxDropsPerMonth': value.maxDropsPerMonth,
    'maxUnitsPerDrop': value.maxUnitsPerDrop,
    'canSelfPublish': value.canSelfPublish,
    'canPreBid': value.canPreBid,
    'promoTier': value.promoTier,
  };
}

