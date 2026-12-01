import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerGiftFinderOptionResponseDataRecipients {
  key: string;
  label: string;
  interests: Array<{ [key: string]: any; }>;
}

export function GetBuyerGiftFinderOptionResponseDataRecipientsFromJSON(json: any): GetBuyerGiftFinderOptionResponseDataRecipients {
  return GetBuyerGiftFinderOptionResponseDataRecipientsFromJSONTyped(json, false);
}

export function GetBuyerGiftFinderOptionResponseDataRecipientsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGiftFinderOptionResponseDataRecipients {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'interests': json['interests'],
  };
}

export function GetBuyerGiftFinderOptionResponseDataRecipientsToJSON(value?: GetBuyerGiftFinderOptionResponseDataRecipients | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'interests': value.interests,
  };
}

