import { exists, mapValues } from '../../runtime.ts';
import {
  GetReturnBackToSellingResponseChoicesItem,
  GetReturnBackToSellingResponseChoicesItemFromJSON,
  GetReturnBackToSellingResponseChoicesItemFromJSONTyped,
  GetReturnBackToSellingResponseChoicesItemToJSON,
} from './GetReturnBackToSellingResponseChoicesItem.ts';
import {
  GetReturnBackToSellingResponseDowngradesItem,
  GetReturnBackToSellingResponseDowngradesItemFromJSON,
  GetReturnBackToSellingResponseDowngradesItemFromJSONTyped,
  GetReturnBackToSellingResponseDowngradesItemToJSON,
} from './GetReturnBackToSellingResponseDowngradesItem.ts';
import {
  GetReturnBackToSellingResponseRestockPrompt,
  GetReturnBackToSellingResponseRestockPromptFromJSON,
  GetReturnBackToSellingResponseRestockPromptFromJSONTyped,
  GetReturnBackToSellingResponseRestockPromptToJSON,
} from './GetReturnBackToSellingResponseRestockPrompt.ts';

export interface GetReturnBackToSellingResponse {
  /**
   * The return is at the Restock step (inspected or restocked).
   */
  ready: boolean;
  choices: Array<GetReturnBackToSellingResponseChoicesItem>;
  /**
   * Conditions below the current one (all of them when the listing names none).
   */
  downgrades: Array<GetReturnBackToSellingResponseDowngradesItem>;
  returnStatus: string;
  listingId?: string | null;
  inventoryItemId?: string | null;
  condition?: string | null;
  /**
   * The order's sale price, in cents; null when unknown.
   */
  valueCents?: number | null;
  restockPrompt?: GetReturnBackToSellingResponseRestockPrompt | null;
  /**
   * Marketplaces the listing is live on now.
   */
  livePlatforms: Array<string>;
  returnId: string;
}

export function GetReturnBackToSellingResponseFromJSON(json: any): GetReturnBackToSellingResponse {
  return GetReturnBackToSellingResponseFromJSONTyped(json, false);
}

export function GetReturnBackToSellingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReturnBackToSellingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ready': json['ready'],
    'choices': ((json['choices'] as Array<any>).map(GetReturnBackToSellingResponseChoicesItemFromJSON)),
    'downgrades': ((json['downgrades'] as Array<any>).map(GetReturnBackToSellingResponseDowngradesItemFromJSON)),
    'returnStatus': json['returnStatus'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
    'restockPrompt': !exists(json, 'restockPrompt') ? undefined : GetReturnBackToSellingResponseRestockPromptFromJSON(json['restockPrompt']),
    'livePlatforms': json['livePlatforms'],
    'returnId': json['returnId'],
  };
}

export function GetReturnBackToSellingResponseToJSON(value?: GetReturnBackToSellingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ready': value.ready,
    'choices': ((value.choices as Array<any>).map(GetReturnBackToSellingResponseChoicesItemToJSON)),
    'downgrades': ((value.downgrades as Array<any>).map(GetReturnBackToSellingResponseDowngradesItemToJSON)),
    'returnStatus': value.returnStatus,
    'listingId': value.listingId,
    'inventoryItemId': value.inventoryItemId,
    'condition': value.condition,
    'valueCents': value.valueCents,
    'restockPrompt': GetReturnBackToSellingResponseRestockPromptToJSON(value.restockPrompt),
    'livePlatforms': value.livePlatforms,
    'returnId': value.returnId,
  };
}

