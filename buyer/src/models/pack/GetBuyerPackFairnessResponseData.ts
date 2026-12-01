import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPackFairnessResponseDataRevealed,
  GetBuyerPackFairnessResponseDataRevealedFromJSON,
  GetBuyerPackFairnessResponseDataRevealedFromJSONTyped,
  GetBuyerPackFairnessResponseDataRevealedToJSON,
} from './GetBuyerPackFairnessResponseDataRevealed.ts';

export interface GetBuyerPackFairnessResponseData {
  serverSeedHash: string;
  clientSeed: string;
  nonce: number;
  revealed: Array<GetBuyerPackFairnessResponseDataRevealed>;
}

export function GetBuyerPackFairnessResponseDataFromJSON(json: any): GetBuyerPackFairnessResponseData {
  return GetBuyerPackFairnessResponseDataFromJSONTyped(json, false);
}

export function GetBuyerPackFairnessResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPackFairnessResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'serverSeedHash': json['serverSeedHash'],
    'clientSeed': json['clientSeed'],
    'nonce': json['nonce'],
    'revealed': ((json['revealed'] as Array<any>).map(GetBuyerPackFairnessResponseDataRevealedFromJSON)),
  };
}

export function GetBuyerPackFairnessResponseDataToJSON(value?: GetBuyerPackFairnessResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'serverSeedHash': value.serverSeedHash,
    'clientSeed': value.clientSeed,
    'nonce': value.nonce,
    'revealed': ((value.revealed as Array<any>).map(GetBuyerPackFairnessResponseDataRevealedToJSON)),
  };
}

