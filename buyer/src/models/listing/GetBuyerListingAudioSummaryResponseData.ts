import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingAudioSummaryResponseData {
  text: string;
  audioUrl?: string | null;
  canGenerate: boolean;
}

export function GetBuyerListingAudioSummaryResponseDataFromJSON(json: any): GetBuyerListingAudioSummaryResponseData {
  return GetBuyerListingAudioSummaryResponseDataFromJSONTyped(json, false);
}

export function GetBuyerListingAudioSummaryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingAudioSummaryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'text': json['text'],
    'audioUrl': !exists(json, 'audioUrl') ? undefined : json['audioUrl'],
    'canGenerate': json['canGenerate'],
  };
}

export function GetBuyerListingAudioSummaryResponseDataToJSON(value?: GetBuyerListingAudioSummaryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'text': value.text,
    'audioUrl': value.audioUrl,
    'canGenerate': value.canGenerate,
  };
}

