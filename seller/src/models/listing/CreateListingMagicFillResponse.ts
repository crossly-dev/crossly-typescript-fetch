import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingMagicFillResponse {
  filled: { [key: string]: any; };
  count: number;
  /**
   * False when the seller has no AI provider configured — `count: 0` then
   * means "nothing new could be resolved" rather than "already complete",
   * a distinction the caller (web's useMagicFill toast) needs but `count`
   * alone can't express. True whenever a provider IS configured, even if
   * the AI call itself failed for some other reason (network, bad key) —
   * that's a different problem than "connect a provider."
   */
  aiAvailable: boolean;
}

export function CreateListingMagicFillResponseFromJSON(json: any): CreateListingMagicFillResponse {
  return CreateListingMagicFillResponseFromJSONTyped(json, false);
}

export function CreateListingMagicFillResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMagicFillResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'filled': json['filled'],
    'count': json['count'],
    'aiAvailable': json['aiAvailable'],
  };
}

export function CreateListingMagicFillResponseToJSON(value?: CreateListingMagicFillResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'filled': value.filled,
    'count': value.count,
    'aiAvailable': value.aiAvailable,
  };
}

