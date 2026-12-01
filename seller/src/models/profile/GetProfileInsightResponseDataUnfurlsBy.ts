import { exists, mapValues } from '../../runtime.ts';
export interface GetProfileInsightResponseDataUnfurlsBy {
  family: GetProfileInsightResponseDataUnfurlsByFamilyEnum;
  count: number;
}

export enum GetProfileInsightResponseDataUnfurlsByFamilyEnum {
  Facebook = 'facebook',
  Other = 'other',
  Discord = 'discord',
  X = 'x',
  Slack = 'slack',
  Imessage = 'imessage',
  Telegram = 'telegram',
  Whatsapp = 'whatsapp'
}

export function GetProfileInsightResponseDataUnfurlsByFromJSON(json: any): GetProfileInsightResponseDataUnfurlsBy {
  return GetProfileInsightResponseDataUnfurlsByFromJSONTyped(json, false);
}

export function GetProfileInsightResponseDataUnfurlsByFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileInsightResponseDataUnfurlsBy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'family': json['family'],
    'count': json['count'],
  };
}

export function GetProfileInsightResponseDataUnfurlsByToJSON(value?: GetProfileInsightResponseDataUnfurlsBy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'family': value.family,
    'count': value.count,
  };
}

