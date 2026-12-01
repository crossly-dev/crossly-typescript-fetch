import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmDesignerChainAutoUnlockResponseDataPopularity,
  CreateCosmDesignerChainAutoUnlockResponseDataPopularityFromJSON,
  CreateCosmDesignerChainAutoUnlockResponseDataPopularityFromJSONTyped,
  CreateCosmDesignerChainAutoUnlockResponseDataPopularityToJSON,
} from './CreateCosmDesignerChainAutoUnlockResponseDataPopularity.ts';

export interface CreateCosmDesignerChainAutoUnlockResponseData {
  cosmeticId: string;
  enabled: boolean;
  popularity: CreateCosmDesignerChainAutoUnlockResponseDataPopularity;
}

export function CreateCosmDesignerChainAutoUnlockResponseDataFromJSON(json: any): CreateCosmDesignerChainAutoUnlockResponseData {
  return CreateCosmDesignerChainAutoUnlockResponseDataFromJSONTyped(json, false);
}

export function CreateCosmDesignerChainAutoUnlockResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainAutoUnlockResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cosmeticId': json['cosmeticId'],
    'enabled': json['enabled'],
    'popularity': CreateCosmDesignerChainAutoUnlockResponseDataPopularityFromJSON(json['popularity']),
  };
}

export function CreateCosmDesignerChainAutoUnlockResponseDataToJSON(value?: CreateCosmDesignerChainAutoUnlockResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cosmeticId': value.cosmeticId,
    'enabled': value.enabled,
    'popularity': CreateCosmDesignerChainAutoUnlockResponseDataPopularityToJSON(value.popularity),
  };
}

