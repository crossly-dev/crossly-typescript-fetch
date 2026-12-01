import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionTraitTokenResponse {
  traitType: string;
  value: string;
  tokenIds: Array<string>;
  /**
   * False when the collection is larger than the scan; the offer then covers only what was scanned.
   */
  complete: boolean;
}

export function GetWeb3CollectionTraitTokenResponseFromJSON(json: any): GetWeb3CollectionTraitTokenResponse {
  return GetWeb3CollectionTraitTokenResponseFromJSONTyped(json, false);
}

export function GetWeb3CollectionTraitTokenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionTraitTokenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'traitType': json['traitType'],
    'value': json['value'],
    'tokenIds': json['tokenIds'],
    'complete': json['complete'],
  };
}

export function GetWeb3CollectionTraitTokenResponseToJSON(value?: GetWeb3CollectionTraitTokenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'traitType': value.traitType,
    'value': value.value,
    'tokenIds': value.tokenIds,
    'complete': value.complete,
  };
}

