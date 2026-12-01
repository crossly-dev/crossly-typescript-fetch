import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CollectionDepthResponseAsks,
  GetWeb3CollectionDepthResponseAsksFromJSON,
  GetWeb3CollectionDepthResponseAsksFromJSONTyped,
  GetWeb3CollectionDepthResponseAsksToJSON,
} from './GetWeb3CollectionDepthResponseAsks.ts';
import {
  GetWeb3CollectionDepthResponseTraitFloors,
  GetWeb3CollectionDepthResponseTraitFloorsFromJSON,
  GetWeb3CollectionDepthResponseTraitFloorsFromJSONTyped,
  GetWeb3CollectionDepthResponseTraitFloorsToJSON,
} from './GetWeb3CollectionDepthResponseTraitFloors.ts';

export interface GetWeb3CollectionDepthResponse {
  asks: Array<GetWeb3CollectionDepthResponseAsks>;
  bids: Array<GetWeb3CollectionDepthResponseAsks>;
  traitFloors: Array<GetWeb3CollectionDepthResponseTraitFloors>;
}

export function GetWeb3CollectionDepthResponseFromJSON(json: any): GetWeb3CollectionDepthResponse {
  return GetWeb3CollectionDepthResponseFromJSONTyped(json, false);
}

export function GetWeb3CollectionDepthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionDepthResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'asks': ((json['asks'] as Array<any>).map(GetWeb3CollectionDepthResponseAsksFromJSON)),
    'bids': ((json['bids'] as Array<any>).map(GetWeb3CollectionDepthResponseAsksFromJSON)),
    'traitFloors': ((json['traitFloors'] as Array<any>).map(GetWeb3CollectionDepthResponseTraitFloorsFromJSON)),
  };
}

export function GetWeb3CollectionDepthResponseToJSON(value?: GetWeb3CollectionDepthResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'asks': ((value.asks as Array<any>).map(GetWeb3CollectionDepthResponseAsksToJSON)),
    'bids': ((value.bids as Array<any>).map(GetWeb3CollectionDepthResponseAsksToJSON)),
    'traitFloors': ((value.traitFloors as Array<any>).map(GetWeb3CollectionDepthResponseTraitFloorsToJSON)),
  };
}

