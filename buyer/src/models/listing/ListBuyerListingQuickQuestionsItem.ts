import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerListingQuickQuestionsItem {
  key: string;
  text: string;
}

export function ListBuyerListingQuickQuestionsItemFromJSON(json: any): ListBuyerListingQuickQuestionsItem {
  return ListBuyerListingQuickQuestionsItemFromJSONTyped(json, false);
}

export function ListBuyerListingQuickQuestionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerListingQuickQuestionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'text': json['text'],
  };
}

export function ListBuyerListingQuickQuestionsItemToJSON(value?: ListBuyerListingQuickQuestionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'text': value.text,
  };
}

