import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorMintingResponseDataGettingReady {
  source: GetCreatorMintingResponseDataGettingReadySourceEnum;
  name: string;
  imageUrl?: string | null;
  chain?: string | null;
  contract?: string | null;
  stage: GetCreatorMintingResponseDataGettingReadyStageEnum;
  steps: Array<{ [key: string]: any; }>;
  /**
   * "12 of 500 minted" or the card set's road, as words (never a stat tile).
   */
  summary: string;
  launchId?: string | null;
  cardSetId?: string | null;
  /**
   * A live creation with no collection: "Start a collection from this" goes to /minting/new/<sourceRef>.
   */
  sourceRef?: string | null;
  /**
   * Where the row opens when it is neither a collection nor a creation (a game item: the game's Monetize page).
   */
  href?: string | null;
  /**
   * A game item's 3D world (the seller app opens its Monetize screen).
   */
  gameId?: string | null;
}

export enum GetCreatorMintingResponseDataGettingReadySourceEnum {
  CardSet = 'card_set',
  Launch = 'launch',
  Claim = 'claim',
  Contract = 'contract',
  Creation = 'creation',
  GameItem = 'game_item'
}/**
*/
export enum GetCreatorMintingResponseDataGettingReadyStageEnum {
  Live = 'live',
  Eligible = 'eligible',
  Designed = 'designed',
  Drafted = 'drafted',
  Deploying = 'deploying',
  Ended = 'ended'
}

export function GetCreatorMintingResponseDataGettingReadyFromJSON(json: any): GetCreatorMintingResponseDataGettingReady {
  return GetCreatorMintingResponseDataGettingReadyFromJSONTyped(json, false);
}

export function GetCreatorMintingResponseDataGettingReadyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorMintingResponseDataGettingReady {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'chain': !exists(json, 'chain') ? undefined : json['chain'],
    'contract': !exists(json, 'contract') ? undefined : json['contract'],
    'stage': json['stage'],
    'steps': json['steps'],
    'summary': json['summary'],
    'launchId': !exists(json, 'launchId') ? undefined : json['launchId'],
    'cardSetId': !exists(json, 'cardSetId') ? undefined : json['cardSetId'],
    'sourceRef': !exists(json, 'sourceRef') ? undefined : json['sourceRef'],
    'href': !exists(json, 'href') ? undefined : json['href'],
    'gameId': !exists(json, 'gameId') ? undefined : json['gameId'],
  };
}

export function GetCreatorMintingResponseDataGettingReadyToJSON(value?: GetCreatorMintingResponseDataGettingReady | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'chain': value.chain,
    'contract': value.contract,
    'stage': value.stage,
    'steps': value.steps,
    'summary': value.summary,
    'launchId': value.launchId,
    'cardSetId': value.cardSetId,
    'sourceRef': value.sourceRef,
    'href': value.href,
    'gameId': value.gameId,
  };
}

