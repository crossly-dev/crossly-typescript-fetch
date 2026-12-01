import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants {
  id?: string | null;
  bookKey: string;
  name?: string | null;
  variantLabel?: string | null;
  imageUrl?: string | null;
  maxPriceCents?: number | null;
  bestAskCents?: number | null;
}

export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsFromJSON(json: any): CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants {
  return CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsFromJSONTyped(json, false);
}

export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'variantLabel': !exists(json, 'variantLabel') ? undefined : json['variantLabel'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'maxPriceCents': !exists(json, 'maxPriceCents') ? undefined : json['maxPriceCents'],
    'bestAskCents': !exists(json, 'bestAskCents') ? undefined : json['bestAskCents'],
  };
}

export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsToJSON(value?: CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'name': value.name,
    'variantLabel': value.variantLabel,
    'imageUrl': value.imageUrl,
    'maxPriceCents': value.maxPriceCents,
    'bestAskCents': value.bestAskCents,
  };
}

