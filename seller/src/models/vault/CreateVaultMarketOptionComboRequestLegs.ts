import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionComboRequestLegs {
  contractId: string;
  side: CreateVaultMarketOptionComboRequestLegsSideEnum;
  ratio?: number;
}

export enum CreateVaultMarketOptionComboRequestLegsSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function CreateVaultMarketOptionComboRequestLegsFromJSON(json: any): CreateVaultMarketOptionComboRequestLegs {
  return CreateVaultMarketOptionComboRequestLegsFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionComboRequestLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionComboRequestLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contractId': json['contractId'],
    'side': json['side'],
    'ratio': !exists(json, 'ratio') ? undefined : json['ratio'],
  };
}

export function CreateVaultMarketOptionComboRequestLegsToJSON(value?: CreateVaultMarketOptionComboRequestLegs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contractId': value.contractId,
    'side': value.side,
    'ratio': value.ratio,
  };
}

