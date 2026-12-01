import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareBuyoutVoteRequest {
  choice: CreateVaultMarketShareBuyoutVoteRequestChoiceEnum;
}

export enum CreateVaultMarketShareBuyoutVoteRequestChoiceEnum {
  No = 'no',
  Yes = 'yes'
}

export function CreateVaultMarketShareBuyoutVoteRequestFromJSON(json: any): CreateVaultMarketShareBuyoutVoteRequest {
  return CreateVaultMarketShareBuyoutVoteRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareBuyoutVoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareBuyoutVoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'choice': json['choice'],
  };
}

export function CreateVaultMarketShareBuyoutVoteRequestToJSON(value?: CreateVaultMarketShareBuyoutVoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'choice': value.choice,
  };
}

