export enum CreateConnectionEmailImapRequestWatchedPlatformsItem {
  Ebay = 'ebay',
  Poshmark = 'poshmark',
  Mercari = 'mercari',
  Depop = 'depop',
  Grailed = 'grailed',
  Vinted = 'vinted',
  Etsy = 'etsy',
  Facebook = 'facebook',
  Whatnot = 'whatnot',
  Offerup = 'offerup',
  Vestiaire = 'vestiaire',
  Stockx = 'stockx',
  Reverb = 'reverb',
  Tcgplayer = 'tcgplayer',
  Bonanza = 'bonanza',
  Shopify = 'shopify'
}

export function CreateConnectionEmailImapRequestWatchedPlatformsItemFromJSON(json: any): CreateConnectionEmailImapRequestWatchedPlatformsItem {
  return CreateConnectionEmailImapRequestWatchedPlatformsItemFromJSONTyped(json, false);
}

export function CreateConnectionEmailImapRequestWatchedPlatformsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailImapRequestWatchedPlatformsItem {
  return json as CreateConnectionEmailImapRequestWatchedPlatformsItem;
}

export function CreateConnectionEmailImapRequestWatchedPlatformsItemToJSON(value?: CreateConnectionEmailImapRequestWatchedPlatformsItem | null): any {
  return value as any;
}

