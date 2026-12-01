import { exists, mapValues } from '../../runtime.ts';
export interface GetProfileInsightResponseDataTotals {
  view: number;
  shareClick: number;
  copyLink: number;
  copyStatLink: number;
  copyDiscordText: number;
  cardDownload: number;
  nativeShare: number;
  unfurl: number;
}

export function GetProfileInsightResponseDataTotalsFromJSON(json: any): GetProfileInsightResponseDataTotals {
  return GetProfileInsightResponseDataTotalsFromJSONTyped(json, false);
}

export function GetProfileInsightResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileInsightResponseDataTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'view': json['view'],
    'shareClick': json['share_click'],
    'copyLink': json['copy_link'],
    'copyStatLink': json['copy_stat_link'],
    'copyDiscordText': json['copy_discord_text'],
    'cardDownload': json['card_download'],
    'nativeShare': json['native_share'],
    'unfurl': json['unfurl'],
  };
}

export function GetProfileInsightResponseDataTotalsToJSON(value?: GetProfileInsightResponseDataTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'view': value.view,
    'share_click': value.shareClick,
    'copy_link': value.copyLink,
    'copy_stat_link': value.copyStatLink,
    'copy_discord_text': value.copyDiscordText,
    'card_download': value.cardDownload,
    'native_share': value.nativeShare,
    'unfurl': value.unfurl,
  };
}

