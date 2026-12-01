import { exists, mapValues } from '../../runtime.ts';
export interface GetBrandDropPartnerResponseDataPartner {
  id: string;
  sellerUserId: string;
  brandName: string;
  kind: string;
  status: string;
  /**
   * NULL means "use the standard market fee" — NOT zero. See below.
   */
  feeBps?: number | null;
  promoFeeBps: number;
  feeWindowDays: number;
  feeUnitCap?: number | null;
  promoTier: string;
  maxDropsPerMonth: number;
  maxUnitsPerDrop?: number | null;
  canSelfPublish: boolean;
  canPreBid: boolean;
  canGateBuyerApi: boolean;
}

export function GetBrandDropPartnerResponseDataPartnerFromJSON(json: any): GetBrandDropPartnerResponseDataPartner {
  return GetBrandDropPartnerResponseDataPartnerFromJSONTyped(json, false);
}

export function GetBrandDropPartnerResponseDataPartnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandDropPartnerResponseDataPartner {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sellerUserId': json['sellerUserId'],
    'brandName': json['brandName'],
    'kind': json['kind'],
    'status': json['status'],
    'feeBps': !exists(json, 'feeBps') ? undefined : json['feeBps'],
    'promoFeeBps': json['promoFeeBps'],
    'feeWindowDays': json['feeWindowDays'],
    'feeUnitCap': !exists(json, 'feeUnitCap') ? undefined : json['feeUnitCap'],
    'promoTier': json['promoTier'],
    'maxDropsPerMonth': json['maxDropsPerMonth'],
    'maxUnitsPerDrop': !exists(json, 'maxUnitsPerDrop') ? undefined : json['maxUnitsPerDrop'],
    'canSelfPublish': json['canSelfPublish'],
    'canPreBid': json['canPreBid'],
    'canGateBuyerApi': json['canGateBuyerApi'],
  };
}

export function GetBrandDropPartnerResponseDataPartnerToJSON(value?: GetBrandDropPartnerResponseDataPartner | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sellerUserId': value.sellerUserId,
    'brandName': value.brandName,
    'kind': value.kind,
    'status': value.status,
    'feeBps': value.feeBps,
    'promoFeeBps': value.promoFeeBps,
    'feeWindowDays': value.feeWindowDays,
    'feeUnitCap': value.feeUnitCap,
    'promoTier': value.promoTier,
    'maxDropsPerMonth': value.maxDropsPerMonth,
    'maxUnitsPerDrop': value.maxUnitsPerDrop,
    'canSelfPublish': value.canSelfPublish,
    'canPreBid': value.canPreBid,
    'canGateBuyerApi': value.canGateBuyerApi,
  };
}

