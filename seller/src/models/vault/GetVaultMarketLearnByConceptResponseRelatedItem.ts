export enum GetVaultMarketLearnByConceptResponseRelatedItem {
  Lending = 'lending',
  InstantExit = 'instant-exit',
  Shorts = 'shorts',
  Liens = 'liens',
  Auctions = 'auctions',
  Indexes = 'indexes',
  Marks = 'marks',
  VaultShares = 'vault-shares'
}

export function GetVaultMarketLearnByConceptResponseRelatedItemFromJSON(json: any): GetVaultMarketLearnByConceptResponseRelatedItem {
  return GetVaultMarketLearnByConceptResponseRelatedItemFromJSONTyped(json, false);
}

export function GetVaultMarketLearnByConceptResponseRelatedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLearnByConceptResponseRelatedItem {
  return json as GetVaultMarketLearnByConceptResponseRelatedItem;
}

export function GetVaultMarketLearnByConceptResponseRelatedItemToJSON(value?: GetVaultMarketLearnByConceptResponseRelatedItem | null): any {
  return value as any;
}

