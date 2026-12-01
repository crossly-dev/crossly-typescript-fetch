import { exists, mapValues } from '../../runtime.ts';
export interface CreateTradeBlockPostOfferRequestFromItems {
  variantId: string;
  condition?: string;
  gradeKey?: string | null;
  portfolioId?: string | null;
}

export function CreateTradeBlockPostOfferRequestFromItemsFromJSON(json: any): CreateTradeBlockPostOfferRequestFromItems {
  return CreateTradeBlockPostOfferRequestFromItemsFromJSONTyped(json, false);
}

export function CreateTradeBlockPostOfferRequestFromItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockPostOfferRequestFromItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'variantId': json['variantId'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'portfolioId': !exists(json, 'portfolioId') ? undefined : json['portfolioId'],
  };
}

export function CreateTradeBlockPostOfferRequestFromItemsToJSON(value?: CreateTradeBlockPostOfferRequestFromItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'variantId': value.variantId,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'portfolioId': value.portfolioId,
  };
}

