import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CollectionInsightResponseHoldersTop,
  GetWeb3CollectionInsightResponseHoldersTopFromJSON,
  GetWeb3CollectionInsightResponseHoldersTopFromJSONTyped,
  GetWeb3CollectionInsightResponseHoldersTopToJSON,
} from './GetWeb3CollectionInsightResponseHoldersTop.ts';

export interface GetWeb3CreatorResponseHolders {
  owners?: number | null;
  top: Array<GetWeb3CollectionInsightResponseHoldersTop>;
}

export function GetWeb3CreatorResponseHoldersFromJSON(json: any): GetWeb3CreatorResponseHolders {
  return GetWeb3CreatorResponseHoldersFromJSONTyped(json, false);
}

export function GetWeb3CreatorResponseHoldersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CreatorResponseHolders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'owners': !exists(json, 'owners') ? undefined : json['owners'],
    'top': ((json['top'] as Array<any>).map(GetWeb3CollectionInsightResponseHoldersTopFromJSON)),
  };
}

export function GetWeb3CreatorResponseHoldersToJSON(value?: GetWeb3CreatorResponseHolders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'owners': value.owners,
    'top': ((value.top as Array<any>).map(GetWeb3CollectionInsightResponseHoldersTopToJSON)),
  };
}

