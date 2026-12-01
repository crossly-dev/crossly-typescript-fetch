import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareCardsItemLinks {
  page: string;
  image: string;
  unfurl: string;
  target?: string | null;
}

export function ListVaultMarketShareCardsItemLinksFromJSON(json: any): ListVaultMarketShareCardsItemLinks {
  return ListVaultMarketShareCardsItemLinksFromJSONTyped(json, false);
}

export function ListVaultMarketShareCardsItemLinksFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemLinks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'page': json['page'],
    'image': json['image'],
    'unfurl': json['unfurl'],
    'target': !exists(json, 'target') ? undefined : json['target'],
  };
}

export function ListVaultMarketShareCardsItemLinksToJSON(value?: ListVaultMarketShareCardsItemLinks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'page': value.page,
    'image': value.image,
    'unfurl': value.unfurl,
    'target': value.target,
  };
}

