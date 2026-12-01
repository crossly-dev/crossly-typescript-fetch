import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingAudioSummaryResponseData,
  GetBuyerListingAudioSummaryResponseDataFromJSON,
  GetBuyerListingAudioSummaryResponseDataFromJSONTyped,
  GetBuyerListingAudioSummaryResponseDataToJSON,
} from './GetBuyerListingAudioSummaryResponseData.ts';

export interface GetBuyerListingAudioSummaryResponse {
  data: GetBuyerListingAudioSummaryResponseData;
}

export function GetBuyerListingAudioSummaryResponseFromJSON(json: any): GetBuyerListingAudioSummaryResponse {
  return GetBuyerListingAudioSummaryResponseFromJSONTyped(json, false);
}

export function GetBuyerListingAudioSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingAudioSummaryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerListingAudioSummaryResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerListingAudioSummaryResponseToJSON(value?: GetBuyerListingAudioSummaryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerListingAudioSummaryResponseDataToJSON(value.data),
  };
}

