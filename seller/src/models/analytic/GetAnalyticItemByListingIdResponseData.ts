import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticItemByListingIdResponseData {
  redirectListingId: string;
}

export function GetAnalyticItemByListingIdResponseDataFromJSON(json: any): GetAnalyticItemByListingIdResponseData {
  return GetAnalyticItemByListingIdResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticItemByListingIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticItemByListingIdResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'redirectListingId': json['redirectListingId'],
  };
}

export function GetAnalyticItemByListingIdResponseDataToJSON(value?: GetAnalyticItemByListingIdResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'redirectListingId': value.redirectListingId,
  };
}

