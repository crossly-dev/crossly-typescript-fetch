import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPurchaseLiveMomentResponseData {
  streamId: string;
  title: string;
  sellerUserId: string;
  status: string;
  replayUrl?: string | null;
  offsetSeconds: number;
  soldAt: string;
}

export function GetBuyerPurchaseLiveMomentResponseDataFromJSON(json: any): GetBuyerPurchaseLiveMomentResponseData {
  return GetBuyerPurchaseLiveMomentResponseDataFromJSONTyped(json, false);
}

export function GetBuyerPurchaseLiveMomentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseLiveMomentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'streamId': json['streamId'],
    'title': json['title'],
    'sellerUserId': json['sellerUserId'],
    'status': json['status'],
    'replayUrl': !exists(json, 'replayUrl') ? undefined : json['replayUrl'],
    'offsetSeconds': json['offsetSeconds'],
    'soldAt': json['soldAt'],
  };
}

export function GetBuyerPurchaseLiveMomentResponseDataToJSON(value?: GetBuyerPurchaseLiveMomentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'streamId': value.streamId,
    'title': value.title,
    'sellerUserId': value.sellerUserId,
    'status': value.status,
    'replayUrl': value.replayUrl,
    'offsetSeconds': value.offsetSeconds,
    'soldAt': value.soldAt,
  };
}

