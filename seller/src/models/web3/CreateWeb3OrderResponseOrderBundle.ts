import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3OrderResponseOrderBundle {
  contract: string;
  tokenId: string;
  standard: CreateWeb3OrderResponseOrderBundleStandardEnum;
  quantity: number;
}

export enum CreateWeb3OrderResponseOrderBundleStandardEnum {
  Erc721 = 'erc721',
  Erc1155 = 'erc1155'
}

export function CreateWeb3OrderResponseOrderBundleFromJSON(json: any): CreateWeb3OrderResponseOrderBundle {
  return CreateWeb3OrderResponseOrderBundleFromJSONTyped(json, false);
}

export function CreateWeb3OrderResponseOrderBundleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderResponseOrderBundle {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'standard': json['standard'],
    'quantity': json['quantity'],
  };
}

export function CreateWeb3OrderResponseOrderBundleToJSON(value?: CreateWeb3OrderResponseOrderBundle | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contract': value.contract,
    'tokenId': value.tokenId,
    'standard': value.standard,
    'quantity': value.quantity,
  };
}

